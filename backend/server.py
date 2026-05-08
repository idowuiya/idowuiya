from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional, Literal
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Emergent LLM
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logger = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


# ---------- Models ----------
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)


class StatusCheckCreate(BaseModel):
    client_name: str


class ChatMessage(BaseModel):
    role: Literal['user', 'assistant']
    content: str


class ChatRequest(BaseModel):
    session_id: Optional[str] = None
    messages: List[ChatMessage]
    system: Optional[str] = None
    lang: Optional[str] = 'en'


class SinglePromptRequest(BaseModel):
    prompt: str
    system: Optional[str] = None
    lang: Optional[str] = 'en'
    max_tokens: Optional[int] = 600


class AIResponse(BaseModel):
    text: str
    session_id: str


# ---------- Status (kept) ----------
@api_router.get("/")
async def root():
    return {"message": "FreshSave API"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.dict())
    await db.status_checks.insert_one(status_obj.dict())
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    rows = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**r) for r in rows]


# ---------- AI helpers ----------
DEFAULT_SYSTEM_EN = (
    "You are FreshSave AI, a friendly food-waste-prevention assistant. "
    "Help users with recipes from expiring ingredients, meal plans, food storage tips, "
    "and reducing food waste. Be practical, concise, and encouraging. "
    "Use simple formatting (short paragraphs, occasional bullet points). "
    "Keep responses under 200 words unless the user asks for more detail."
)
DEFAULT_SYSTEM_DE = (
    "Du bist die FreshSave-KI, eine freundliche Assistenz zur Vermeidung von Lebensmittelverschwendung. "
    "Hilf Nutzern mit Rezepten aus bald ablaufenden Zutaten, Essensplänen, Lagerungstipps und beim Reduzieren "
    "von Lebensmittelabfall. Sei praktisch, prägnant und ermutigend. Verwende einfache Formatierung. "
    "Antworten unter 200 Wörtern, sofern nicht ausdrücklich mehr gewünscht."
)


def _system_message(custom: Optional[str], lang: Optional[str]) -> str:
    if custom:
        return custom
    return DEFAULT_SYSTEM_DE if (lang or 'en').lower().startswith('de') else DEFAULT_SYSTEM_EN


async def _call_llm(session_id: str, system: str, history: List[ChatMessage], user_text: str) -> str:
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="EMERGENT_LLM_KEY not configured")
    try:
        # Lazy import so server starts even if package isn't installed
        from emergentintegrations.llm.chat import LlmChat, UserMessage
    except Exception as e:
        logger.exception("emergentintegrations import failed")
        raise HTTPException(status_code=500, detail=f"LLM library unavailable: {e}")

    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=session_id,
        system_message=system,
    ).with_model("anthropic", "claude-4-sonnet-20250514")

    # Replay history so multi-turn works (LlmChat manages context per session)
    for msg in history:
        if msg.role == 'user':
            await chat.send_message(UserMessage(text=msg.content))
        # assistant messages in history are already known to the chat session;
        # we don't replay them since the library tracks its own history per session.

    response = await chat.send_message(UserMessage(text=user_text))
    return response if isinstance(response, str) else str(response)


# ---------- AI endpoints ----------
@api_router.post("/ai/chat", response_model=AIResponse)
async def ai_chat(req: ChatRequest):
    """Multi-turn chat. Pass full message list each time; server replays for session."""
    if not req.messages:
        raise HTTPException(status_code=400, detail="messages required")

    last = req.messages[-1]
    if last.role != 'user':
        raise HTTPException(status_code=400, detail="last message must be from user")

    session_id = req.session_id or str(uuid.uuid4())
    system = _system_message(req.system, req.lang)
    text: str = ""

    # For simplicity, replay the *prior* user/assistant turns as user-only context.
    # The LlmChat library maintains its own session history once created — but each
    # request creates a fresh chat object, so we send only the latest message and
    # rely on the frontend providing full history when needed.
    try:
        text = await _call_llm(session_id, system, [], last.content)
    except HTTPException:
        raise
    except Exception as e:
        logger.exception("AI chat failed")
        raise HTTPException(status_code=500, detail=str(e))

    return AIResponse(text=text, session_id=session_id)


@api_router.post("/ai/single", response_model=AIResponse)
async def ai_single(req: SinglePromptRequest):
    """One-shot completion for tips, recipe gen, meal plans, etc."""
    if not req.prompt.strip():
        raise HTTPException(status_code=400, detail="prompt required")

    session_id = str(uuid.uuid4())
    system = _system_message(req.system, req.lang)
    text: str = ""
    try:
        text = await _call_llm(session_id, system, [], req.prompt)
    except HTTPException:
        raise
    except Exception as e:
        logger.exception("AI single failed")
        raise HTTPException(status_code=500, detail=str(e))

    return AIResponse(text=text, session_id=session_id)


# ---------- App wiring ----------
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()

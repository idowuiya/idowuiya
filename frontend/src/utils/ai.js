import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL || '';
const API = `${BACKEND_URL}/api`;

const client = axios.create({ baseURL: API, timeout: 60000 });

export const aiSingle = async ({ prompt, system, lang }) => {
  const { data } = await client.post('/ai/single', { prompt, system, lang });
  return data.text;
};

export const aiChat = async ({ messages, system, lang, sessionId }) => {
  const { data } = await client.post('/ai/chat', { messages, system, lang, session_id: sessionId });
  return { text: data.text, sessionId: data.session_id };
};

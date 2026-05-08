import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FreshSave from "./pages/FreshSave";
import { LanguageProvider } from "./i18n/LanguageContext";

function App() {
  return (
    <div className="App">
      <LanguageProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<FreshSave />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </div>
  );
}

export default App;

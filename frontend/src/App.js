import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import FreshSave from "./pages/FreshSave";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<FreshSave />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;

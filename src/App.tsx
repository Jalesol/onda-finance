import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Transacoes from "./pages/Transacoes";
import Investimentos from "./pages/Investimentos";
import Configuracoes from "./pages/Configuraçoes";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/transacoes" element={<Transacoes />} />
      <Route path="/investimentos" element={<Investimentos />} />
      <Route path="/configuracoes" element={<Configuracoes />} />
    </Routes>
  );
}

export default App;
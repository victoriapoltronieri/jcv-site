import { Route, Routes } from "react-router-dom";

import Home from "./pages/Home";
import Missao from "./pages/Missao";
import Projetos from "./pages/Projetos";
import Parceiros from "./pages/Parceiros";
import Colabore from "./pages/Colabore";
import Transparencia from "./pages/Transparencia";
import Contato from "./pages/Contato";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route
        path="/missao"
        element={<Missao />}
      />

      <Route
        path="/projetos"
        element={<Projetos />}
      />

      <Route
        path="/parceiros"
        element={<Parceiros />}
      />

      <Route
        path="/colabore"
        element={<Colabore />}
      />

      <Route
        path="/transparencia"
        element={<Transparencia />}
      />

      <Route
        path="/contato"
        element={<Contato />}
      />
    </Routes>
  );
}

import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar/Navbar";

import Inicio from "./Pages/Inicio/Inicio";
import Nosotros from "./Pages/Nosotros/Nosotros";
import Programas from "./Pages/Programas/Programas";
import Admisiones from "./Pages/Admisiones/Admisiones";
import Contacto from "./Pages/Contacto/Contacto";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/programas" element={<Programas />} />
        <Route path="/admisiones" element={<Admisiones />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </div>
  );
}

export default App;

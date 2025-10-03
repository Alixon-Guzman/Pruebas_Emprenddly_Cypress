import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./componentes/Login.jsx";
import Registro from "./componentes/Registro.jsx";
import RegistroInventario from "./componentes/RegistroInventario.jsx";



function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/registroinventario" element={<RegistroInventario />} /> 
      <Route path="/registro" element={<Registro />} />
    </Routes>
  );
}

export default App;0

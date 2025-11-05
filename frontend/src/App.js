import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import UserList from './components/UserList';
import FormularioUsuario from './FormularioUsuario';
import Login from './Login';
import React, { useEffect, useState } from "react";
import EditarUsuario from "./components/Editarusuarios";

function App() {
  
return (
<Router> {/* 👈 Aquí empieza el contexto del router */}
      <Routes>
        {/* Página inicial: Registro */}
        <Route path="/" element={<FormularioUsuario />} />

        {/* Login */}
        <Route path="/login" element={<Login />} />

        {/* Lista de usuarios */}
        <Route path="/usuarios" element={<UserList />} />

        <Route path="/editar/:id" element={<EditarUsuario />} />
      </Routes>
    </Router>
);
}

export default App;
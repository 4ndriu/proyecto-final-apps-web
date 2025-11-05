import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom"; 
import "./registro.css";

function FormularioUsuario({ onUserAdded }) {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [mensaje, setMensaje] = useState("");

  const registrarUsuario = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5001/api/usuarios", {
        nombre,
        email,
        telefono,
        contraseña,
      });
      setMensaje(res.data.message);
      setNombre("");
      setEmail("");
      setTelefono("");
      setContraseña("");
      if (onUserAdded) onUserAdded();
    } catch (error) {
      setMensaje("❌ Error al registrar el usuario");
      console.error(error);
    }
  };

  return (
    <section className="form-main">
      <div className="form-content">
        <div className="box">
          <h3>Crear cuenta</h3>

          <form onSubmit={registrarUsuario}>
            <div className="input-box">
              <input
                type="text"
                placeholder="Nombre completo"
                className="input-control_uno"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="input-box">
              <input
                type="email"
                placeholder="Correo electrónico"
                className="input-control_dos"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-box">
              <input
                type="tel"
                placeholder="Teléfono"
                className="input-control_uno"
                value={telefono}
                onChange={(e) => setTelefono(e.target.value)}
                required
              />
            </div>

            <div className="input-box">
              <input
                type="password"
                placeholder="Contraseña"
                className="input-control_dos"
                value={contraseña}
                onChange={(e) => setContraseña(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-crear-cuenta">
              Crear cuenta
            </button>
          </form>

          <p>
           ¿Ya tienes una cuenta?{" "}
           <Link to="/Login" className="texto-link_dos">
            Inicia sesión aquí
          </Link>
          </p>

          {mensaje && <p>{mensaje}</p>}
        </div>
      </div>
    </section>
  );
}

export default FormularioUsuario;
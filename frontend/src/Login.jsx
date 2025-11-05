import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./registro.css"; // 👈 ajusta la ruta según dónde tengas tu archivo

function Login() {
  const [email, setEmail] = useState("");
  const [contraseña, setContraseña] = useState("");
  const [mensaje, setMensaje] = useState("");

  const loguear = async (e) => {
    e.preventDefault();

    if (!email || !contraseña) {
      setMensaje("⚠️ Por favor completa todos los campos.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5001/api/usuarios/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, contraseña }),
      });

      const data = await res.json();

      if (res.ok) {
        setMensaje("✅ Inicio de sesión exitoso");
        setTimeout(() => {
          window.location.href = "/usuarios";
        })
      } else {
        setMensaje(data.error || "❌ Usuario o contraseña incorrectos");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <section className="form-main">
      <div className="form-content">
        <div className="box">
          <h3>Bienvenido a J&amp;S</h3>

          <form onSubmit={loguear}>
            <div className="input-box">
              <input
                type="text"
                placeholder="Correo"
                className="input-control_uno"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-box">
              <input
                type="password"
                placeholder="Contraseña"
                className="input-control_dos"
                value={contraseña}
                onChange={(e) => setContraseña(e.target.value)}
              />
            </div>

            <button type="submit" className="btn">
              Iniciar sesión
            </button>
          </form>

          <p>
            ¿No tienes una cuenta?{" "}
            <Link to="/" className="texto-link_dos">
              Crear cuenta
            </Link>
          </p>

          {mensaje && <p>{mensaje}</p>}
        </div>
      </div>
    </section>
  );
}

export default Login;
import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import "../registro.css";

function EditarUsuario() {
  const { id } = useParams(); // ✅ obtiene el id desde la URL
  const [usuario, setUsuario] = useState({
    nombre: "",
    email: "",
    telefono: "",
  });
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:5001/api/usuarios/${id}`)
      .then((res) => setUsuario(res.data))
      .catch((err) => console.error("Error al obtener usuario:", err));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsuario({ ...usuario, [name]: value });
  };

  const guardarCambios = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:5001/api/usuarios/${id}`, usuario);
      setMensaje("✅ Usuario actualizado correctamente");
    } catch (error) {
      console.error("Error al actualizar usuario:", error);
      setMensaje("❌ Error al actualizar usuario");
    }
  };

  return (
    <section className="form-main">
      <div className="form-content">
        <div className="box">
          <h3>Editar Usuario</h3>
          <form onSubmit={guardarCambios}>
            <div className="input-box">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre"
                className="input-control_uno"
                value={usuario.nombre}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <input
                type="email"
                name="email"
                placeholder="Correo electrónico"
                className="input-control_dos"
                value={usuario.email}
                onChange={handleChange}
              />
            </div>

            <div className="input-box">
              <input
                type="tel"
                name="telefono"
                placeholder="Teléfono"
                className="input-control_uno"
                value={usuario.telefono}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="btn-crear-cuenta">
              Guardar Cambios
            </button>
          </form>
          {mensaje && <p>{mensaje}</p>}
        </div>
      </div>
    </section>
  );
}

export default EditarUsuario;
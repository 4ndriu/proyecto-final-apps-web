import React, { useEffect, useState } from "react";
import axios from "axios";
import "../registro.css";

function UserList() {
  const [users, setUsers] = useState([]);

  // Obtener usuarios
  const fetchUsers = () => {
    axios
      .get("http://localhost:5001/api/usuarios")
      .then((res) => setUsers(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔥 Función para eliminar usuario
  const eliminarUsuario = async (id) => {
    if (window.confirm("¿Seguro que deseas eliminar este usuario?")) {
      try {
        await axios.delete(`http://localhost:5001/api/usuarios/${id}`);
        alert("Usuario eliminado correctamente");
        fetchUsers(); // refresca la lista
      } catch (error) {
        console.error("Error al eliminar usuario:", error);
        alert("❌ Error al eliminar usuario");
      }
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>User List</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.nombre}</td>
              <td>{u.email}</td>
              <td>
                <a
                 href={`/editar/${u.id}`}
                 className="btn texto-link_dos"
                >
                Editar
                </a>
                    <button
                      className="btn texto-link_dos"
                      onClick={() => eliminarUsuario(u.id)}
                    >
                      Eliminar
                    </button>               
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserList;
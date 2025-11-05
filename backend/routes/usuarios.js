const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Registro

router.get('/', (req, res) => {
const query = 'SELECT * FROM usuarios ORDER BY id DESC';

db.query(query, (err, results) => {
if (err) {
console.error('Error al obtener usuarios:', err);
return res.status(500).json({
error: 'Error al obtener usuarios',
details: err.message
});
}
res.json(results);
});
});
router.post('/', (req, res) => {
  const { nombre, email, telefono, contraseña } = req.body;
  console.log("Datos recibidos:", req.body);

  if (!nombre || !email || !telefono || !contraseña) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  const query = "INSERT INTO usuarios (nombre, email, telefono, contraseña) VALUES (?, ?, ?, ?)";
  db.query(query, [nombre, email, telefono, contraseña], (err, result) => {
    if (err) {
      console.error("Error al registrar usuario:", err);
      return res.status(500).json({ error: "Error al registrar usuario" });
    }
    res.json({ message: "✅ Usuario registrado correctamente" });
  });
});

// Login

router.post('/login', (req, res) => {
  const { email, contraseña } = req.body;

  if (!email || !contraseña) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  const query = "SELECT * FROM usuarios WHERE email = ? AND contraseña = ?";
  db.query(query, [email, contraseña], (err, results) => {
    if (err) {
      console.error("❌ Error al verificar usuario:", err);
      return res.status(500).json({ error: "Error en el servidor" });
    }

    if (results.length > 0) {
      res.json({ message: "✅ Inicio de sesión exitoso", usuario: results[0] });
    } else {
      res.status(401).json({ error: "❌ Usuario o contraseña incorrectos" });
    }
  });
});

// Buscar Usuario
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const query = "SELECT * FROM usuarios WHERE id = ?";

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error("❌ Error al obtener usuario:", err);
      return res.status(500).json({ error: "Error al obtener usuario" });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(results[0]);
  });
});

// ✅ Actualizar usuario por ID
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, email, telefono } = req.body;

  const query = "UPDATE usuarios SET nombre = ?, email = ?, telefono = ? WHERE id = ?";

  db.query(query, [nombre, email, telefono, id], (err, result) => {
    if (err) {
      console.error("❌ Error al actualizar usuario:", err);
      return res.status(500).json({ error: "Error al actualizar usuario" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json({ message: "✅ Usuario actualizado correctamente" });
  });
});

// Eliminar usuario por ID
router.delete("/:id", (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM usuarios WHERE id = ?";

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("❌ Error al eliminar usuario:", err);
      return res.status(500).json({ error: "Error al eliminar usuario" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json({ message: "🗑️ Usuario eliminado correctamente" });
  });
});

module.exports = router;
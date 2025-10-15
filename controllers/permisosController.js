// controllers/permisosController.js
const db = require('../models/db');

// LISTAR permisos (GET /permisos)
exports.getPermisos = (req, res) => {
  db.all('SELECT id, nombre FROM permisos ORDER BY id', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Error al listar permisos' });
    res.json(rows);
  });
};

// CREAR permiso (POST /permisos)
exports.createPermiso = (req, res) => {
  const { nombre } = req.body;
  if (!nombre) return res.status(400).json({ error: 'Nombre es obligatorio' });

  // Validar duplicado
  db.get('SELECT id FROM permisos WHERE nombre = ?', [nombre], (err, row) => {
    if (err) return res.status(500).json({ error: 'Error al validar permiso' });
    if (row) return res.status(400).json({ error: 'El permiso ya existe' });

    db.run('INSERT INTO permisos (nombre) VALUES (?)', [nombre], function (err2) {
      if (err2) return res.status(500).json({ error: 'Error al crear permiso' });
      res.status(201).json({ id: this.lastID, nombre });
    });
  });
};

// EDITAR permiso (PUT /permisos/:id)
exports.updatePermiso = (req, res) => {
  const { id } = req.params;
  const { nombre } = req.body;
  if (!id) return res.status(400).json({ error: 'ID es obligatorio' });
  if (!nombre) return res.status(400).json({ error: 'Nombre es obligatorio' });

  // Validar duplicado
  db.get('SELECT id FROM permisos WHERE nombre = ? AND id != ?', [nombre, id], (err, row) => {
    if (err) return res.status(500).json({ error: 'Error al validar duplicado' });
    if (row) return res.status(400).json({ error: 'Ya existe un permiso con ese nombre' });

    db.run('UPDATE permisos SET nombre = ? WHERE id = ?', [nombre, id], function (err2) {
      if (err2) return res.status(500).json({ error: 'Error al actualizar permiso' });
      if (this.changes === 0) return res.status(404).json({ error: 'Permiso no encontrado' });
      res.json({ mensaje: 'Permiso actualizado', id: Number(id), nombre });
    });
  });
};

// ELIMINAR permiso (DELETE /permisos/:id)
exports.deletePermiso = (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ error: 'ID es obligatorio' });

  db.run('DELETE FROM permisos WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: 'Error al eliminar permiso' });
    if (this.changes === 0) return res.status(404).json({ error: 'Permiso no encontrado' });
    res.json({ mensaje: 'Permiso eliminado', id: Number(id) });
  });
};

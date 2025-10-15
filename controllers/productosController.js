const db = require('../models/db');

//muestra todos los productos
exports.getProductos = (req, res) => {
  db.all('SELECT * FROM productos', [], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error al obtener productos' });
    }
    res.json(rows); // 
  });
};



/**
 * POST /productos
 * Crea un producto nuevo
 */
exports.createProducto = (req, res) => {
  const { nombre, marca, precio, stock, categoria_id } = req.body;

  // Validaciones mínimas
  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: 'Nombre y precio son obligatorios' });
  }
  if (typeof precio !== 'number') {
    return res.status(400).json({ error: 'Precio debe ser numérico' });
  }

  const sql = `
    INSERT INTO productos (nombre, marca, precio, stock, categoria_id)
    VALUES (?, ?, ?, ?, ?)
  `;
  db.run(
    sql,
    [nombre, marca || null, precio, stock ?? 0, categoria_id || null],
    function (err) {
      if (err) {
        console.error('Error al insertar producto:', err.message);
        return res.status(500).json({ error: 'Error al insertar producto' });
      }
      res.status(201).json({
        id: this.lastID,
        nombre,
        marca: marca || null,
        precio,
        stock: stock ?? 0,
        categoria_id: categoria_id || null
      });
    }
  );
};




/**
 * PUT /productos/:id
 * Actualiza un producto existente
 */
exports.updateProducto = (req, res) => {
  const { id } = req.params;
  const { nombre, marca, precio, stock, categoria_id } = req.body;

  if (!id) return res.status(400).json({ error: 'ID es obligatorio' });

  const fields = [], values = [];
  if (nombre !== undefined) { fields.push('nombre = ?'); values.push(nombre); }
  if (marca !== undefined) { fields.push('marca = ?'); values.push(marca); }
  if (precio !== undefined) {
    if (typeof precio !== 'number') return res.status(400).json({ error: 'Precio debe ser numérico' });
    fields.push('precio = ?'); values.push(precio);
  }
  if (stock !== undefined) { fields.push('stock = ?'); values.push(stock); }
  if (categoria_id !== undefined) { fields.push('categoria_id = ?'); values.push(categoria_id); }

  if (!fields.length) return res.status(400).json({ error: 'Nada para actualizar' });

  const sql = `UPDATE productos SET ${fields.join(', ')} WHERE id = ?`;
  values.push(id);

  db.run(sql, values, function (err) {
    if (err) {
      console.error('Error al actualizar producto:', err.message);
      return res.status(500).json({ error: 'Error al actualizar producto' });
    }
    if (this.changes === 0) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json({ mensaje: 'Producto actualizado', id: Number(id) });
  });
};



/**
 * DELETE /productos/:id
 * Elimina un producto existente
 */
exports.deleteProducto = (req, res) => {
  const { id } = req.params;
  if (!id) return res.status(400).json({ error: 'ID es obligatorio' });

  db.run('DELETE FROM productos WHERE id = ?', [id], function (err) {
    if (err) {
      console.error('Error al eliminar producto:', err.message);
      return res.status(500).json({ error: 'Error al eliminar producto' });
    }
    if (this.changes === 0) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json({ mensaje: 'Producto eliminado', id: Number(id) });
  });
};


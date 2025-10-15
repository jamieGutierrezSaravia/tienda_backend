// models/db.js
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Abrir el archivo database.sqlite en la raíz del proyecto
const dbPath = path.resolve(__dirname, '../database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar con SQLite:', err.message);
  } else {
    console.log('Conectado a SQLite');
  }
});

// Crear tablas si no existen (no mete datos de ejemplo)
db.serialize(() => {
  // Categorías
  db.run(`
    CREATE TABLE IF NOT EXISTS categorias (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL UNIQUE
    )
  `);

  // Productos
  db.run(`
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      marca TEXT,
      precio REAL NOT NULL,
      stock INTEGER NOT NULL DEFAULT 0,
      categoria_id INTEGER,
      FOREIGN KEY(categoria_id) REFERENCES categorias(id)
    )
  `);

  // Carrito
  db.run(`
    CREATE TABLE IF NOT EXISTS carrito_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      producto_id INTEGER NOT NULL,
      cantidad INTEGER NOT NULL DEFAULT 1,
      FOREIGN KEY(producto_id) REFERENCES productos(id)
    )
  `);

  // Tabla de permisos,Esto asegura que la tabla exista y que el campo nombre sea único (no se pueden repetir permisos).
  db.run(`
    CREATE TABLE IF NOT EXISTS permisos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL UNIQUE
    )
  `);

});

module.exports = db;



/**
 * Este archivo maneja la conexión con la base de datos SQLite.
 * 
 * 1. Importa sqlite3 y path:
 *    - sqlite3: librería para trabajar con SQLite en Node.js.
 *    - path: ayuda a construir la ruta absoluta al archivo database.sqlite.
 * 
 * 2. Abre (o crea si no existe) el archivo database.sqlite en la raíz del proyecto.
 *    - Si hay error, lo muestra en consola.
 *    - Si conecta bien, imprime "Conectado a SQLite".
 * 
 * 3. db.serialize():
 *    - Ejecuta varias sentencias SQL en orden.
 *    - Crea las tablas si no existen:
 *        - categorias: lista de categorías únicas.
 *        - productos: almacena nombre, marca, precio, stock y referencia a categoría.
 *        - carrito_items: representa los ítems que un usuario agrega al carrito,
 *          con claves foráneas hacia productos.
 * 
 * 4. Exporta el objeto db:
 *    - Esto permite que otros archivos (controladores, rutas) usen la misma conexión
 *      para hacer consultas (SELECT, INSERT, UPDATE, DELETE).
 * 
 * En resumen:
 * - Este archivo es el "puente" entre Express y SQLite.
 * - Garantiza que las tablas mínimas existan.
 * - Centraliza la conexión para que toda la app use la misma base.
¿qué hace db.js?”, podés responder:

“Es el archivo que conecta mi aplicación con SQLite. Abre el archivo database.sqlite, crea las tablas si no existen (categorias, productos, carrito_items) y exporta la conexión para que los controladores puedan hacer consultas. Básicamente, es el puente entre Express y la base de datos.”

*/



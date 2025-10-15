const express = require('express');
const router = express.Router();
const permisosController = require('../controllers/permisosController');

router.get('/', permisosController.getPermisos);       // Listar
router.post('/', permisosController.createPermiso);    // Crear
router.put('/:id', permisosController.updatePermiso);  // Editar
router.delete('/:id', permisosController.deletePermiso); // Eliminar

module.exports = router;



/**
 * Este archivo define las rutas relacionadas con "permisos".
 * 
 * A diferencia de productos.js, que maneja datos de negocio (celulares, etc.),
 * acá manejamos la lógica de AUTORIZACIÓN:
 *   - Qué usuarios tienen acceso a ciertas acciones.
 *   - Qué roles existen (admin, editor, cliente).
 *   - Qué permisos se asignan a cada rol.
 * 
 * Flujo:
 * 1. Importamos Express y creamos un router.
 * 2. Importamos el controlador de permisos, que contiene la lógica
 *    para consultar y modificar la tabla "permisos" en la base de datos.
 * 3. Definimos rutas como:
 *      GET "/"        → listar todos los permisos
 *      POST "/"       → crear un nuevo permiso
 *      GET "/:id"     → ver un permiso específico
 *      PUT "/:id"     → actualizar un permiso
 *      DELETE "/:id"  → eliminar un permiso
 * 
 * Como en app.js se monta con `app.use('/permisos', permisosRoutes)`,
 * la ruta completa es:
 *   - GET http://localhost:3000/permisos
 *   - POST http://localhost:3000/permisos
 *   - etc.
 * 
 * En resumen:
 * - productos.js = datos de negocio (qué vendo).
 * - permisos.js = reglas de acceso (quién puede hacer qué).
 */

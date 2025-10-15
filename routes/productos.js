const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productosController');

console.log(">>> Rutas de productos cargadas");

router.get('/', productosController.getProductos);
router.post('/', productosController.createProducto);
router.put('/:id', productosController.updateProducto);
router.delete('/:id', productosController.deleteProducto);

module.exports = router;


/**
 * Este archivo define las rutas relacionadas con "productos".
 * 
 * 1. Importamos Express y creamos un "router":
 *    - El router es como un mini-servidor dentro de Express que maneja
 *      un conjunto de rutas específicas (en este caso, las de productos).
 * 
 * 2. Importamos el controlador de productos:
 *    - El controlador contiene la lógica de qué hacer cuando alguien
 *      pide datos de productos (consultar la base, devolver JSON, etc.).
 * 
 * 3. Definimos la ruta GET "/":
 *    - Como este router se monta en app.js con `app.use('/productos', ...)`,
 *      la ruta completa es: GET http://localhost:3000/productos
 *    - Cuando alguien entra a esa URL, se ejecuta la función
 *      `productosController.getProductos`.
 * 
 * 4. Exportamos el router:
 *    - Esto permite que app.js lo importe y lo monte en la aplicación principal.
 * 
 * En resumen:
 * - app.js monta el router en "/productos".
 * - Este archivo define qué pasa cuando alguien entra a "/productos".
 * - El controlador se encarga de hablar con la base de datos y devolver los datos.
 */



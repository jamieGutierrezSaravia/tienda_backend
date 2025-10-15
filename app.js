console.log(">>> Ejecutando app.js correcto");


const express = require('express'); 
const path = require('path');
const morgan = require('morgan');
const productosRoutes = require('./routes/productos');


//  Importar la conexión a la base de datos
const db = require('./models/db');

// Importacion de las rutas 
const permisosRoutes = require('./routes/permisos');

const app = express();

// --- Middlewares ---
app.use(morgan('dev')); // Muestra en consola cada request (método, URL, status)
app.use(express.urlencoded({ extended: true })); // Permite leer datos de formularios HTML
app.use(express.json()); // Permite leer JSON (útil si después quiero ver APIs)
app.use(express.static(path.join(__dirname, 'public'))); // Sirve archivos estáticos (CSS, imágenes)

// --- Motor de vistas ---
app.set('views', path.join(__dirname, 'views')); // Carpeta donde estarán las vistas
app.set('view engine', 'ejs'); // Motor de plantillas EJS

// --- Rutas ---
app.use('/permisos', permisosRoutes); 
app.use('/productos', productosRoutes);
// Todas las rutas de permisos empiezan con /permisos


// --- Manejo de errores 404 en JSON ---
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' }); // 
});

module.exports = app;


/**
 * app.js = Configuración principal de la aplicación Express
 * 
 * 1. Importaciones:
 *    - express: framework para crear el servidor web.
 *    - path: ayuda a manejar rutas de carpetas/archivos.
 *    - morgan: middleware que muestra logs de las peticiones en consola.
 *    - rutas (productos, permisos): definen qué hacer en cada endpoint.
 *    - db: conexión a la base de datos SQLite.
 * 
 * 2. Middlewares:es un filtto entre el request y response
 *    - morgan('dev'): imprime un registro en la consola cada request (método, URL, status).
 *    - express.urlencoded/json: permite leer datos de formularios y JSON.
 *    - express.static: sirve archivos estáticos (CSS, imágenes, JS).
 * 
 * 3. Motor de vistas:
 *    - views: carpeta donde están las plantillas.
 *    - view engine: usa EJS para renderizar HTML dinámico.
 * 
 * 4. Rutas:
 *    - /permisos → maneja todo lo relacionado con permisos.
 *    - /productos → maneja todo lo relacionado con productos.
 * 
 * 5. Manejo de errores:
 *    - Si ninguna ruta coincide, devuelve un JSON con error 404.
 * 
 * En resumen:
 * - app.js = “cerebro” de la app: configura middlewares, vistas y rutas.
 * - www = “motor” que arranca el servidor en un puerto.
 */



/**
 * ¿Qué es un middleware en Express?
 * 
 * - Es una función que se ejecuta entre la petición del cliente y la respuesta del servidor.
 * - Cada middleware puede:
 *     - Leer/modificar la petición (req) y la respuesta (res).
 *     - Registrar información (logs).
 *     - Validar datos, autenticar usuarios, servir archivos, etc.
 *     - Decidir si pasa al siguiente middleware con next() o si responde ahí mismo.
 * - El orden en que los declarás importa: se ejecutan de arriba hacia abajo.
 * 
 * Ejemplos en este app.js:
 *   - morgan('dev'): log de cada request (método, URL, status).
 *   - express.urlencoded({ extended: true }): permite leer datos de formularios HTML (req.body).
 *   - express.json(): permite leer JSON en el cuerpo de la petición (req.body).
 *   - express.static(...): sirve archivos estáticos (CSS, imágenes, JS) desde /public.
 *   - Rutas con app.use('/productos', ...): también son middleware; sólo se activan si la URL coincide.
 *   - Manejo 404: middleware final que responde si ninguna ruta anterior coincidió.
 * 
 * Idea mental:
 * - Pensá el flujo como una fila de funciones. La petición entra por la primera,
 *   y cada una decide: ¿respondo? ¿o dejo pasar al siguiente (next())?
 */



/**
 * package.json = "carnet de identidad" del proyecto Node.js
 * 
 * - name: nombre del proyecto (ej: carritoDeCompras-abm-permisos).
 * - version: versión actual del proyecto.
 * - description: breve descripción (opcional).
 * - main: archivo principal que arranca la app (ej: app.js o bin/www).
 * 
 * - scripts: comandos que podés ejecutar con "npm run ...".
 *      ej: "start": "node ./bin/www" → arranca el servidor.
 *      ej: "dev": "nodemon ./bin/www" → arranca con reinicio automático.
 * 
 * - dependencies: librerías necesarias en producción
 *      ej: express, ejs, sqlite3, morgan.
 * 
 * - devDependencies: librerías solo para desarrollo
 *      ej: nodemon.
 * 
 * En resumen:
 * - package.json dice qué es tu proyecto y qué necesita para funcionar.
 * - npm install lee este archivo y descarga todas las dependencias.
 */




/**
 * Estructura general del proyecto Express + SQLite
 * 
 * 1. package.json
 *    - "DNI" del proyecto: dependencias, scripts, nombre, versión.
 * 
 * 2. app.js
 *    - Configura middlewares (morgan, json, static).
 *    - Define motor de vistas (EJS).
 *    - Monta rutas (productos, permisos).
 *    - Maneja errores 404.
 * 
 * 3. bin/www
 *    - Punto de entrada real.
 *    - Importa app.js.
 *    - Crea servidor HTTP.
 *    - Define puerto y maneja errores de arranque.
 * 
 * 4. models/db.js
 *    - Conecta con SQLite.
 *    - Crea tablas si no existen (categorias, productos, carrito_items).
 *    - Exporta la conexión para usar en controladores.
 * 
 * 5. routes/
 *    - productos.js: define endpoints de productos (GET, POST, etc.).
 *    - permisos.js: define endpoints de permisos.
 *    - Cada ruta llama a su controlador correspondiente.
 * 
 * 6. controllers/
 *    - productosController.js: lógica para consultar/insertar productos en la DB.
 *    - permisosController.js: lógica para manejar permisos.
 *    - Los controladores usan `db.js` para ejecutar SQL.
 * 
 * Flujo de una petición:
 *   Cliente (Postman o navegador) → app.js → ruta (routes/...) → controlador → db.js → SQLite → respuesta JSON/EJS
 * 
 * Idea mental:
 * - package.json = identidad
 * - app.js = cerebro
 * - www = motor
 * - db.js = puente a la base
 * - routes = mapas de URL
 * - controllers = ejecutores de lógica
 */



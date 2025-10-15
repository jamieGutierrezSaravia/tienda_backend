#  Proyecto ABM Productos & Permisos

Aplicación en **Node.js + Express + SQLite** que implementa un **ABM (Altas, Bajas, Modificaciones)** de productos y permisos.  
Incluye validaciones, manejo de errores y pruebas con Postman.

---

# Requisitos previos
- Tener instalado **Node.js** (versión 16 o superior).  
- Tener instalado **Git**.  
- Postman (opcional, para probar endpoints).  

---

 Instalación desde cero

1. **Abrir la consola (CMD o Terminal):**  
   - En Windows: presionar `Win + R`, escribir `cmd` y Enter.  
   - En Linux/Mac: abrir la Terminal.  

2. **Clonar el repositorio desde GitHub:**  
   ```bash
   git clone https://github.com/usuario/tu-repo.git


Esto descarga el proyecto en una carpeta con el nombre del repo.

Entrar a la carpeta del proyecto:

bash
cd tu-repo
(Reemplazar tu-repo por el nombre real de la carpeta del TP).

Instalar dependencias:

bash
npm install
Iniciar el servidor: Desde la carpeta raíz del proyecto, ejecutar:

bash
node ./bin/www
Si todo está bien, en la consola vas a ver que el servidor corre en:

Código
http://localhost:3000
 Base de datos
Se usa SQLite.

El archivo de base se crea automáticamente al iniciar (models/db.js).

Tablas: productos y permisos.

Endpoints principales
Permisos
GET /permisos → lista todos.

POST /permisos → crea uno nuevo.

json
{ "nombre": "admin" }
PUT /permisos/:id → actualiza uno.

DELETE /permisos/:id → elimina uno.

Productos
GET /productos → lista todos.

POST /productos → crea uno nuevo.

json
{ "nombre": "mouse", "precio": 1000, "stock": 5 }
PUT /productos/:id → actualiza uno.

DELETE /productos/:id → elimina uno.

Validaciones
Nombre obligatorio y único en permisos.

Productos validan precio numérico y stock.

PUT/DELETE devuelven 404 si el id no existe.

Probar con Postman
Abrir Postman.

Crear una colección con los endpoints anteriores.

Probar en orden: GET → POST → PUT → DELETE.

Mostrar también un caso de error (ej: POST duplicado).

Notas
Middlewares usados:

morgan('dev') → loggea requests en consola.

express.json() → interpreta body en JSON.

express.urlencoded() → interpreta formularios.

Proyecto pensado para defensa académica: código limpio, validaciones y arquitectura clara.
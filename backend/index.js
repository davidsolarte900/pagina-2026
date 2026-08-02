// 1. FORZAR SERVIDORES DNS COMPATIBLES CON MONGODB ATLAS (Solución al error ECONNREFUSED)
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); 

// 2. Importaciones de librerías y configuración de entorno
const dotenv = require('dotenv');
dotenv.config();
const express = require('express');
const cors = require('cors'); // Reagregado por si lo necesitas para conectar con tu Frontend
const path = require('path');

const app = express();
const connectDb = require('./config/db');

// 3. Importaciones de rutas
const auth = require('./routes/auth.routes');
const task = require('./routes/task.routes');
<<<<<<< HEAD
const producto = require('./routes/producto.routes');

// 4. Inicializar Conexión a Base de Datos
connectDb();

// 5. Middlewares globales
app.use(cors()); // Permite que React/Angular/Vue consuman tu API sin bloqueos
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); // Corregido con path para evitar fallos de rutas

// 6. Definición de rutas de la API

const cors = require('cors');
const productos = require('./routes/producto.routes');
const path = require('path');




app.use('/api/auth', auth); 
app.use('/api/productos', productos);
app.use('/api/task', task);
app.use('/api/productos', producto);


// 7. Encendido del Servidor
const PORT = process.env.PORT || 3000; // Si falla process.env, usará el 3000 por defecto
app.listen(PORT, () => {
    console.log(`conectamos a puerto ${PORT}`);
});



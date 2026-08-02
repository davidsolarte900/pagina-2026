const express = require('express');
const router = express.Router();

const verificarToken = require('../middlewares/auth.middleware');
const verificarAdmin = require('../middlewares/admin.middleware');
const upload = require('../middlewares/upload.middleware');

const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/producto.controller');

// Rutas Públicas
router.get('/', obtenerProductos);
router.get('/:id', obtenerProducto);

// Rutas protegidas (Solo Administrador)
router.post(
    '/',
    verificarToken,
    verificarAdmin,
    upload.single('imagen'), 
    crearProducto
);

router.put(
    '/:id',
    verificarToken,
    verificarAdmin,
    actualizarProducto
);

router.delete(
    '/:id',
    verificarToken,
    verificarAdmin,
    eliminarProducto
);

module.exports = router;

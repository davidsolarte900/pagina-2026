const Producto = require('../models/producto');

// IP de tu servidor AWS
const URL_BASE_AWS = 'http://100.53.185.246';

// Obtener todos los productos activos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find({ activo: true });
        
        // Modifica la ruta de la imagen antes de enviarla al frontend
        const productosConUrl = productos.map(prod => {
            const prodObj = prod.toObject();
            if (prodObj.imagen && !prodObj.imagen.startsWith('http')) {
                prodObj.imagen = `${URL_BASE_AWS}${prodObj.imagen}`;
            }
            return prodObj;
        });

        res.json(productosConUrl);
    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
};

// Obtener un producto por id
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);
        if (!producto) {
            return res.status(404).json({
                msg: 'Producto no encontrado'
            });
        }
        
        const prodObj = producto.toObject();
        if (prodObj.imagen && !prodObj.imagen.startsWith('http')) {
            prodObj.imagen = `${URL_BASE_AWS}${prodObj.imagen}`;
        }

        res.json(prodObj);
    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
};
// Crear producto y agregar imagen con la URL completa de AWS
const crearProducto = async (req, res) => {
    try {
        const nombreArchivo = req.file ? req.file.filename : '';
        const datos = {
            ...req.body,
            // Ponemos la URL completa directamente aquí para evitar errores con variables externas
            imagen: nombreArchivo? `http://100.53.185.246:3000/uploads/${nombreArchivo}`: ''
        };
        const producto = new Producto(datos);
        await producto.save();
        res.status(201).json(producto);
    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
};

// Actualizar producto
const actualizarProducto = async (req, res) => {
    try {
        const producto = await Producto.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(producto);
    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
};

// Eliminado lógico
const eliminarProducto = async (req, res) => {
    try {
        await Producto.findByIdAndUpdate(
            req.params.id,
            { activo: false }
        );
        res.json({
            msg: 'Producto eliminado correctamente'
        });
    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
};

module.exports = {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};

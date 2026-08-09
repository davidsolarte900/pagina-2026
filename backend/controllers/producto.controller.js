const Producto = require('../models/producto');

// URL de tu servidor AWS
const URL_BASE_AWS = 'http://100.53.185.246:3000';

// Obtener todos los productos activos
const obtenerProductos = async (req, res) => {
    try {
        const productos = await Producto.find({ activo: true });

        const productosConUrl = productos.map(prod => {
            const prodObj = prod.toObject();

            if (prodObj.imagen) {
                const nombreArchivo = prodObj.imagen.split('/').pop();

                prodObj.imagen =
                    `${URL_BASE_AWS}/uploads/productos/${nombreArchivo}`;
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


// Obtener un producto por ID
const obtenerProducto = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);

        if (!producto) {
            return res.status(404).json({
                msg: 'Producto no encontrado'
            });
        }

        const prodObj = producto.toObject();

        if (prodObj.imagen) {
            const nombreArchivo = prodObj.imagen.split('/').pop();

            prodObj.imagen =
                `${URL_BASE_AWS}/uploads/productos/${nombreArchivo}`;
        }

        res.json(prodObj);

    } catch (error) {
        res.status(500).json({
            msg: error.message
        });
    }
};


// Crear producto y guardar la URL de la imagen
const crearProducto = async (req, res) => {
    try {
        const nombreArchivo = req.file ? req.file.filename : '';

        const datos = {
            ...req.body,
            imagen: nombreArchivo
                ? `${URL_BASE_AWS}/uploads/productos/${nombreArchivo}`
                : ''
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
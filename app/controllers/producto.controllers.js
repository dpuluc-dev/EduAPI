// Importamos el db de los modelo 
const db = require("../models/");
// Nos dirigimos al modelo del producto (index)
const Producto = db.productos; 
// Utilizamos herramientas de condicionales
const Op = db.Sequelize.Op;

// POST!
// Primero validamos que no venga vacio el nombre
exports.create = (req, res) =>{
    if(!req.body.nombre){
      res.status(500).send({
        message: "El nombre del producto,no puede venir vacio!"
      }); 
      return; 
    } 
// Mandamos los parametros
const producto = {
    codigo: req.body.codigo, 
    nombre: req.body.nombre, 
    categoria: req.body.categoria,
    precio_venta: req.body.precio_venta, 
    iva_pct: req.body.iva_pct,
    fecha_ingreso: req.body.fecha_ingreso,
    status: req.body.status ? req.body.status : true
} 
// Creamos el pruducto como recurso en la base de datos
Producto.create(producto)
.then(data => {
    res.send(data);
}) 
.catch(err =>{
   res.status(500).send({
    message: err.message || "Hubo problemas al registrar el producto!"
   });
});
};

// GET - Obtenemos todos los productos
exports.findAll = (req, res) => {
    const nombre = req.query.nombre;
    let condicion = nombre ? { nombre : {[Op.iLike]: `%${nombre}%`}} : null;
    Producto.findAll ({where: condicion})
    .then(data => {
        res.send(data)
    }) 
    .catch(err => {
        res.status(500).send({
            message: err.message || "Error al recuperar todos los productos!"
        });
    }); 
};  

// GET - Obtenemos un solo producto por su ID
exports.findOne = (req, res) => {
    const id = req.params.id; 
    Producto.findByPk(id)
    .then(data => {
        res.send(data)
    }) 
    .catch(err => {
        res.status(500).send({
            message : "Error al recuperar el producto con id = " + id
        });
    });
};  
// POST - Actualizar un producto por id
exports.update = (req, res) => {
    const id = req.params.id;  
    Producto.update(req.body, {where: {id: id}})
    .then(num => {
        if(num == 1){
            res.send({message: "Producto actualizado correctamente!"});
        }else{
            res.send({message: "Error al actualizar el producto!"});
        }
    })
    .catch(err => {
        res.status(500).send({
            message: 
             err.message || "No se encontro el producto con id = " + id
        });
    });  
};
// DELETE - Eliminar un producto por su id
exports.delete = (req,res) => {
    const id = req.params.id;
    Producto.destroy({where: {id: id}})
    .then(num => {
        if(num == 1){
            res.send({message: "Producto eliminado correctamente!"});
        }else{
            res.send({message: "Error al eliminar el producto!"});
        }
    }) 
    .catch(err => {
        res.status(500).send({
            message: 
                err.message || "Error al eliminar el producto con id = " + id 
        });
    });
};
// DELETE - Eliminar todos los productos!
exports.deleteAll = (req, res) => {
 Producto.destroy({where: {}, truncate: false})
 .then(nums => {
    res.send({message: `${nums} Productos eliminados correctamente!`});
 }) 
 .catch(err => {
    res.status(500).send({
        message: err.message || "Hubo un problema al eliminar todos los productos!"});
 });
};
// GET - Buscar todos los productos activos
exports.findAllStatus = (req, res) => {
    Producto.findAll({where: {status : true}})
    .then(data => {
        res.send(data)
    })
    .catch(err => {
        res.status(500).send({
            message: 
                err.message || "Hubo un problemas en encontrar todos los productos activos!"
        });
    });
}; 

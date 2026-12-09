// Importamos el modelo
const db = require("../models/"); 
const service = require("../services/inventario.service.js");
// Nos dirigimos al modelo exacto que queremos
const Inventario = db.inventarios;  
const Producto = db.productos;
// Utilizamos herramientas de condicionales
const Op = db.sequelize.Op;

// Validamos antes que el cuerpo del inventario no venga si su stock inicial!
exports.create = (req, res) => {
    if(!req.body.stock_total){
        res.status(500).send({message: "El stock inicial no puede estar vacio!"});
        return;
    } 
// Mandamos el cuerpo del modelo
const inventario = {
    idProducto: req.body.idProducto,
    stock_total: req.body.stock_total, 
    stock_actual: req.body.stock_actual,
    stock_minimo: req.body.stock_minimo,
    fecha_ultimo_ingreso: req.body.fecha_ultimo_ingreso,
    status: req.body.status ? req.body.status : true
}  
// Creamos el POST!
Inventario.create(inventario)
.then(data => {
    res.send(data);
}) 
.catch(err => {
    res.status(500).send({
        message: err.message || "Hubo un error el registrar el producto en el invetario!"});
    });
};
// Buscamos los productos en el inventario! GET
exports.findAll = (req, res) => {
    Inventario.findAll({
        include:({model: Producto})
    })
    .then(data => {
        res.send(data);
    }) 
    .catch(err => {
        res.status(500).send({
            message: err.message || "Hubo un problema al recuperar todos los productos del inventario!"});
    });
}; 
// Buscamos un producto del inventario por su id unico! Get
exports.findOne = (req, res) => {
    const id = req.params.id
    Inventario.findByPk(id)
    .then(data => {
        res.send(data)
    }) 
    .catch(err => {
        res.status(500).send({message: "Hubo un problema al recuperar el inventario con id = "+ id});
    });
}; 
// Buscamos un producto del invetario que este activo! Get
exports.findAllStatus = (req, res) => {
     Inventario.findAll({where:{status: true}})
     .then(data =>{
        res.send(data)
     })
     .catch(err => {
        res.status(500).send({
          message: err.message || "Hubo un error en encontrar los inventarios activos!"});
     });
};
// Actualizamos un inventario por su id
exports.update = (req, res) => {
    const id = req.params.id; 
    Inventario.update(req.body, {where : {id: id}})
    .then(num => {
        if(num == 1){
             res.send({message: "Inventario actualizado correctamente!"});   
        }else{
            res.send({message: "No se pudo actualizar el inventario del producto!"});
        }
    }) 
    .catch(err => {
       res.status(500).send({
        message: 
        err.message || "No se encontro el inventario con id = " + id
       });
    });
};
// Eliminamos un inventario por su id
exports.delete = (req, res) => {
    const id = req.params.id
    Inventario.destroy({where: {id: id}})
    .then(num => {
        if(num == 1){
            res.send({
                message: "Producto eliminado correctamente!"});
        }else{
            res.send({
                message: "Error al eliminar el inventario!"
            });
        }
    }) 
    .catch(err => {
        res.status(500)({
            message: 
            err.message || "Hubo un problema el eliminar el producto con id = "+ id
        });
    });
}; 
// Eliminar todos los invetarios!
exports.deleteAll = (req, res) => {
    Inventario.destroy ({where: {}, truncate: false})
    .then(nums => {
        res.send({message: `${nums} Productos eliminados correctamente!`})
    }) 
    .catch(err => {
       res.status(500).send({
        message: 
        err.message || "Hubo un error al eliminar todos los inventarios!"
       });
    });
};

// Descontar del stock!
exports.descontar = (req, res) => {
    const cantidad = Number(req.body.cantidad);
    service.descontarStock(req.params.id, cantidad)
        .then(resultado => 
            res.send(resultado))
        .catch(err => 
            responderError(err, res));
};
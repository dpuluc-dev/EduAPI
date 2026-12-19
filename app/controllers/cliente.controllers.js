
const db = require("../models/"); 
const Cliente = db.clientes; 
const Op =  db.sequelize.Op; 

//  Validamos que el cliente no venga sin nombre!
exports.create = (req, res) => {
    if(!req.body.nombre){
        res.json({info: " El nombre no puede venir vacio!"});
        return; 
    }   
 const cliente = {
    nombre: req.body.nombre, 
    nit: req.body.nit,
    telefono: req.body.telefono, 
    email: req.body.email, 
    direccion: req.body.direccion,
    fecha_ingreso : req.body.fecha_ingreso, 
    status: req.body.status ? req.body.status: true
} 

Cliente.create(cliente)
.then(data => {
    res.json(data)
}) 
.catch(err => {
    res.status(500).json({ info: err.info || "Hubo un error al crear el cliente!"});
    });
}
 
// Buscamos un cliente en especifico por su ID
exports.findOne = (req, res) => {
    const id = req.params.id
    Cliente.findByPk(id) 
    .then(data => {
        res.json(data)
    }) 
    .catch(err => {
        res.status(500).json({ info: err.info || "No se encontro el id = " + id });
    });
}; 

// Buscamos los todos los clientes! 
exports.findAll = (req, res) => {
    const nombre = req.query.nombre
    let condicion = {status : true} 
    if(nombre){
        condicion.nombre = {[Op.iLike] : `%${nombre}%`}
    }
    Cliente.findAll({where : condicion})
    .then(data => {
        res.json(data)
    }) 
    .catch(err => {
        res.status(500).json({
            info: 
            err.info || "No hubo respuesta de los clientes!"
        });
    });
}; 
 // Buscamos todos los cliente activos
 exports.findAllStatus  = (req, res) => { 
     Cliente.findAll({where : {status : true}}) 
     .then(data=>{
        res.json(data)
     }) 
     .catch(err => {
        res.status(500).json({
            info: 
            err.info || "Hubo un problema en encontrar los datos activos!"
        });
     });
    };  

    // actualizar un cliente por su id!
    exports.update = (req, res) => {
        const id = req.params.id 
        Cliente.update(req.body,{where:{id : id}})
        .then(num => {
           if(num == 1){
            res.json({info: "Cliente actualizado correctamente!"});
           }else{
            res.json({info: "Error al actualizar el cliente!"});
           }
        })
        .catch(err => {
            res.status(500).json({
                info: "No se encontro el cliente con id = " + id
            });
        });
    };


// Elimar a uno en especifico
exports.delete = (req, res) => {
    const id  = req.params.id
    Cliente.destroy({where : {id: id}}) 
    .then(num => {
        if(num == 1){
            res.json({info: "Cliente eliminado correctamente!"});
        }else{ 
            res.json({info: "Hubo problemas al eliminar el cliente!"});
        }

    }) 
    .catch(err => {
        res.status(500).json({
            info: 
            err.info || "No se encontro se pudo eliminar el cliente con id = " + id
        });
    });
}; 

// Eliminar todos los clientes!
exports.deleteAll = (req, res) =>{
    Cliente.destroy({where: {}, truncate: false})
    .then(nums => {
        res.json({info:  `${nums} Clientes eliminados correctamente!`}); 
    }) 
    .catch(err => {
        res.status(500).json({
            info: 
            err.info || "Hubo problemas al eliminar todos los clientes!"
        });
    });
}; 

/*
con import
import Rol from "./models/roles.models.js";
import Usuario from "./models/usuario.models.js"
*/

// con require
const db = require("../models/"); 
const Rol = db.roles; 
const Op = db.Sequelize.Op; 

// Validamos de que el nombre del rol no venga vacio!
exports.create = (req, res) => {
    if(!req.body.nombre){
        res.status(400).send({
            message: "El nombre del rol no puede venir vacio!"
        });  
        return; 
    } 
// Mandamos los atributos del modelo del rol!
const rol = {
  nombre: req.body.nombre, 
  descripcion: req.body.descripcion, 
  fecha_creado: req.body.fecha_creado, 
  status: req.body.status ? req.body.status : true
} 
// Creamos el modelo del rol en la BD 
Rol.create(rol)
.then(data => {
    res.send(data)
}) 
.catch(err => {
   res.status(500).send({
    message: err.message || "Error al crear el rol!"});
  });
}; 
// Optenemos un rol en especifico por su id!
// es que si coloco un id que no existe me tira codigo 200 pero el body viene vacio!
exports.findOne = (req, res) => {
    const id = req.params.id 
    Rol.findByPk(id)
    .then(data => {
        if(!data){
            res.status(404).json({message: err.message || "No existe rol con con id = " + id});
        }  
        // de lo contrario
        res.json(data)
    }) 
    .catch(err => {
        res.status(500).json({ message: err.message || "Hubo un problema con el servidor, para encontrar el id del rol!"});
    });
}; 
// Optenemos a todos los id!
exports.findAll = (req, res) => {
    const nombre =  req.query.nombre
    let condicion = {status : true}
    if(nombre){
        condicion.nombre = {[Op.iLike] : `%${nombre}%`} 
    }
    Rol.findAll({where : condicion})
    .then(data => { res.json(data)}) 
    .catch(err => {res.status(500).json({ msg: err.msg || "Hubo un problema con el servidor!"}); 
   }); 
};  
// Optenemos todos los roles activos
exports.findAllStatus = (req, res) => {
    Rol.findAll({where: {status : true}})
    .then(data => {
        res.json(data)
    }) 
    .catch(err => {
        res.status(500).json({info: err.info || "No se encontraron roles activos!"});
    });    
};
// Actualizar un usuario por si id
exports.update = (req, res)  => {
    const id = req.params.id 
    Rol.update(req.body, {where: {id : id}})
    .then(num => {
        if(num == 1){
            res.json({info: "Rol actualizado correctamente!"});
        }else{
            res.json({info: "El rol no se pudo actualizar"});
        }
    }) 
    .catch(err => {
        res.status(500).json({info: 
            err.info || "No se encontro rol con id = " + id});
    });
}; 
// Elimar un rol por su id
exports.delete = (req, res) => {
    const id = req.params.id 
    Rol.destroy({where: {id : id}}) 
    .then(num => {
        if(num == 1){
            res.json({info: "Rol eliminado correctamente!"});
        }else{
            res.json({info: "No se pudo elimar el rol!"});
        }
    }) 
    .catch(err => {
        res.status(500).json({info:  "No se encontro el id con = " + id});
    });
};
// Eliminar todos los registros!
exports.deleteAll = (req, res) => {
    Rol.destroy({where: {}, truncate : false})
    .then(nums => {
       if(nums == 1){
        res.json({info: `${nums} Usuarios eliminados correctamente!`});
       }
    }) 
    .catch(err => {
        res.status(500).json({info: 
            err.info || "Error al elimar todos los usuarios!"
        });
    });
}; 

/* 
// Borra todo, "uno por uno" (DELETE)
Producto.destroy({ where: {}, truncate: false });

// Borra todo, de golpe (TRUNCATE)
Producto.destroy({ truncate: true });
*/

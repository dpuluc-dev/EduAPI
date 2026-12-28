
const db = require("../models/"); 
const Venta = db.roles;  
const Usuario = db.usuarios; 
const Cliente = db.clientes;
const Op = db.sequelize.Op; 

exports.create = (req, res) => { 
// Validar que venga el id del vendedor!
if(!req.body.idUsuario){
    res.status(400).json({info: "El Vendedor no puede venir vacio!"}); 
    return;
} 
// Creamos el cuerpo de la venta
const venta = {
    idUsuario: req.body.idUsuario, 
    idCliente: req.body.idCliente, 
    fecha_venta: req.body.fecha_venta, 
    metodo_pago: req.body.metodo_pago, 
    subtotal: req.body.subtotal, 
    iva: req.body.subtotal, 
    total: req.body.total, 
    status: req.body.status ? req.body.status : "pendiente"
};
// Creamos el objeto
exports.create = (req, res) 
    Venta.create(venta)
    .then(data => {
        res.json(data)
    }) 
    .catch(err => {
        res.status(500).json({info: 
            err.info || "Hubo un error en registrar la venta!"
        }); 
    });
};
// Buscamos una en venta en especifico por su ID 
// que inclye el Usuario y el CLiente
exports.findOne = (req, res) => {
  const id = req.params.id
  Venta.findByPk(id)
  .then(data => {
    res.json(data)
  })
  .catch(err => {
    res.stutus(500).json({info: 
        err.info || "No se encontro la venta con el id = " + id
     });
  });
};  
// Buscamos todas la ventas! 



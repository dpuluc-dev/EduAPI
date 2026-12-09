            // LOGICA DEL NEGOCIO //

// Importamos el modelo
const db = require("../models/"); 
// y nos dirijimos a los modelo exactos que queremos usar
const Inventario = db.inventarios; 
const Producto = db.productos;

// Creamos una clase que hereda (extends) de Error, que ya viene en JavaScript.
// Es un Error normal, pero con un dato extra: el código HTTP (status).
// El constructor recibe el mensaje y el status (por defecto 500).
// super(message) llama al constructor de la clase padre (Error)
// para que guarde el mensaje.
// this.status guarda el código HTTP en este objeto.
class ServiceError extends Error {
    constructor(message, status = 500){
        super(message)
        this.status = status;
    }
}  

// 'exports.deconstarStock' para que el controlador lo use
// async: esta funcion espera cosas lentas de la base de datos 
// la cantidad ingresada debe ser entero y la cantidad debe ser mayo o igual a 1
// transaccion es abre un 'todo o nada', 
// await "quédate esperando aquí hasta que vuelva
// version 2
exports.descontarStock = async (id, cantidad) => { 
if(Number.isInteger(cantidad) && cantidad >= 1){ 
return db.sequelize.transaction(async (t) => {
const env = await Inventario.findByPk(id ,{
    transaction : t,
    lock: t.LOCK.UPDATE
        });  
        // Respuesta 1: existe?
        if(!env) throw new ServiceError ("Inventario no encontrador!", 404);
        // Respues 2: esta activo?
        if(!env.status) throw new ServiceError("Inventario inactivo!", 409);
        // Respuesta 3: alcanza el stock para el consumidor?
        if(env.stock_actual < cantidad) throw new ServiceError("Stock insuficiente!", 409);
        // Hacemos el descuento!
        env.stock_actual -= cantidad; 
        await env.save({transaction: t});
        return env; 
    });
    }else{
        throw new ServiceError("La cantidad debe ser mayor a 0", 400);
    } 
}


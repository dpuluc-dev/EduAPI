            // LOGICA DEL NEGOCIO //

// Importamos el modelo
const db = require("../models/"); 
// y nos dirijimos a los modelo exactos que queremos usar
const Inventario = db.inventarios; 


class ServiceError extends Error {
    constructor(message, status = 500){
        super(message)
        this.status = status;
    }
}  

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

// Creamos el modelo de producto como segunda tabla en nuestra BD
module.exports = (sequelize, Sequelize) => {
const Producto = sequelize.define("producto", {
    codigo: {
        type: Sequelize.STRING
    }, 
    nombre: {
        type: Sequelize.STRING
    }, 
    categoria: {
        type: Sequelize.STRING
    }, 
    precio_venta: {
        type: Sequelize.DOUBLE
    }, 
    iva_pct: {
        type: Sequelize.DOUBLE
    },  
    fecha_ingreso: {
        type: Sequelize.DATEONLY
    }, 
    status: {
        type: Sequelize.BOOLEAN
    }
}); 
return Producto; 
} 

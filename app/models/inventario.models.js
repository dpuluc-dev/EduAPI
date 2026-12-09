// Modelos del inventario
module.exports = (sequelize, Sequelize) => {
    const Inventario = sequelize.define("inventario", {
     // Llave foranea de la tabla a convina id + el nombre de la tabla "La primero letra en mayuscula"
     // igual en el index
     idProducto : {
        type: Sequelize.INTEGER
     }, 
     stock_total: {
        type: Sequelize.INTEGER
     }, 
     stock_actual: {
        type: Sequelize.INTEGER
        }, 
     stock_minimo: {
        type: Sequelize.INTEGER
     },
     fecha_ultimo_ingreso: {
        type: Sequelize.DATEONLY
     }, 
     status: {
        type: Sequelize.BOOLEAN
     }
    });  
    return Inventario;
} 

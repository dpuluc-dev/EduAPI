
module.exports = (sequelize, Sequelize) => {
    const Venta = sequelize.define("ventas", {
    idUsuario: {
        type: Sequelize.INTEGER
    }, 
    idCliente: {
        type: Sequelize.INTEGER
    }, 
    fecha_venta: {
        type: Sequelize.DATEONLY
    }, 
    metodo_pago: {
        type: Sequelize.EMUN("efectivo","transferencia", "targeta"),  
        // campo puede estar vacio? -- No
        allowNull: false,  
        defaultValue: "efectivo"
    }, 
    subtotal: {
        type: Sequelize.DOUBLE
    }, 
    iva: {
        type: Sequelize.DOUBLE
    }, 
    total: {
        type: Sequelize.DOUBLE
    },  
    status: {
        type: Sequelize.EMUN("pendiente", "cancelada", "pagada"), 
        allowNull: false, 
        defaultValue: "pendiente"
    }
    });
    return Venta; 
};
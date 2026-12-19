module.exports = (sequelize, Sequelize) => {
    const Cliente = sequelize.define("clientes", { 

    nombre: {
        type: Sequelize.STRING
    },  
    nit: {
        type: Sequelize.STRING
    }, 
    telefono: {
        type: Sequelize.STRING
    }, 
    email: {
        type: Sequelize.STRING
    },
    direccion: {
        type: Sequelize.STRING
    },  
    fecha_ingreso: {
        type: Sequelize.DATEONLY
    },
    status: {
        type: Sequelize.BOOLEAN
    }
    });
    return Cliente; 
}
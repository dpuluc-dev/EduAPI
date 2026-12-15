
module.exports = (sequelize, Sequelize) => {
    const Rol = sequelize.define("rol", { 

    nombre: {
        type: Sequelize.STRING    
    }, 
    descripcion: {
        type: Sequelize.STRING
    },
    fecha_creado: {
        type: Sequelize.DATEONLY
    },
    status: {
        type: Sequelize.BOOLEAN
    }  

    });  
    return Rol;
} 

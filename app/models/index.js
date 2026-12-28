// Cargamos el archivo de configuracion que contiene los datos de conexion a la base datos
const dbConfig = require("../config/db.config.js");
//Importamos Sequelize, el 'ORM' que nos permite trabajar con postgreSQL como objetos JS
const Sequelize = require("sequelize");
// Creamos una instancia de o para Sequelize con los parametros de conexion, incluyendo SSL para Neon
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
    host: dbConfig.HOST, // Direccion del servidor (host) de la base de datos
    port: dbConfig.PORT, // Nuevo para local
    dialect: dbConfig.dialect, // el tipo de base de datos en este caso Postgres
    // Configuraciones específicas del dialecto (PostgreSQL), incluyendo la conexión segura SSL
    dialectOptions: {
    ssl: {
      require: true,              // Indica que la conexión debe usar SSL obligatoriamente
      rejectUnauthorized: false   // Acepta certificados autofirmados o no verificados (útil en entornos no productivos)
    }
    },
    //Configuracion de 'pool'  para optimizar el rendimiento
    pool: {
        max: dbConfig.pool.max,
        min: dbConfig.pool.min,
        acquire: dbConfig.pool.acquire,
        idle: dbConfig.pool.idle
    }
});
// Creamos un objeto 'db' que exportamos para acceder a Sequelize y los modelos desde otras partes del proyecto
const db = {};
// Asignamos la clase Sequelize al objetos 'db' util si se requiere usar metodos ORM manualmente
db.Sequelize = Sequelize;
// Asignamos la instancia de conexion Sequelize con los parametros defenidos
db.sequelize = sequelize;
// Importamos el modelo del usuario desde la carpeta 'models' y lo registramos en el objeto 'db'
// Le pasamos la instancia de conexion 'sequelize' como argumentos
// Primero la minuscula y luego la mayuscula
db.usuarios = require("./usuario.models.js")(sequelize, Sequelize);
db.productos = require("./producto.models.js")(sequelize, Sequelize); 
db.inventarios = require("./inventario.models.js")(sequelize, Sequelize); 
db.roles = require("./roles.models.js")(sequelize, Sequelize); 
db.clientes = require("./cliente.models.js")(sequelize, Sequelize);
db.ventas = require("./venta.models.js")(sequelize, Sequelize);
// Exportamos el objeto 'db' para que cualquier modulos lo pueda utilizar
module.exports = db;

// Como dato adicional el index es el unico archivo en donde podemos realizar la relaciones de llaves foraneas

db.productos.hasMany(db.inventarios, {foreignKey: "idProducto"}); 
db.inventarios.belongsTo(db.productos, {foreignKey: "idProducto"}); 

db.roles.hasMany(db.usuarios, {foreignKey: "idRol"}); 
db.usuarios.belongsTo(db.roles, {foreignKey: "idRol"}); 


// Relaciones de tres llaves foraneas! (Ventas, Usuario, Cliente)
// un usuario puede tener muchas ventas y una venta pertenece al usuario!
db.usuarios.hasMany(db.ventas, {foreignKey: "idUsuario"}); 
db.ventas.belongsTo(db.usuarios, {foreignKey: "idUsuario"});   
db.clientes.hasMany(db.ventas, {foreignKey: "idCliente"}); 
db.ventas.belongsTo(db.clientes, {foreignKey: "idCliente"}); 


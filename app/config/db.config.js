
/*
  
Instalamos los paquetes de 'node.js'

npm init
npm install express sequelize pg pg-hstore cors --save

*/

/* 'module.export' cree este paquete con estos parametros, 
para que cualquier modulo que lo necesite aqui esta! */

module.exports = {
    HOST: "localhost",
    USER: "mysql",
    PASSWORD: "1234",
    DB: "SalesInventoryManagement",
    PORT: 1433,
    dialect: "mssql",
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
};
 
/*

module.exports = {
    HOST: "ep-rapid-tooth-bd6dhca9-pooler.c-8.us-east-2.aws.neon.tech",
    USER: "neondb_owner",
    DB: "neondb",
    PASSWORD: "npg_FRlNnUxg6O7a",
    dialect: "postgres",
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
};

*/

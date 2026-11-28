module.exports = app => {
    const usuarios = require("../controllers/usuario.controllers.js"); 
    let router = require("express").Router(); 
    // Creamos un nuevo uliente!
    router.post("/create/", usuarios.create);
    // Recuperar todos los usuarios!
    router.get("/", usuarios.findAll);
    // Recuperar todos los usuarios activos
    router.get("/status", usuarios.findAllStatus);
    // Recuperar un usuario por su id!
    router.get("/:id", usuarios.findOne); 
    // Actuzalizar un usuario por su id
    // Correcion router.update a router.put
    router.put("/update/:id", usuarios.update);
    // Eliminar un usuario por si id
    router.delete("/delete/:id", usuarios.delete); 
    // Eliminar todos los usuarios
    // Correcion: "/delete/" a solo "/" y la expresion de delete a deleteAll!
    router.delete("/", usuarios.deleteAll);
    // Nuestro endpoint de rutas
    app.use("/api/usuario", router);
}; 
// Los metodos del rauter es get, post put y delete!

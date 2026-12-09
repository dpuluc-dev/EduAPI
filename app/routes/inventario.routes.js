module.exports = app => {
 const inventarios = require("../controllers/inventario.controllers.js"); 
 let router = require("express").Router(); 
 router.post("/create/", inventarios.create); 
 router.get("/", inventarios.findAll); 
 router.get("/status/", inventarios.findAllStatus); 
 router.get("/:id", inventarios.findOne); 
 router.put("/update/:id", inventarios.update); 
 router.put("/descontar/:id", inventarios.descontar);
 router.delete("/delete/:id", inventarios.delete); 
 router.delete("/", inventarios.deleteAll); 
 app.use("/api/inventario", router);
} 

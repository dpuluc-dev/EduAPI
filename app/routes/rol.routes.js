
module.exports = app => {
    const roles = require("../controllers/roles.controllers.js"); 
    let router = require("express").Router(); 
    router.post("/create/", roles.create); 
    router.get("/", roles.findAll);  
    router.get("/status", roles.findAllStatus); 
    router.get("/:d", roles.findOne);  
    router.put("/update/:id", roles.update); 
    router.delete("/", roles.deleteAll);
    router.delete("/delete/:id", roles.delete);
    app.use("/api/rol", router); 
}

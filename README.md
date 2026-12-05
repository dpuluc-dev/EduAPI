# EduAPI

## Buenas prácticas para llaves foráneas (Sequelize + PostgreSQL)

Ejemplo: un producto tiene muchos inventarios, pero cada inventario pertenece a un solo producto.

1. **Define la cardinalidad antes de codificar.** Identifica si la relación es 1:N o N:M. En 1:N, la llave foránea vive siempre en la tabla del lado "muchos".
2. **Declara la relación en ambos sentidos.** Usa `hasMany` en el modelo padre y `belongsTo` en el hijo, con el mismo `foreignKey` en las dos.
3. **Centraliza las asociaciones en `models/index.js`.** Orden recomendado: modelos, relaciones y, al final, `module.exports = db`.
4. **Declara la columna FK explícitamente en el modelo hijo** (`idProducto: { type: Sequelize.INTEGER }`) para que el esquema sea legible y no dependa de nombres autogenerados.
5. **Estandariza la nomenclatura.** Elige `camelCase` o `snake_case` y úsalo igual en modelos, asociaciones, controladores y payloads JSON.
6. **Define el comportamiento de integridad referencial.** Configura `onDelete` y `onUpdate` (`CASCADE`, `RESTRICT`, `SET NULL`) según la regla de negocio.
7. **Valida la existencia del registro padre en el controlador** antes de crear el hijo, y devuelve un `404` o `400` claro en lugar de dejar que falle la base de datos.
8. **Usa `include` para consultar datos relacionados** (`Producto.findAll({ include: db.inventarios })`) en vez de hacer varias consultas manuales.
9. **No uses `sync({ force: true })` fuera de desarrollo**, porque borra los datos. Para cambios de esquema en producción usa migraciones (`sequelize-cli`).
10. **Documenta cada relación con un comentario**, por ejemplo `// productos 1 ---- N inventarios`.

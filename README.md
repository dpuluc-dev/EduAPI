# EduAPI

# EduAPI - Sistema de Inventario

API REST para gestionar inventario de productos, con descuento automático de stock y alertas de inventario bajo.

## Cómo funciona

1. Se registran los productos y su stock inicial en el inventario.
2. Cada vez que hay una salida o venta, el sistema descuenta la cantidad del stock.
3. Si la cantidad pedida es mayor al stock disponible, la operación se rechaza.
4. Si el stock queda igual o menor al mínimo definido, el sistema genera una alerta de reposición.

## Tecnologías

Node.js, Express, Sequelize y SQL Server.

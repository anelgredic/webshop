const userRouter = require("./userRoutes");
const addressRouter = require("./addressRoutes");
const categoryRouter = require("./categoryRoutes");
const subcategoryRouter = require("./subcategoryRoutes");
const productRouter = require("./productRoutes");
const cartRouter = require("./cartRoutes");
const shopOrderRouter = require("./shopOrderRoutes");

module.exports = [userRouter, addressRouter, categoryRouter, subcategoryRouter, productRouter, cartRouter, shopOrderRouter];

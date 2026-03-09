const { Router } = require('express');
const OrderController = require('../controllers/OrderController');

const routes = new Router();

routes.post('/order', OrderController.create); // [cite: 227]
routes.get('/order/list', OrderController.listAll); // [cite: 231]
routes.get('/order/:id', OrderController.getById); // [cite: 228]

module.exports = routes;
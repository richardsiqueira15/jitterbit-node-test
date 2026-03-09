const express = require('express');
const routes = require('./routes/orderRoutes');

class App {
  constructor() {
    this.server = express();
    this.middlewares();
    this.routes();
  }

  middlewares() {
    // Permite que a API receba dados em formato JSON
    this.server.use(express.json());
  }

  routes() {
    // Importa as rotas definidas (POST /order, GET /order/:id, etc)
    this.server.use(routes);
  }
}

module.exports = new App().server;
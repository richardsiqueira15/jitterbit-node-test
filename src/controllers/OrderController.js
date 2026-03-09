const Order = require('../models/Order');

class OrderController {
  // Criar um novo pedido (Mapeamento Obrigatório) [cite: 227, 243]
  async create(req, res) {
    try {
      const data = req.body;

      // Realizando o Mapping solicitado no PDF [cite: 244]
      const transformedOrder = {
        orderId: data.numeroPedido,
        value: data.valorTotal,
        creationDate: new Date(data.dataCriacao),
        items: data.items.map(item => ({
          productId: parseInt(item.idItem),
          quantity: item.quantidadeItem,
          price: item.valorItem
        }))
      };

      const newOrder = await Order.create(transformedOrder);
      return res.status(201).json(newOrder); // Status 201 para criação [cite: 249]
    } catch (error) {
      return res.status(400).json({ error: "Erro ao criar pedido", message: error.message });
    }
  }

  // Obter pedido por ID (Obrigatório) [cite: 228]
  async getById(req, res) {
    try {
      const { id } = req.params;
      const order = await Order.findOne({ orderId: id });
      
      if (!order) return res.status(404).json({ message: "Pedido não encontrado" });
      
      return res.status(200).json(order);
    } catch (error) {
      return res.status(500).json({ error: "Erro interno no servidor" });
    }
  }

  // Listar todos (Opcional) [cite: 230]
  async listAll(req, res) {
    const orders = await Order.find();
    return res.json(orders);
  }
}

module.exports = new OrderController();
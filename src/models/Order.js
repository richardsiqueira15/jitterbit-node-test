const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true }, // Mapeado de numeroPedido [cite: 244]
  value: { type: Number, required: true },               // Mapeado de valorTotal [cite: 244]
  creationDate: { type: Date, required: true },          // Mapeado de dataCriacao [cite: 244]
  items: [{
    productId: { type: Number, required: true },         // Mapeado de idItem [cite: 244]
    quantity: { type: Number, required: true },          // Mapeado de quantidadeItem [cite: 244]
    price: { type: Number, required: true }              // Mapeado de valorItem [cite: 244]
  }]
});

module.exports = mongoose.model('Order', OrderSchema);
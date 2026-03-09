# Jitterbit Technical Test - Order API 🚀

Este projeto é uma API REST desenvolvida em **Node.js** para o processo seletivo da Jitterbit. O objetivo principal é a integração de sistemas e o mapeamento de dados entre diferentes formatos.

## 📋 Funcionalidades
- **POST /order**: Recebe um JSON de pedido em português e realiza o mapeamento para o padrão do banco de dados (inglês).
- **GET /order/:id**: Recupera os detalhes de um pedido específico já transformado.
- **GET /order/list**: Lista todos os pedidos integrados.

## 🔄 Data Mapping (O Coração do Desafio)
A API realiza a transformação automática dos seguintes campos conforme exigido no teste:
- `numeroPedido` ➡️ `orderId`
- `valorTotal` ➡️ `value`
- `dataCriacao` ➡️ `creationDate`
- `items.idItem` ➡️ `productId` (Convertido para Number)
- `items.quantidadeItem` ➡️ `quantity`
- `items.valorItem` ➡️ `price`

## 🛠️ Tecnologias Utilizadas
- **Node.js** & **Express** (Framework Web)
- **MongoDB** com **Mongoose** (Base de dados NoSQL)
- **Dotenv** (Segurança de credenciais)

## ⚙️ Como Executar o Projeto
1. Clone o repositório.
2. Execute `npm install` para instalar as dependências.
3. Crie um ficheiro `.env` na raiz e adicione a sua `MONGO_URI`.
4. Inicie o servidor com `npm run dev` ou `npm start`.

---
*Desenvolvido como parte do Teste Teórico IE PS - Jitterbit.*
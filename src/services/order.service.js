// Servicio para crear compra del producto ACME corporation
const mockData = require('../models/mockData');

const createOrder = async (orderData) => {
  const newOrder = {
    orderID: String(mockData.orders.length + 1).padStart(8, '0'),
    orderstatus: "success",
    ...orderData
  };
  mockData.orders.push(newOrder);
  return newOrder;
};

module.exports = { createOrder };
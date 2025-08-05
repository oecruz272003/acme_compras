// Servicio para consultar el inventario ACME Corporation
const mockData = require('../models/mockData');

const checkProductInventory = async (productId) => {
  return mockData.inventory.find(p => p.productID === productId) || null;
};

module.exports = { checkProductInventory };
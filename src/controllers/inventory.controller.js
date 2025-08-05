// Lógica del controlador de inventario ACME
const { SUCCESS, NOT_FOUND, SERVER_ERROR } = require('../../.config/responseMessages');
const inventoryService = require('../services/inventory.service');
const getInventory = async (req, res) => {
  const { productId } = req.params;
  const { transactionid } = req.headers;

  try {
    const product = await inventoryService.checkProductInventory(productId);
    if (product) {
      return res.status(SUCCESS.status).json({
        status: SUCCESS.status,
        message: SUCCESS.message,
        transactionID: transactionid,
        product
      });
    } else {
      return res.status(NOT_FOUND.status).json({
        status: NOT_FOUND.status,
        message: NOT_FOUND.message,
        transactionID: transactionid,
        product: {}
      });
    }
  } catch (error) {
    return res.status(SERVER_ERROR.status).json({
      status: SERVER_ERROR.status,
      message: SERVER_ERROR.message,
      transactionID: transactionid,
      product: {}
    });
  }
};

module.exports = { getInventory };

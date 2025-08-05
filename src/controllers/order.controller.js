// Lógica del controlador createOrder 
const { SUCCESS, SERVER_ERROR } = require('../../.config/responseMessages');
const orderService = require('../services/order.service');

const createOrder = async (req, res) => {
  const { transactionid } = req.headers;
  const orderData = req.body;

  try {
    const order = await orderService.createOrder(orderData);
    return res.status(SUCCESS.status).json({
      status: SUCCESS.status,
      message: SUCCESS.message,
      transactionID: transactionid,
      order: {
        orderID: order.orderID,
        orderstatus: order.orderstatus
      }
    });
  } catch (error) {
    return res.status(SERVER_ERROR.status).json({
      status: SERVER_ERROR.status,
      message: SERVER_ERROR.message,
      transactionID: transactionid,
      order: {}
    });
  }
};

module.exports = { createOrder };
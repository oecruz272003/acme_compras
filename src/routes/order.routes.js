// Rutas de compra
const express = require('express');
const router = express.Router();
const { createOrder } = require('../controllers/order.controller');
const validateHeaders = require('../middlewares/validateHeaders');

router.post('/MS/purshase/MScreateOrderPurshase/V1/createOrder',
  validateHeaders, createOrder);

module.exports = router;
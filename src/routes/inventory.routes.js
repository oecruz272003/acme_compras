// Rutas de inventario
const express = require('express');
const router = express.Router();
const { getInventory } = require('../controllers/inventory.controller');
const validateHeaders = require('../middlewares/validateHeaders');

router.get('/MS/purshase/MScheckInventory/V1/chekProductInventory/:productId',
  validateHeaders, getInventory);

module.exports = router;
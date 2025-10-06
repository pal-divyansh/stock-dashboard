const express = require('express');
const {
  getStocks,
  getStock,
  getStockHistory,
  createStock,
  updateStockPrice
} = require('../controllers/stockController');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.route('/')
  .get(getStocks)
  .post(protect, createStock);

router.route('/:symbol')
  .get(getStock);

router.route('/:symbol/history')
  .get(getStockHistory);

router.route('/:symbol/price')
  .put(protect, updateStockPrice);

module.exports = router;

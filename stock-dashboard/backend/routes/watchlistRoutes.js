const express = require('express');
const {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
  addPriceAlert,
  removePriceAlert
} = require('../controllers/watchlistController');

const router = express.Router();

const { protect } = require('../middleware/auth');

router.use(protect);

router.route('/')
  .get(getWatchlist);

router.route('/:symbol')
  .post(addToWatchlist)
  .delete(removeFromWatchlist);

router.route('/:symbol/alert')
  .post(addPriceAlert)
  .delete(removePriceAlert);

module.exports = router;

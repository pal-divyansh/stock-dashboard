const User = require('../models/User');
const Stock = require('../models/Stock');

// @desc    Get user watchlist
// @route   GET /api/watchlist
// @access  Private
exports.getWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'watchlist',
      select: 'symbol name price change changePercent volume',
      options: { sort: { symbol: 1 } }
    });

    res.status(200).json({
      success: true,
      data: user.watchlist || []
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Add stock to watchlist
// @route   POST /api/watchlist/:symbol
// @access  Private
exports.addToWatchlist = async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    
    // Check if stock exists
    const stock = await Stock.findOne({ symbol });
    if (!stock) {
      return res.status(404).json({
        success: false,
        error: 'Stock not found'
      });
    }

    // Check if already in watchlist
    const user = await User.findById(req.user.id);
    if (user.watchlist.includes(symbol)) {
      return res.status(400).json({
        success: false,
        error: 'Stock already in watchlist'
      });
    }

    // Add to watchlist
    user.watchlist.push(symbol);
    await user.save();

    res.status(200).json({
      success: true,
      data: user.watchlist
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Remove stock from watchlist
// @route   DELETE /api/watchlist/:symbol
// @access  Private
exports.removeFromWatchlist = async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    
    const user = await User.findById(req.user.id);
    
    // Check if in watchlist
    if (!user.watchlist.includes(symbol)) {
      return res.status(400).json({
        success: false,
        error: 'Stock not in watchlist'
      });
    }

    // Remove from watchlist
    user.watchlist = user.watchlist.filter(s => s !== symbol);
    await user.save();

    res.status(200).json({
      success: true,
      data: user.watchlist
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Add price alert
// @route   POST /api/watchlist/:symbol/alert
// @access  Private
exports.addPriceAlert = async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    const { targetPrice } = req.body;

    // Validate target price
    if (!targetPrice || isNaN(targetPrice)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid target price'
      });
    }

    const user = await User.findById(req.user.id);
    
    // Check if alert already exists
    const existingAlert = user.alerts.find(
      alert => alert.symbol === symbol && alert.isActive
    );

    if (existingAlert) {
      return res.status(400).json({
        success: false,
        error: 'Alert already exists for this stock'
      });
    }

    // Add alert
    user.alerts.push({
      symbol,
      targetPrice: parseFloat(targetPrice),
      isActive: true
    });

    await user.save();

    res.status(200).json({
      success: true,
      data: user.alerts
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Remove price alert
// @route   DELETE /api/watchlist/:symbol/alert
// @access  Private
exports.removePriceAlert = async (req, res) => {
  try {
    const symbol = req.params.symbol.toUpperCase();
    
    const user = await User.findById(req.user.id);
    
    // Find and deactivate alert
    const alertIndex = user.alerts.findIndex(
      alert => alert.symbol === symbol && alert.isActive
    );

    if (alertIndex === -1) {
      return res.status(404).json({
        success: false,
        error: 'No active alert found for this stock'
      });
    }

    user.alerts[alertIndex].isActive = false;
    await user.save();

    res.status(200).json({
      success: true,
      data: user.alerts.filter(alert => alert.isActive)
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

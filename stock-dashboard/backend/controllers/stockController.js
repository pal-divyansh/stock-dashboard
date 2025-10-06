const Stock = require('../models/Stock');

// @desc    Get all stocks
// @route   GET /api/stocks
// @access  Public
exports.getStocks = async (req, res) => {
  try {
    const stocks = await Stock.find().sort({ symbol: 1 });
    res.status(200).json({
      success: true,
      count: stocks.length,
      data: stocks
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Get single stock
// @route   GET /api/stocks/:symbol
// @access  Public
exports.getStock = async (req, res) => {
  try {
    const stock = await Stock.findOne({ symbol: req.params.symbol.toUpperCase() });

    if (!stock) {
      return res.status(404).json({
        success: false,
        error: 'Stock not found'
      });
    }

    res.status(200).json({
      success: true,
      data: stock
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Get stock history
// @route   GET /api/stocks/:symbol/history
// @access  Public
exports.getStockHistory = async (req, res) => {
  try {
    const stock = await Stock.findOne(
      { symbol: req.params.symbol.toUpperCase() },
      { history: { $slice: -100 } } // Get last 100 history entries
    );

    if (!stock) {
      return res.status(404).json({
        success: false,
        error: 'Stock not found'
      });
    }

    res.status(200).json({
      success: true,
      data: stock.history
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Create stock
// @route   POST /api/stocks
// @access  Private/Admin
exports.createStock = async (req, res) => {
  try {
    const { symbol, name, price } = req.body;

    // Check if stock exists
    let stock = await Stock.findOne({ symbol: symbol.toUpperCase() });

    if (stock) {
      return res.status(400).json({
        success: false,
        error: 'Stock already exists'
      });
    }

    stock = await Stock.create({
      symbol: symbol.toUpperCase(),
      name,
      price,
      history: [{
        price,
        volume: 0
      }]
    });

    res.status(201).json({
      success: true,
      data: stock
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

// @desc    Update stock price (for simulation)
// @route   PUT /api/stocks/:symbol/price
// @access  Private/Admin
exports.updateStockPrice = async (req, res) => {
  try {
    const { price, volume = 0 } = req.body;
    const symbol = req.params.symbol.toUpperCase();

    const stock = await Stock.findOne({ symbol });

    if (!stock) {
      return res.status(404).json({
        success: false,
        error: 'Stock not found'
      });
    }

    // Calculate change and change percent
    const change = price - stock.price;
    const changePercent = (change / stock.price) * 100;

    // Update stock
    stock.price = price;
    stock.change = change;
    stock.changePercent = changePercent;
    stock.volume += volume;
    
    // Add to history
    stock.history.push({
      price,
      volume
    });

    // Keep only last 1000 history entries
    if (stock.history.length > 1000) {
      stock.history = stock.history.slice(-1000);
    }

    await stock.save();

    res.status(200).json({
      success: true,
      data: stock
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: 'Server Error' });
  }
};

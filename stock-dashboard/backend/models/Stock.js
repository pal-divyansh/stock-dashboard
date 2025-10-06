const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: [true, 'Please add a stock symbol'],
    unique: true,
    uppercase: true,
    trim: true,
    maxlength: [10, 'Symbol cannot be more than 10 characters']
  },
  name: {
    type: String,
    required: [true, 'Please add a company name'],
    trim: true,
    maxlength: [100, 'Name cannot be more than 100 characters']
  },
  price: {
    type: Number,
    required: [true, 'Please add a price'],
    min: [0, 'Price cannot be negative']
  },
  change: {
    type: Number,
    default: 0
  },
  changePercent: {
    type: Number,
    default: 0
  },
  volume: {
    type: Number,
    default: 0
  },
  history: [{
    timestamp: {
      type: Date,
      default: Date.now
    },
    price: Number,
    volume: Number
  }]
}, {
  timestamps: true
});

// Index for faster querying
stockSchema.index({ symbol: 1 });

module.exports = mongoose.model('Stock', stockSchema);

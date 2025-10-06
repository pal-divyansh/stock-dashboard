const Stock = require('../models/Stock');
const User = require('../models/User');

class PriceSimulator {
  constructor(io) {
    this.io = io;
    this.interval = null;
    this.updateFrequency = 3000; // 3 seconds
  }

  // Generate random price change (realistic stock movement)
  generatePriceChange(currentPrice) {
    // Random percentage change between -2% and +2%
    const changePercent = (Math.random() - 0.5) * 4;
    const change = currentPrice * (changePercent / 100);
    const newPrice = Math.max(0.01, currentPrice + change); // Ensure price doesn't go negative
    
    return {
      price: parseFloat(newPrice.toFixed(2)),
      change: parseFloat(change.toFixed(2)),
      changePercent: parseFloat(changePercent.toFixed(2))
    };
  }

  // Generate random volume
  generateVolume() {
    return Math.floor(Math.random() * 1000000) + 100000;
  }

  // Update all stock prices
  async updatePrices() {
    try {
      const stocks = await Stock.find();

      for (const stock of stocks) {
        const { price, change, changePercent } = this.generatePriceChange(stock.price);
        const volume = this.generateVolume();

        // Update stock in database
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

        // Emit price update via Socket.IO
        this.io.emit('priceUpdate', {
          symbol: stock.symbol,
          name: stock.name,
          price: stock.price,
          change: stock.change,
          changePercent: stock.changePercent,
          volume: stock.volume,
          timestamp: new Date()
        });

        // Check for price alerts
        await this.checkPriceAlerts(stock);
      }
    } catch (error) {
      console.error('Error updating prices:', error);
    }
  }

  // Check if any user alerts should be triggered
  async checkPriceAlerts(stock) {
    try {
      const users = await User.find({
        'alerts.symbol': stock.symbol,
        'alerts.isActive': true
      });

      for (const user of users) {
        const alerts = user.alerts.filter(
          alert => alert.symbol === stock.symbol && alert.isActive
        );

        for (const alert of alerts) {
          // Check if price crossed the target (either direction)
          const previousPrice = stock.history.length > 1 
            ? stock.history[stock.history.length - 2].price 
            : stock.price;

          const crossedUp = previousPrice < alert.targetPrice && stock.price >= alert.targetPrice;
          const crossedDown = previousPrice > alert.targetPrice && stock.price <= alert.targetPrice;

          if (crossedUp || crossedDown) {
            // Emit alert to specific user
            this.io.to(user._id.toString()).emit('priceAlert', {
              symbol: stock.symbol,
              name: stock.name,
              targetPrice: alert.targetPrice,
              currentPrice: stock.price,
              direction: crossedUp ? 'up' : 'down',
              message: `${stock.symbol} has ${crossedUp ? 'reached' : 'dropped to'} your target price of $${alert.targetPrice}`,
              timestamp: new Date()
            });

            // Deactivate the alert
            alert.isActive = false;
          }
        }

        if (user.isModified()) {
          await user.save();
        }
      }
    } catch (error) {
      console.error('Error checking price alerts:', error);
    }
  }

  // Start the price simulation
  start() {
    console.log('Starting price simulator...');
    this.interval = setInterval(() => {
      this.updatePrices();
    }, this.updateFrequency);
  }

  // Stop the price simulation
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
      console.log('Price simulator stopped');
    }
  }

  // Initialize default stocks
  async initializeStocks() {
    try {
      const stockCount = await Stock.countDocuments();
      
      if (stockCount === 0) {
        console.log('Initializing default stocks...');
        
        const defaultStocks = [
          { symbol: 'AAPL', name: 'Apple Inc.', price: 178.50 },
          { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.30 },
          { symbol: 'MSFT', name: 'Microsoft Corporation', price: 378.91 },
          { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 145.86 },
          { symbol: 'TSLA', name: 'Tesla Inc.', price: 242.84 },
          { symbol: 'META', name: 'Meta Platforms Inc.', price: 312.45 },
          { symbol: 'NVDA', name: 'NVIDIA Corporation', price: 495.22 },
          { symbol: 'NFLX', name: 'Netflix Inc.', price: 445.73 },
          { symbol: 'AMD', name: 'Advanced Micro Devices', price: 107.89 },
          { symbol: 'INTC', name: 'Intel Corporation', price: 43.21 }
        ];

        for (const stockData of defaultStocks) {
          await Stock.create({
            ...stockData,
            change: 0,
            changePercent: 0,
            volume: Math.floor(Math.random() * 10000000) + 1000000,
            history: [{
              price: stockData.price,
              volume: Math.floor(Math.random() * 1000000) + 100000
            }]
          });
        }

        console.log('Default stocks initialized');
      }
    } catch (error) {
      console.error('Error initializing stocks:', error);
    }
  }
}

module.exports = PriceSimulator;

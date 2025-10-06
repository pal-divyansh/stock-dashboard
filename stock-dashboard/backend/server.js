const express = require('express');
const http = require('http');
const socketio = require('socket.io');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const PriceSimulator = require('./utils/priceSimulator');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();
const server = http.createServer(app);
const io = socketio(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));

// Mount routers
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/stocks', require('./routes/stockRoutes'));
app.use('/api/watchlist', require('./routes/watchlistRoutes'));

// Health check route
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is running' });
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`New client connected: ${socket.id}`);

  // Handle user authentication for personalized alerts
  socket.on('authenticate', (userId) => {
    if (userId) {
      socket.join(userId);
      console.log(`User ${userId} authenticated and joined room`);
    }
  });

  // Handle stock subscription
  socket.on('subscribeStock', (symbol) => {
    socket.join(`stock-${symbol}`);
    console.log(`Client ${socket.id} subscribed to ${symbol}`);
  });

  // Handle stock unsubscription
  socket.on('unsubscribeStock', (symbol) => {
    socket.leave(`stock-${symbol}`);
    console.log(`Client ${socket.id} unsubscribed from ${symbol}`);
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log(`Client disconnected: ${socket.id}`);
  });
});

// Initialize and start price simulator
const priceSimulator = new PriceSimulator(io);

// Initialize default stocks and start simulator
(async () => {
  await priceSimulator.initializeStocks();
  priceSimulator.start();
})();

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  priceSimulator.stop();
  server.close(() => {
    console.log('HTTP server closed');
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});
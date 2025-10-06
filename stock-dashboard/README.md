# Real-Time Stock Market Dashboard

A MERN stack application with Socket.IO for real-time stock market data.

## Features

- 📊 **Real-time Stock Prices**: Live updates every 3 seconds via Socket.IO
- 📈 **Interactive Charts**: Historical price data visualization with Recharts
- ⭐ **Watchlist Management**: Add/remove stocks to your personal watchlist
- 🔔 **Price Alerts**: Set target prices and receive real-time notifications
- 🔐 **JWT Authentication**: Secure user registration and login
- 🌙 **Dark Mode Support**: Beautiful UI with Tailwind CSS
- 📱 **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

### Backend
- Node.js & Express
- MongoDB & Mongoose
- Socket.IO
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 19 with Vite
- Tailwind CSS
- Socket.IO Client
- Recharts for data visualization
- Lucide React for icons
- React Router for navigation
- Axios for API calls

## Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/stock-dashboard
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=30d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

4. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional):
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

4. Start the frontend development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. **Register/Login**: Create an account or login to access all features
2. **Browse Stocks**: View real-time stock prices on the dashboard
3. **View Details**: Click on any stock to see detailed information and charts
4. **Add to Watchlist**: Save your favorite stocks for quick access
5. **Set Price Alerts**: Get notified when a stock reaches your target price

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Stocks
- `GET /api/stocks` - Get all stocks
- `GET /api/stocks/:symbol` - Get single stock
- `GET /api/stocks/:symbol/history` - Get stock price history

### Watchlist
- `GET /api/watchlist` - Get user watchlist (protected)
- `POST /api/watchlist/:symbol` - Add stock to watchlist (protected)
- `DELETE /api/watchlist/:symbol` - Remove from watchlist (protected)
- `POST /api/watchlist/:symbol/alert` - Set price alert (protected)
- `DELETE /api/watchlist/:symbol/alert` - Remove price alert (protected)

## Socket.IO Events

### Client → Server
- `authenticate` - Authenticate user for personalized alerts
- `subscribeStock` - Subscribe to specific stock updates
- `unsubscribeStock` - Unsubscribe from stock updates

### Server → Client
- `priceUpdate` - Real-time price updates for all stocks
- `priceAlert` - Price alert notifications for user

## Project Structure

```
stock-dashboard/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── stockController.js
│   │   └── watchlistController.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── User.js
│   │   └── Stock.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── stockRoutes.js
│   │   └── watchlistRoutes.js
│   ├── utils/
│   │   └── priceSimulator.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── AlertNotification.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── StockCard.jsx
    │   │   └── StockChart.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── StockContext.jsx
    │   ├── pages/
    │   │   ├── Dashboard.jsx
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── StockDetail.jsx
    │   │   └── Watchlist.jsx
    │   ├── utils/
    │   │   ├── api.js
    │   │   └── socket.js
    │   ├── App.jsx
    │   ├── index.css
    │   └── main.jsx
    ├── .env
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.js
```

## Default Stocks

The application comes pre-loaded with 10 popular stocks:
- AAPL (Apple Inc.)
- GOOGL (Alphabet Inc.)
- MSFT (Microsoft Corporation)
- AMZN (Amazon.com Inc.)
- TSLA (Tesla Inc.)
- META (Meta Platforms Inc.)
- NVDA (NVIDIA Corporation)
- NFLX (Netflix Inc.)
- AMD (Advanced Micro Devices)
- INTC (Intel Corporation)

## Future Enhancements

- [ ] Cryptocurrency tracking
- [ ] AI-powered price predictions
- [ ] Email notifications for alerts
- [ ] Admin panel for stock management
- [ ] Historical data export
- [ ] Multiple watchlists
- [ ] Social features (share watchlists)
- [ ] News integration

## License

MIT

## Author

Built with ❤️ using MERN Stack + Socket.IO

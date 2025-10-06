# Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v16+)
- ✅ MongoDB installed and running
- ✅ Two terminal windows ready

## Step 1: Start MongoDB

### Windows
```powershell
# Start MongoDB service
net start MongoDB

# OR if MongoDB is not installed as a service
mongod
```

### Mac/Linux
```bash
# Start MongoDB service
sudo systemctl start mongod

# OR
brew services start mongodb-community
```

## Step 2: Start Backend Server

Open Terminal 1:
```powershell
cd stock-dashboard\backend
npm run dev
```

You should see:
```
MongoDB Connected: localhost
Server running in development mode on port 5000
Starting price simulator...
Default stocks initialized
```

## Step 3: Start Frontend Server

Open Terminal 2:
```powershell
cd stock-dashboard\frontend
npm run dev
```

You should see:
```
VITE v5.x.x ready in xxx ms

➜  Local:   http://localhost:5173/
```

## Step 4: Open Application

Open your browser and navigate to:
```
http://localhost:5173
```

## Testing the Application

### 1. View Dashboard (No Login Required)
- You should see 10 stocks with real-time updating prices
- Prices update every 3 seconds
- Click on any stock to view details and charts

### 2. Register a New Account
- Click "Register" in the navbar
- Fill in:
  - Username: `testuser`
  - Email: `test@example.com`
  - Password: `password123`
- Click "Create Account"

### 3. Test Watchlist
- After login, click on any stock
- Click "Add to Watchlist"
- Navigate to "Watchlist" in navbar
- You should see your saved stocks

### 4. Test Price Alerts
- Go to any stock detail page
- Set a target price (e.g., current price + $5)
- Wait for the price to reach that target
- You'll receive a notification

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB service first

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**: Change PORT in backend/.env or kill the process using that port

### Frontend Can't Connect to Backend
**Solution**: 
1. Ensure backend is running on port 5000
2. Check CORS settings in backend/server.js
3. Verify CLIENT_URL in backend/.env

### Stocks Not Updating
**Solution**:
1. Check browser console for Socket.IO connection
2. Verify backend terminal shows "New client connected"
3. Refresh the page

## Default Test Credentials

After registration, you can use:
- Email: `test@example.com`
- Password: `password123`

## API Testing with cURL

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get All Stocks
```bash
curl http://localhost:5000/api/stocks
```

## Next Steps

1. ✅ Explore all 10 pre-loaded stocks
2. ✅ Create multiple watchlists
3. ✅ Set price alerts for different stocks
4. ✅ Test real-time updates by opening multiple browser tabs
5. ✅ Try dark mode (if your system is in dark mode)

## Production Deployment

For production deployment:
1. Change JWT_SECRET in .env to a strong random string
2. Use MongoDB Atlas for cloud database
3. Deploy backend to Render/Railway/Heroku
4. Deploy frontend to Vercel/Netlify
5. Update CORS and environment variables

Enjoy your Stock Market Dashboard! 📈

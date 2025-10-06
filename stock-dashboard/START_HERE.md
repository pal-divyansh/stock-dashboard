# 🚀 START HERE - Stock Market Dashboard

Welcome! This guide will get you up and running in **5 minutes**.

## ✅ What You Have

A complete **Real-Time Stock Market Dashboard** with:
- 📊 Live stock prices (updates every 3 seconds)
- 📈 Interactive charts
- ⭐ Personal watchlists
- 🔔 Price alerts
- 🔐 User authentication
- 🌙 Beautiful dark mode UI

## 🎯 Quick Start (3 Steps)

### Step 1: Setup MongoDB (Choose One)

#### Option A: MongoDB Atlas (Cloud - Easiest) ⭐ RECOMMENDED
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Create free account → Create free cluster
3. Get connection string
4. Update `backend/.env`:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/stock-dashboard
   ```

#### Option B: Local MongoDB
See `MONGODB_SETUP.md` for detailed instructions.

### Step 2: Start Backend Server

Open Terminal 1:
```powershell
cd backend
npm run dev
```

✅ You should see:
```
MongoDB Connected: ...
Server running in development mode on port 5000
Starting price simulator...
Default stocks initialized
```

### Step 3: Start Frontend Server

Open Terminal 2:
```powershell
cd frontend
npm run dev
```

✅ You should see:
```
VITE ready in xxx ms
➜  Local:   http://localhost:5173/
```

## 🌐 Open Your Browser

Navigate to: **http://localhost:5173**

You should see the dashboard with 10 stocks updating in real-time!

## 🎮 Try These Features

### 1. Browse Stocks (No Login Required)
- View 10 pre-loaded stocks
- Watch prices update every 3 seconds
- Click any stock for details and charts

### 2. Create Account
- Click "Register" in navbar
- Username: `demo`
- Email: `demo@example.com`
- Password: `demo123`

### 3. Add to Watchlist
- Click any stock → "Add to Watchlist"
- Go to "Watchlist" in navbar
- See your saved stocks

### 4. Set Price Alert
- Go to stock detail page
- Enter target price
- Get notified when price reaches target

## 📚 Documentation

- **README.md** - Full project documentation
- **QUICKSTART.md** - Detailed quick start guide
- **MONGODB_SETUP.md** - MongoDB installation help
- **PROJECT_SUMMARY.md** - Complete project overview

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED
```
**Fix**: Start MongoDB or check connection string in `backend/.env`

### Port Already in Use
```
Error: EADDRINUSE :::5000
```
**Fix**: Kill process on port 5000 or change PORT in `backend/.env`

### Frontend Can't Connect
**Fix**: Ensure backend is running on port 5000

### Stocks Not Updating
**Fix**: 
1. Check browser console for errors
2. Verify Socket.IO connection
3. Refresh page

## 🎓 What's Included

### Backend
- ✅ Express REST API
- ✅ MongoDB database
- ✅ JWT authentication
- ✅ Socket.IO real-time updates
- ✅ Price simulator
- ✅ 10 default stocks

### Frontend
- ✅ React 19 + Vite
- ✅ Tailwind CSS
- ✅ Socket.IO client
- ✅ Interactive charts (Recharts)
- ✅ Responsive design
- ✅ Dark mode support

### Features
- ✅ Real-time price updates
- ✅ User authentication
- ✅ Personal watchlists
- ✅ Price alerts
- ✅ Historical charts
- ✅ Browser notifications

## 📊 Default Stocks

1. AAPL - Apple Inc.
2. GOOGL - Alphabet Inc.
3. MSFT - Microsoft
4. AMZN - Amazon
5. TSLA - Tesla
6. META - Meta Platforms
7. NVDA - NVIDIA
8. NFLX - Netflix
9. AMD - AMD
10. INTC - Intel

## 🔧 Tech Stack

**Backend**: Node.js, Express, MongoDB, Socket.IO, JWT
**Frontend**: React, Vite, Tailwind CSS, Recharts, Axios
**Real-time**: Socket.IO for WebSocket communication

## 🚀 Next Steps

1. ✅ Run the verification: `node verify-setup.js`
2. ✅ Setup MongoDB (see Step 1 above)
3. ✅ Start backend server
4. ✅ Start frontend server
5. ✅ Open http://localhost:5173
6. ✅ Create an account and explore!

## 💡 Tips

- Open multiple browser tabs to see real-time sync
- Enable browser notifications for price alerts
- Check the Network tab to see Socket.IO messages
- Try the app in dark mode
- Test on mobile devices (responsive design)

## 🎉 You're Ready!

Everything is set up and ready to go. Just follow the 3 steps above and you'll have a fully functional real-time stock market dashboard!

**Need help?** Check the other documentation files or the troubleshooting section above.

---

**Built with ❤️ using MERN Stack + Socket.IO**

Happy coding! 🚀

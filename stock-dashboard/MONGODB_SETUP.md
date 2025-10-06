# MongoDB Setup Guide

You have two options for MongoDB: Local Installation or Cloud (MongoDB Atlas)

## Option 1: MongoDB Atlas (Cloud - Recommended for Quick Start)

### Step 1: Create Free Account
1. Go to https://www.mongodb.com/cloud/atlas/register
2. Sign up for a free account
3. Create a free M0 cluster (512MB storage)

### Step 2: Setup Database Access
1. Click "Database Access" in left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Username: `stockuser`
5. Password: Generate a secure password (save it!)
6. Database User Privileges: "Read and write to any database"
7. Click "Add User"

### Step 3: Setup Network Access
1. Click "Network Access" in left sidebar
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### Step 4: Get Connection String
1. Click "Database" in left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string (looks like):
   ```
   mongodb+srv://stockuser:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password

### Step 5: Update Backend .env
```env
MONGODB_URI=mongodb+srv://stockuser:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/stock-dashboard?retryWrites=true&w=majority
```

**That's it! Your cloud database is ready.**

---

## Option 2: Local MongoDB Installation

### Windows Installation

#### Step 1: Download MongoDB
1. Go to https://www.mongodb.com/try/download/community
2. Select:
   - Version: Latest
   - Platform: Windows
   - Package: MSI
3. Click "Download"

#### Step 2: Install MongoDB
1. Run the downloaded `.msi` file
2. Choose "Complete" installation
3. **Important**: Check "Install MongoDB as a Service"
4. Check "Install MongoDB Compass" (GUI tool)
5. Click "Install"

#### Step 3: Verify Installation
Open PowerShell and run:
```powershell
mongod --version
```

You should see version information.

#### Step 4: Start MongoDB Service
```powershell
# Start MongoDB service
net start MongoDB

# Check if running
Get-Service MongoDB
```

#### Step 5: Test Connection
```powershell
# Connect to MongoDB shell
mongosh
```

You should see:
```
Current Mongosh Log ID: xxxxx
Connecting to: mongodb://127.0.0.1:27017
Using MongoDB: 7.x.x
```

Type `exit` to leave the shell.

### Mac Installation

#### Using Homebrew
```bash
# Install MongoDB
brew tap mongodb/brew
brew install mongodb-community

# Start MongoDB
brew services start mongodb-community

# Verify
mongod --version
```

### Linux (Ubuntu/Debian)

```bash
# Import MongoDB public GPG key
wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -

# Create list file
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list

# Update and install
sudo apt-get update
sudo apt-get install -y mongodb-org

# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Verify
mongod --version
```

---

## Verify MongoDB is Working

### Test Connection with Node.js
Create a test file `test-mongo.js`:

```javascript
const mongoose = require('mongoose');

const MONGODB_URI = 'mongodb://localhost:27017/stock-dashboard';
// OR for Atlas: 'mongodb+srv://...'

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB Connected Successfully!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Failed:', err.message);
    process.exit(1);
  });
```

Run it:
```bash
node test-mongo.js
```

---

## Troubleshooting

### Error: Connection Refused (Local)
```
MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017
```

**Solutions:**
1. Start MongoDB service:
   ```powershell
   net start MongoDB
   ```
2. Check if MongoDB is running:
   ```powershell
   Get-Service MongoDB
   ```
3. Check MongoDB logs:
   ```
   C:\Program Files\MongoDB\Server\7.0\log\mongod.log
   ```

### Error: Authentication Failed (Atlas)
```
MongooseServerSelectionError: bad auth : authentication failed
```

**Solutions:**
1. Verify username and password in connection string
2. Check Database Access user exists
3. Ensure password doesn't contain special characters (or URL encode them)

### Error: IP Not Whitelisted (Atlas)
```
MongooseServerSelectionError: connection <monitor> to xxx closed
```

**Solutions:**
1. Go to Network Access in Atlas
2. Add your current IP or use 0.0.0.0/0 for development

### Port Already in Use (Local)
```
Error: Address already in use
```

**Solutions:**
1. Kill existing MongoDB process:
   ```powershell
   Get-Process mongod | Stop-Process -Force
   ```
2. Or change the port in MongoDB config

---

## MongoDB Compass (GUI Tool)

MongoDB Compass is a visual tool to explore your database:

1. Open MongoDB Compass
2. Connection String:
   - Local: `mongodb://localhost:27017`
   - Atlas: Your Atlas connection string
3. Click "Connect"
4. You'll see your `stock-dashboard` database after running the app

---

## Quick Reference

### Local MongoDB
- **Connection String**: `mongodb://localhost:27017/stock-dashboard`
- **Start Service**: `net start MongoDB`
- **Stop Service**: `net stop MongoDB`
- **Shell**: `mongosh`

### MongoDB Atlas
- **Connection String**: `mongodb+srv://user:pass@cluster.mongodb.net/dbname`
- **Dashboard**: https://cloud.mongodb.com
- **Always Available**: No need to start/stop

---

## Recommendation

**For Development**: Use MongoDB Atlas (easier setup, no local installation)
**For Production**: Use MongoDB Atlas (managed, scalable, backups included)
**For Learning**: Use Local MongoDB (full control, offline access)

Choose the option that works best for you! 🚀

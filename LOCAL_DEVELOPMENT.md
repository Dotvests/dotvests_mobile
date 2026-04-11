# Local Development Guide

This guide helps you run the app with a local backend.

## Setup

### 1. Backend Setup

Start your backend on port 3000:
```bash
# In your backend directory
npm run dev
# or
yarn dev
# or
python manage.py runserver 3000
```

Backend should be running at: `http://localhost:3000`

### 2. Environment Configuration

Your `.env` file is already set up for local development:
```
EXPO_PUBLIC_API_URL=http://localhost:3000
```

### 3. Platform-Specific Setup

#### iOS Simulator (Easiest)
```bash
expo start --ios
```
✅ Uses `http://localhost:3000` - Works out of the box

#### Android Emulator
```bash
expo start --android
```

If you get connection errors, you may need to use:
```
EXPO_PUBLIC_API_URL=http://10.0.2.2:3000
```

This is Android's special alias for your host machine's localhost.

#### Physical Device
First, find your machine's local IP:

**macOS/Linux:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
# Look for: inet 192.168.x.x
```

**Windows:**
```bash
ipconfig
# Look for IPv4 Address
```

Then update `.env`:
```
EXPO_PUBLIC_API_URL=http://192.168.1.XXX:3000
# Replace XXX with your actual IP
```

And start the app:
```bash
expo start
# Scan QR code with Expo Go app
```

## API Debugging

### View API Calls in Console

The API client logs all requests/responses:

```
🔗 API Base URL: http://localhost:3000
🔐 Auth token added to request
✅ API Response: 200 POST /api/auth/login
```

### Test Endpoint

Test if backend is reachable:

```bash
# From terminal
curl http://localhost:3000/api/stocks

# Should return:
# {"success": true, "stocks": [...]}
```

## Common Issues

### Issue 1: Connection Refused
```
❌ connect ECONNREFUSED 127.0.0.1:3000
```

**Solution:**
- Make sure backend is running: `npm run dev`
- Check it's on port 3000
- Try accessing `http://localhost:3000` in browser

### Issue 2: Android Emulator Can't Connect
```
❌ Unable to reach http://localhost:3000
```

**Solution:**
Update `.env` to use Android's localhost alias:
```
EXPO_PUBLIC_API_URL=http://10.0.2.2:3000
```

### Issue 3: "Network Error" After Login
```
❌ Network Error: Request failed with status code 401
```

**Possible causes:**
- Token not being sent (check interceptor logs)
- Backend token validation failing
- Token expired

**Debug:**
```typescript
// In a component
import { useAuthStore } from '@/store';

const { token } = useAuthStore();
console.log('Token:', token); // Should show your JWT
```

### Issue 4: CORS Errors
```
❌ Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**
Your backend needs to allow requests from your app.

In backend (Express example):
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'http://localhost:3000', // Add your app's origin
  credentials: true
}));
```

## Testing Authentication

### 1. Create Test Account

Use your signup screen or curl:
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "Test User",
    "email": "test@example.com",
    "phone": "09012345678",
    "password": "testpass123"
  }'
```

### 2. Test Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "testpass123"
  }'

# Response should include: {"token": "eyJ...", "user": {...}}
```

### 3. Test Protected Endpoint

Get your token from login response, then:
```bash
curl http://localhost:3000/api/user/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Development Workflow

### 1. Start Backend
```bash
# Terminal 1
npm run dev  # or your backend start command
```

### 2. Start App
```bash
# Terminal 2
expo start

# Choose: i (iOS) or a (Android)
```

### 3. Test Features
- Use app to test auth, API calls, etc.
- Check console for API logs
- Use backend logs to debug issues

### 4. Deploy to Production
When ready to use production backend, update `.env`:
```
EXPO_PUBLIC_API_URL=https://dotvests-backend.onrender.com
```

Restart the app for changes to take effect.

## API Endpoints Available

Your backend provides these endpoints:

```
Authentication:
POST   /api/auth/login
POST   /api/auth/register
GET    /api/auth/me
POST   /api/auth/logout

User:
GET    /api/user/profile
PATCH  /api/user/profile
POST   /api/user/kyc
PATCH  /api/user/change-password
GET    /api/user/notifications

Stocks:
GET    /api/stocks
GET    /api/stocks/:ticker
GET    /api/stocks/watchlist/me
POST   /api/stocks/watchlist/add
DELETE /api/stocks/watchlist/:stock_id

Orders:
POST   /api/orders/place
GET    /api/orders/my-orders

Portfolio:
GET    /api/portfolio
GET    /api/portfolio/summary/performance

Wallet:
GET    /api/wallet
POST   /api/wallet/deposit
POST   /api/wallet/withdraw
GET    /api/wallet/transactions
```

## Debugging Tips

### Enable Network Logging
```typescript
// In app/api/client.ts, logs are enabled by default
console.log('🔗 API Base URL:', API_BASE_URL);
console.log('✅ API Response:', response.status, response.config.url);
console.log('❌ API Error:', { status, url, message, data });
```

### Check Auth Store State
```typescript
import { useAuthStore } from '@/store';

// In any component
const { token, user } = useAuthStore();
console.log('Auth Token:', token);
console.log('User:', user);
```

### Monitor AsyncStorage
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

// Check what's stored
const token = await AsyncStorage.getItem('auth_token');
const onboarding = await AsyncStorage.getItem('onboarding_completed');
console.log('Stored token:', token);
console.log('Onboarding done:', onboarding);
```

## Performance Tips

1. **Use Expo Tunnel for Physical Device**
   ```bash
   expo start --tunnel
   # Easier than finding IP address
   ```

2. **Disable Console Logs in Production**
   ```typescript
   // Before production build:
   // Remove console.log() calls or wrap in __DEV__
   if (__DEV__) {
     console.log('Debug info');
   }
   ```

3. **Cache API Responses**
   - React Query already caches (5 min stale time)
   - Adjust in `app/api/queryClient.ts`

## Switching Between Local & Production

Quick way to switch:

```bash
# Create local config
cp .env .env.local
# Edit .env for local development

# Create production config  
cp .env .env.production
# Edit .env.production for production

# Then use:
expo start --clear
# Clear cache when switching
```

## Next Steps

1. ✅ Update `.env` with your backend URL (already done)
2. ✅ Start your backend on port 3000
3. ✅ Start the app: `expo start`
4. ✅ Test onboarding flow
5. ✅ Test signup/login
6. ✅ Test API calls

Everything is ready for local development! 🚀

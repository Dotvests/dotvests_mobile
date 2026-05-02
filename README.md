# DotVests Mobile App 📱💰

A sleek, modern mobile trading application for buying and selling stocks with a crypto-inspired dark theme and gold accents. Built with React Native/Expo for iOS and Android.

## 🎯 What This App Does

**Crypto DotVests** is a full-featured stock trading mobile app that allows users to:

- **User Authentication**: Secure signup/login with onboarding flow, smart auth navigation, auto-logout on token expiry
- **Real-Time Market Data**: Browse stocks, view live prices, trending investments, detailed stock information
- **Watchlist Management**: Create custom watchlists to track favorite stocks with add/remove functionality
- **Trading System**: Place buy/sell orders (market & limit orders) with real-time order management and order history
- **Portfolio Tracking**: Monitor holdings with real-time calculations, track gains/losses, performance metrics, active positions
- **Wallet Management**: Deposit funds with multiple payment methods, withdraw to bank accounts, view detailed transaction history
- **User Profile Management**: Edit profile, KYC verification status, change password, achievements, and tier system
- **Biometric Security**: Fingerprint and facial recognition support (in development)

## 🎨 Design Philosophy

- **Dark Theme**: Sleek black background (#000) with gold accents (#D4AF37)
- **Crypto Aesthetic**: Modern, minimalist design with smooth animations
- **Responsive UI**: Works seamlessly on iOS, Android, and physical devices

## 🛠 Tech Stack

### Frontend
- **React Native** with **Expo** - Cross-platform mobile framework
- **Tamagui** - High-performance UI component library
- **Expo Router** - File-based routing system
- **TypeScript** - Full type safety across the app

### State Management & Data
- **Zustand** - Lightweight client state (auth, user data)
- **React Query** - Server state management with intelligent caching
- **AsyncStorage** - Persistent local storage (auth tokens, onboarding state)
- **Axios** - HTTP client with built-in interceptors and logging

### Styling
- **Tamagui** - Component-based styling with theme support
- **Expo Linear Gradient** - Gradient backgrounds and effects

## 📋 Key Features

### Authentication Flow
- Smart onboarding that only shows on first signup
- Returning users see login screen directly
- Automatic token persistence and restoration via AsyncStorage
- Auto-logout on unauthorized (401) responses
- Skip navigation redirects when already in authenticated routes

### API Integration (Fully Real)
- **All hardcoded mock data removed** - 100% real API integration
- Fully typed API services for all endpoints (stock, order, wallet, portfolio, user services)
- Request/response interceptors for auth token injection
- Automatic error handling and logging with emoji indicators
- Response transformers to normalize API data to UI expectations
- Proper HTTP methods: GET, POST, PATCH, DELETE with correct payloads

### Data Management
- React Query caching with configurable stale times (5-30 minutes per endpoint)
- UI-ready hooks that transform API data with formatting
- Real-time stock data with trend indicators, percentage changes, formatted prices
- Portfolio calculations from API performance data
- Dynamic user profile data fetching with real user info (name, email, KYC status)

### Screen Implementation (All Real Data)
- **Markets Screen**: Real trending stocks from `/api/stocks/trending/list`, live watchlist management
- **Trade Screen**: Real order placement via `/api/orders/place`, actual stock selection from `/api/stocks`, market & limit order support
- **Assets Screen**: Real portfolio from `/api/portfolio`, wallet balance from `/api/wallet`, deposit/withdraw with payment methods
- **Earn Screen**: Portfolio performance metrics from `/api/portfolio/performance`, real holdings with calculated returns
- **Profile Screen**: Real user data from `/api/user/profile`, KYC status indicators, dynamic badges based on actual performance

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ and npm/yarn
- Expo CLI: `npm install -g eas-cli`
- iOS Simulator (Mac) or Android Emulator
- Backend running (see configuration below)
- EAS CLI for building: `npm install -g eas-cli`

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dotvest-mobile
   ```

2. **Install dependencies**
   ```bash
   yarn install
   # or
   npm install
   ```

3. **Configure environment**
   Create a `.env` file with your backend URL:
   ```bash
   EXPO_PUBLIC_API_URL=https://dotvests-backend.onrender.com
   # or for local development:
   EXPO_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Start the development server**
   ```bash
   yarn start
   # or
   npm start
   ```

5. **Run on your device**
   - **iOS Simulator**: Press `i`
   - **Android Emulator**: Press `a`
   - **Physical Device**: Scan QR code with Expo Go app

### Building for Production

**APK Build (for testing on physical Android devices):**
```bash
eas build --platform android --profile preview
```

**AAB Build (for Google Play Store):**
```bash
eas build --platform android --profile production
```

**iOS Build (for TestFlight/App Store):**
```bash
eas build --platform ios
```

First-time build setup:
```bash
eas login  # or eas login --web
eas build --platform android --profile preview --clear-cache
```

## 🖥 Local Development

### Backend Setup
Your backend should be running on `http://localhost:3000`:

```bash
# In your backend directory
npm run dev
# or
yarn dev
# or
python manage.py runserver 3000
```

### Platform-Specific URLs

- **iOS Simulator**: `http://localhost:3000` (works automatically)
- **Android Emulator**: `http://10.0.2.2:3000` (Android's localhost alias)
- **Physical Device**: `http://YOUR_IP:3000` (find IP with `ifconfig`)

See [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md) for detailed troubleshooting and debugging tips.

## 📁 Project Structure

```
dotvest-mobile/
├── app/
│   ├── _layout.tsx              # Root layout with auth navigation
│   ├── profile.tsx              # User profile screen with modals
│   ├── onboarding/              # First-time user onboarding screens
│   ├── auth/                    # Login/signup screens
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab layout (home, markets, trade, assets, earn, profile)
│   │   ├── index.tsx            # Home/dashboard screen
│   │   ├── markets.tsx          # Stock market discovery (real trending stocks)
│   │   ├── trade.tsx            # Stock trading/order placement (real API integration)
│   │   ├── assets.tsx           # Portfolio & wallet overview (real portfolio + deposit/withdraw)
│   │   └── earn.tsx             # Investment performance (real portfolio performance metrics)
│   ├── api/
│   │   ├── client.ts            # Axios instance with request/response interceptors
│   │   ├── services/
│   │   │   ├── authService.ts   # Login, signup, user auth
│   │   │   ├── stockService.ts  # Stocks list, details, trending, watchlist
│   │   │   ├── orderService.ts  # Place orders, get order history
│   │   │   ├── walletService.ts # Deposit, withdraw, transactions
│   │   │   ├── portfolioService.ts # Holdings, performance, summary
│   │   │   └── userService.ts   # User profile, KYC, password change
│   │   ├── transformers/        # API response formatters
│   │   └── queryClient.ts       # React Query configuration
│   ├── store/
│   │   └── authStore.ts         # Zustand auth state (token, user, session)
│   ├── hooks/
│   │   ├── useAuth.ts           # Login/signup mutations
│   │   ├── useAuthNavigation.ts # Smart auth routing logic
│   │   ├── useStocks.ts         # Stock queries + mutations (add/remove watchlist)
│   │   ├── useStock.ts          # Single stock details query
│   │   ├── usePortfolio.ts      # Portfolio query, holdings
│   │   ├── usePortfolioPerformance.ts # Performance metrics query
│   │   ├── useWallet.ts         # Wallet balance, transactions
│   │   ├── useUser.ts           # User profile query (NEW)
│   │   ├── useOrders.ts         # Place order mutation, order history query
│   │   └── index.ts             # Hook exports
│   ├── context/
│   │   └── balance-context.ts   # Wallet balance context
│   └── types/                   # TypeScript interfaces
├── assets/                      # Images, icons, fonts
├── android/                     # Native Android configuration
├── .env                         # Environment config (API_URL, etc)
├── .env.example                 # Template for .env
├── app.json                     # App config (name: crypto.dotvests.app, slug: cryptodotvestsapp)
├── eas.json                     # EAS build config with environment variables
├── metro.config.js              # Metro bundler config
├── tamagui.config.ts            # Tamagui design system config
├── README.md                    # This file - complete app documentation
├── IMPLEMENTATION.md            # (NEW) Detailed implementation guide
└── FRONTEND_INTEGRATION_GUIDE.md # API integration specification
```

## 🔑 Key Concepts

### Authentication Store (`authStore.ts`)
Zustand store managing:
- `token` - JWT auth token (persisted to AsyncStorage)
- `user` - Current user object (persisted to AsyncStorage)
- `isLoading` - Auth operation status
- `error` - Auth error messages

### API Services
Organized by feature:
- `authService.ts` - Login, signup, user profile
- `stockService.ts` - Stock data and watchlist
- `orderService.ts` - Buy/sell orders
- `walletService.ts` - Deposits, withdrawals, transactions
- `portfolioService.ts` - Holdings and performance

### Response Transformers
Convert API responses to UI-ready format:
- `stockTransformers.ts` - Format prices, add trends, map logos
- `portfolioTransformers.ts` - Calculate metrics, format percentages
- `walletTransformers.ts` - Add icons and colors to transactions

### UI-Ready Hooks
Hooks that combine API calls with transformers:
- `useStocksUI()` - Returns formatted stock list
- `usePortfolioUI()` - Returns portfolio with calculated metrics
- `useWalletUI()` - Returns wallet with formatted transactions

Example usage in components:
```tsx
import { useStocksUI } from '@/hooks';

export function StocksList() {
  const { data: stocks, isLoading } = useStocksUI();
  
  return (
    <YStack>
      {stocks?.map(stock => (
        <StockRow key={stock.id} stock={stock} />
      ))}
    </YStack>
  );
}
```

## 🧪 Testing

### Test Authentication Flow
1. Start the app: `expo start`
2. Complete onboarding (appears only on first signup)
3. Create a test account via signup screen
4. Login with created credentials
5. Verify onboarding doesn't show on app restart

### Test API Integration
Check console for API logs with emoji indicators:
- 🔗 API Base URL
- 🔐 Auth token added
- ✅ Successful response
- ❌ Error response

See [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md) for curl examples to test endpoints directly.

## 📚 Documentation

- **[LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md)** - Platform setup, debugging tips, common issues
- **[AUTH_FLOW.md](AUTH_FLOW.md)** - Detailed authentication flow and navigation logic
- **[DATA_INTEGRATION.md](DATA_INTEGRATION.md)** - How to use API hooks and transformers in screens
- **[QUICK_START.md](QUICK_START.md)** - Copy-paste code examples for all features

## 🔌 Real API Integration Implementation

### Screen-by-Screen Implementation

#### **Markets Screen** (`app/(tabs)/markets.tsx`)
- **Data Source**: `useStocks()` for all stocks + `useTrendingStocks()` for featured stocks
- **Features**: 
  - Real stock list from `/api/stocks` with live prices
  - Trending stocks from `/api/stocks/trending/list`
  - Watchlist management (add/remove via mutations)
  - Dynamic market stats calculated from stock data
- **Mutations**: `useAddToWatchlist()`, `useRemoveFromWatchlist()`

#### **Trade Screen** (`app/(tabs)/trade.tsx`)
- **Data Source**: `useStocks()` for stock selection + `useStock(ticker)` for selected stock details
- **Features**:
  - Real stock selection from available stocks list
  - Market and limit order support
  - Real-time stock pricing and trend data
  - Loading states during data fetch
- **Mutation**: `usePlaceOrder()` sends to `/api/orders/place` with correct payload

#### **Assets Screen** (`app/(tabs)/assets.tsx`)
- **Data Source**: `usePortfolio()` for holdings + `useWallet()` for wallet balance
- **Features**:
  - Real portfolio summary with total value, invested, profit/loss
  - Actual holdings count and asset allocation
  - Wallet balance displayed
  - Deposit/withdraw modals with payment method selection
- **Mutations**: `useDeposit()`, `useWithdraw()` with proper payload structures

#### **Earn Screen** (`app/(tabs)/earn.tsx`)
- **Data Source**: `usePortfolioPerformance()` for metrics + `usePortfolio()` for holdings
- **Features**:
  - Real portfolio value and performance calculations
  - Actual P&L metrics (daily, total, percentage)
  - Real holdings list with actual positions
  - Dynamic badges based on real performance
- **Calculations**: Portfolio stats computed from live API data

#### **Profile Screen** (`app/profile.tsx`)
- **Data Source**: `useUser()` for profile data + `usePortfolioPerformance()` for stats
- **Features**:
  - Real user name and email display
  - Dynamic KYC status badge (verified/pending)
  - Real portfolio statistics
  - Edit profile, KYC submission, password change modals
  - Dynamic achievements based on actual holdings and performance
- **Mutations**: `useEditProfile()`, `useSubmitKYC()`, `useChangePassword()`

### All Mock Data Removed ✅
- **Removed**: `mockStocks`, `mockPortfolio`, `mockTransactions` from codebase
- **Replaced**: All hardcoded test data with real API calls
- **Result**: 100% real data flowing through the app

## 🔐 API Endpoints

The backend provides these endpoints (fully integrated and working):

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

## 🐛 Debugging

### View API Calls
Enabled by default in `app/api/client.ts`:
```typescript
console.log('🔗 API Base URL:', API_BASE_URL);
console.log('🔐 Auth token added to request');
console.log('✅ API Response:', status, url);
console.error('❌ API Error:', { status, url, message, data });
```

### Check Auth State
```typescript
import { useAuthStore } from '@/store';

const { token, user } = useAuthStore();
console.log('Token:', token);
console.log('User:', user);
```

### Monitor Storage
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const token = await AsyncStorage.getItem('auth_token');
const onboarded = await AsyncStorage.getItem('onboarding_completed');
console.log('Token:', token);
console.log('Onboarded:', onboarded);
```

## 🎯 State Management Deep Dive

### Authentication State (Zustand)
```typescript
// Located in: app/store/authStore.ts
- token: JWT token (persisted to AsyncStorage)
- user: Current user object
- isLoading: Loading state for auth operations
- error: Error messages
- Methods: login(), signup(), logout(), setToken()
```

### Server State (React Query)
- **Markets**: Stock list with 5-minute cache
- **Portfolio**: Holdings with 5-minute cache, refetches after orders
- **Wallet**: Balance with 5-minute cache, refetches after deposits/withdrawals
- **User Profile**: User data with 5-minute cache
- **Performance**: Portfolio metrics with 10-minute cache

### Error Handling
- **401 Unauthorized**: Automatically logs out user and redirects to login
- **Network Errors**: Shown to user with retry options
- **Validation Errors**: Displayed in form fields
- **Console Logging**: All API calls logged with emoji indicators
  - 🔗 API Base URL
  - 🔐 Auth token injection
  - ✅ Successful responses
  - ❌ Failed requests

### Navigation Flow
- Smart auth checks prevent infinite redirects
- Screens skip auto-navigation when already in app routes
- Modal screens don't trigger tab redirects
- Onboarding only shows once per user

## 🔄 Development Workflow

### Starting Development
```bash
# Terminal 1: Start backend
npm run dev  # in backend directory

# Terminal 2: Start Expo with clear cache
yarn start
# or with clearing cache: yarn start --clear
# Press i for iOS or a for Android
```

### Making Changes
1. Edit components/logic in `app/` directory
2. Changes hot-reload automatically (unless modifying app.json, eas.json, or native modules)
3. Check console for API logs (emoji indicators show request/response status)
4. Test across both iOS and Android if touching UI
5. Use browser DevTools for web testing: `yarn web`

### Testing API Integration
```bash
# Check if API is reachable
curl https://dotvests-backend.onrender.com/api/auth/me

# Test login
curl -X POST https://dotvests-backend.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Committing Changes
```bash
git add .
git commit -m "Clear description of changes"
git push origin your-branch-name
```

## 📦 Dependencies

### Core
- `react-native` - Native mobile framework
- `expo` - Managed React Native platform
- `tamagui` - UI component library
- `expo-router` - File-based routing

### State & Data
- `zustand` - State management
- `@tanstack/react-query` - Server state management
- `axios` - HTTP client

### Storage & UI
- `@react-native-async-storage/async-storage` - Persistent storage
- `expo-linear-gradient` - Gradient effects
- `@tamagui/lucide-icons` - Icon library

## ✨ Recent Improvements (Production Hardening)

### 🔐 Security & Session Management
- ✅ **Silent Token Refresh**: Implemented an automated session renewal system using `expo-secure-store`. The app now silently refreshes expired JWTs without interrupting the user experience.
- ✅ **Secure Storage Migration**: Moved sensitive credentials (refresh tokens) from AsyncStorage to native SecureStore for hardware-level encryption.

### 📈 Advanced Trading Features
- ✅ **10-Second Price Lock**: Integrated a countdown-based trading lock. Buy/Sell buttons automatically expire if the market price is older than 10 seconds to protect users from volatility.
- ✅ **Slippage Tolerance**: Added user-configurable slippage settings (0.1% to 3.0%) with BPS (Basis Points) conversion for backend validation.
- ✅ **Waitlist Gatekeeper**: Implemented an onboarding referral system to manage early access and waitlist signups.

### 📱 Responsive & Adaptive UI
- ✅ **Adaptive Column Hiding**: High-density data tables (Markets/Trade) now dynamically hide secondary columns (Market Cap, 24h Change) on small mobile screens to maintain readability.
- ✅ **Polymesh Branding**: Successfully transitioned the entire design system to the premium Polymesh-inspired Gold (`#D4AF37`) and Black theme.
- ✅ **Paystack WebView**: Native integration of Paystack for secure, real-world deposits directly within the mobile app.

### 🛠 Technical Stability
- ✅ **npm Migration**: Switched the project to `npm` for improved compatibility with Windows development environments and Node v24+.
- ✅ **Directory Restructuring**: Centralized constants and configuration under `app/constants/` for cleaner module resolution.

## 📞 Support & Questions

For detailed information on specific areas:
- **Local setup issues**: See [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md)
- **Auth flow questions**: See [AUTH_FLOW.md](AUTH_FLOW.md)
- **API integration**: See [FRONTEND_INTEGRATION_GUIDE.md](FRONTEND_INTEGRATION_GUIDE.md)
- **Code examples**: See [QUICK_START.md](QUICK_START.md)

## 📄 License

[Your License Here]

## 👥 Contributors

- **Adeleke Sherifdeen Adeboye** - Lead Developer
- **Claude Code** - Full API Integration & Production Hardening

---

**Last Updated**: May 2, 2026  
**App Version**: 1.0.0 (Stable)  
**Status**: Ready for Production / Beta Testing  
**API Integration**: 100% Complete ✅

**Happy coding! 🚀**

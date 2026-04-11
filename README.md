# DotVests Mobile App 📱💰

A sleek, modern mobile trading application for buying and selling stocks with a crypto-inspired dark theme and gold accents. Built with React Native/Expo for iOS and Android.

## 🎯 What This App Does

DotVests is a full-featured stock trading mobile app that allows users to:

- **User Authentication**: Secure signup/login with onboarding flow for first-time users
- **Stock Market Access**: Browse stocks, view real-time prices, and detailed stock information
- **Watchlist Management**: Create custom watchlists to track favorite stocks
- **Trading**: Place buy/sell orders with real-time order management
- **Portfolio Tracking**: Monitor your holdings, see performance metrics, and track gains/losses
- **Wallet Management**: Deposit/withdraw funds, view transaction history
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
- Automatic token persistence and restoration
- Auto-logout on unauthorized (401) responses

### API Integration
- Fully typed API services for all endpoints
- Request/response interceptors for auth token injection
- Automatic error handling and logging with emoji indicators
- Response transformers to normalize API data to UI expectations

### Data Management
- React Query caching with 5-minute stale time
- UI-ready hooks that transform API data with formatting
- Real-time stock data with trend indicators and formatted prices
- Portfolio calculations and performance metrics

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm/yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Emulator
- Backend running on port 3000 (see Local Development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dotvest-mobile
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Configure environment**
   ```bash
   # .env is already set up for local development
   EXPO_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Start the development server**
   ```bash
   expo start
   ```

5. **Run on your device**
   - **iOS Simulator**: Press `i`
   - **Android Emulator**: Press `a`
   - **Physical Device**: Scan QR code with Expo Go app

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
│   ├── onboarding/              # First-time user onboarding screens
│   ├── auth/                    # Login/signup screens
│   ├── (tabs)/                  # Main app tabs (home, markets, trade, portfolio, profile)
│   ├── api/
│   │   ├── client.ts            # Axios instance with interceptors
│   │   ├── services/            # API endpoint functions
│   │   ├── transformers/        # API response transformers
│   │   └── queryClient.ts       # React Query configuration
│   ├── store/
│   │   └── authStore.ts         # Zustand auth state (token, user)
│   ├── hooks/
│   │   ├── useAuth.ts           # Login/signup hooks
│   │   ├── useAuthNavigation.ts # Auth state checking
│   │   ├── useStocks.ts         # Stock data hooks
│   │   ├── usePortfolio.ts      # Portfolio data hooks
│   │   ├── useWallet.ts         # Wallet data hooks
│   │   ├── useOrders.ts         # Order data hooks
│   │   └── *UI.ts              # UI-ready hooks with transformers
│   └── types/                   # TypeScript interfaces
├── assets/                      # Images, icons, fonts
├── .env                         # Environment config (local development)
├── .env.example                 # Template for .env
├── LOCAL_DEVELOPMENT.md         # Local dev setup guide
├── AUTH_FLOW.md                 # Authentication flow documentation
├── DATA_INTEGRATION.md          # API integration guide
└── QUICK_START.md               # Code examples for all features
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

## 🔐 API Endpoints

The backend provides these endpoints (all require proper setup):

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

## 🔄 Workflow

### Starting Development
```bash
# Terminal 1: Start backend
npm run dev  # in backend directory

# Terminal 2: Start Expo
expo start
# Press i for iOS or a for Android
```

### Making Changes
1. Edit components/logic in `app/` directory
2. Changes hot-reload automatically
3. Check console for API logs and errors
4. Test across both iOS and Android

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

## 🚧 In Development

- Biometric authentication (fingerprint/face recognition)
- Push notifications for order updates
- Advanced portfolio analytics
- Real-time stock price updates via WebSocket

## 📞 Support & Questions

For detailed information on specific areas:
- **Local setup issues**: See [LOCAL_DEVELOPMENT.md](LOCAL_DEVELOPMENT.md)
- **Auth flow questions**: See [AUTH_FLOW.md](AUTH_FLOW.md)
- **API integration**: See [DATA_INTEGRATION.md](DATA_INTEGRATION.md)
- **Code examples**: See [QUICK_START.md](QUICK_START.md)

## 📄 License

[Your License Here]

## 👥 Contributors

- **Adeleke Sherifdeen Adeboye** - Lead Developer

---

**Happy coding! 🚀**

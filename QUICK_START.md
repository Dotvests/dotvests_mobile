# DotVests Mobile - Quick Start Guide

Complete integration with the real DotVests API. All endpoints configured and ready to use.

## API Base URL
```
https://dotvests-backend.onrender.com
```

## Authentication

### Login
```tsx
import { useLogin } from '@/hooks';

function LoginScreen() {
  const { mutate: login, isPending, error } = useLogin();

  const handleLogin = () => {
    login(
      { email: 'user@example.com', password: 'password' },
      {
        onSuccess: (response) => {
          console.log('Welcome,', response.user.full_name);
          // Navigation happens automatically, auth token saved
        },
        onError: (error) => {
          console.error('Login failed:', error.message);
        },
      }
    );
  };

  return (
    <Button disabled={isPending} onPress={handleLogin}>
      {isPending ? 'Logging in...' : 'Login'}
    </Button>
  );
}
```

### Sign Up
```tsx
import { useSignup } from '@/hooks';

function SignupScreen() {
  const { mutate: signup, isPending } = useSignup();

  const handleSignup = () => {
    signup({
      full_name: 'John Doe',
      email: 'john@example.com',
      phone: '09012345678',
      password: 'securepassword',
    });
  };

  return <Button onPress={handleSignup}>Sign Up</Button>;
}
```

## Browse Stocks

### Get All Stocks
```tsx
import { useStocks } from '@/hooks';

function StocksScreen() {
  const { data: response, isLoading, error } = useStocks();
  const stocks = response?.stocks || [];

  return (
    <FlatList
      data={stocks}
      keyExtractor={(stock) => stock.id.toString()}
      renderItem={({ item }) => (
        <View>
          <Text>{item.name}</Text>
          <Text>{item.ticker}</Text>
          <Text>₦{item.price}</Text>
        </View>
      )}
    />
  );
}
```

### Get Stock Details
```tsx
import { useStock } from '@/hooks';

function StockDetail({ ticker }) {
  const { data: response, isLoading } = useStock(ticker);
  const stock = response?.stock;

  if (isLoading) return <Text>Loading...</Text>;

  return (
    <View>
      <Text>{stock?.name}</Text>
      <Text>Previous: ₦{stock?.previous_price}</Text>
      <Text>Current: ₦{stock?.price}</Text>
    </View>
  );
}
```

## Watchlist

### Get Watchlist
```tsx
import { useWatchlist } from '@/hooks';

function WatchlistScreen() {
  const { data: response } = useWatchlist();
  const watchlist = response?.watchlist || [];

  return (
    <FlatList
      data={watchlist}
      renderItem={({ item }) => <Text>{item.name}</Text>}
    />
  );
}
```

### Add to Watchlist
```tsx
import { useAddToWatchlist } from '@/hooks';

function AddWatchlistButton({ stockId }) {
  const { mutate: addToWatchlist, isPending } = useAddToWatchlist();

  return (
    <Button
      disabled={isPending}
      onPress={() => addToWatchlist(stockId)}
    >
      Add to Watchlist
    </Button>
  );
}
```

## Trading

### Place Order (Buy/Sell)
```tsx
import { usePlaceOrder } from '@/hooks';

function BuyStockScreen({ stockId }) {
  const { mutate: placeOrder, isPending, error } = usePlaceOrder();
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  const handleBuy = () => {
    placeOrder(
      {
        stock_id: stockId,
        type: 'buy',
        quantity: parseInt(quantity),
        price: parseFloat(price),
      },
      {
        onSuccess: (response) => {
          console.log('Order placed:', response.order);
          // Order details in response.order
        },
      }
    );
  };

  return (
    <>
      <Input
        value={quantity}
        onChangeText={setQuantity}
        placeholder="Quantity"
      />
      <Input
        value={price}
        onChangeText={setPrice}
        placeholder="Price"
      />
      <Button disabled={isPending} onPress={handleBuy}>
        {isPending ? 'Placing...' : 'Buy'}
      </Button>
    </>
  );
}
```

### Get Order History
```tsx
import { useMyOrders } from '@/hooks';

function OrdersScreen() {
  const { data: response } = useMyOrders();
  const orders = response?.orders || [];

  return (
    <FlatList
      data={orders}
      renderItem={({ item }) => (
        <View>
          <Text>{item.stock_name}</Text>
          <Text>{item.type.toUpperCase()} {item.quantity} @ ₦{item.price}</Text>
          <Text>Total: ₦{item.total}</Text>
        </View>
      )}
    />
  );
}
```

## Wallet

### Check Balance
```tsx
import { useWallet } from '@/hooks';

function BalanceScreen() {
  const { data: response } = useWallet();
  const wallet = response?.wallet;

  return (
    <Text>
      Balance: ₦{wallet?.balance.toLocaleString()}
    </Text>
  );
}
```

### Deposit Funds
```tsx
import { useDeposit } from '@/hooks';

function DepositScreen() {
  const { mutate: deposit, isPending } = useDeposit();
  const [amount, setAmount] = useState('');

  const handleDeposit = () => {
    deposit(parseFloat(amount), {
      onSuccess: (response) => {
        alert(`Deposit successful! Ref: ${response.reference}`);
        console.log('New balance:', response.new_balance);
      },
    });
  };

  return (
    <>
      <Input
        value={amount}
        onChangeText={setAmount}
        placeholder="Amount (NGN)"
      />
      <Button disabled={isPending} onPress={handleDeposit}>
        Deposit
      </Button>
    </>
  );
}
```

### Withdraw Funds
```tsx
import { useWithdraw } from '@/hooks';

function WithdrawScreen() {
  const { mutate: withdraw, isPending } = useWithdraw();
  const [amount, setAmount] = useState('');

  const handleWithdraw = () => {
    withdraw(parseFloat(amount), {
      onSuccess: (response) => {
        alert(`Withdrawal successful! Ref: ${response.reference}`);
      },
    });
  };

  return (
    <>
      <Input
        value={amount}
        onChangeText={setAmount}
        placeholder="Amount (NGN)"
      />
      <Button disabled={isPending} onPress={handleWithdraw}>
        Withdraw
      </Button>
    </>
  );
}
```

### Transaction History
```tsx
import { useWalletTransactions } from '@/hooks';

function TransactionsScreen() {
  const { data: response } = useWalletTransactions();
  const transactions = response?.transactions || [];

  return (
    <FlatList
      data={transactions}
      renderItem={({ item }) => (
        <View>
          <Text>{item.type.toUpperCase()}</Text>
          <Text>₦{item.amount}</Text>
          <Text>{item.description}</Text>
          <Text>Ref: {item.reference}</Text>
        </View>
      )}
    />
  );
}
```

## Portfolio

### Get Portfolio Summary
```tsx
import { usePortfolio } from '@/hooks';

function PortfolioScreen() {
  const { data: response } = usePortfolio();
  const portfolio = response?.summary;

  return (
    <>
      <Text>Portfolio Value: ₦{portfolio?.total_current_value}</Text>
      <Text>Gain/Loss: ₦{portfolio?.total_profit_loss}</Text>
      <Text>Return: {portfolio?.total_profit_loss_percent}%</Text>
      <Text>Holdings: {portfolio?.number_of_holdings}</Text>

      {response?.holdings?.map((holding) => (
        <View key={holding.ticker}>
          <Text>{holding.stock_name}</Text>
          <Text>{holding.quantity} shares @ ₦{holding.current_price}</Text>
          <Text>Gain/Loss: ₦{holding.profit_loss}</Text>
        </View>
      ))}
    </>
  );
}
```

### Get Performance Summary
```tsx
import { usePortfolioPerformance } from '@/hooks';

function DashboardScreen() {
  const { data: response } = usePortfolioPerformance();
  const perf = response?.performance;

  return (
    <>
      <Text>Cash: ₦{perf?.wallet_balance}</Text>
      <Text>Portfolio: ₦{perf?.portfolio_value}</Text>
      <Text>Total Assets: ₦{perf?.total_assets}</Text>
      <Text>Total Trades: {perf?.total_trades}</Text>
    </>
  );
}
```

## User Profile

### Get Profile
```tsx
import { useQuery } from '@tanstack/react-query';
import { userService } from '@/api/services';

function ProfileScreen() {
  const { data: response } = useQuery({
    queryKey: ['user', 'profile'],
    queryFn: () => userService.getProfile(),
  });

  const user = response?.user;

  return (
    <>
      <Text>{user?.full_name}</Text>
      <Text>{user?.email}</Text>
      <Text>Phone: {user?.phone}</Text>
      <Text>KYC: {user?.kyc_status}</Text>
    </>
  );
}
```

### Update Profile
```tsx
import { userService } from '@/api/services';
import { useMutation, useQueryClient } from '@tanstack/react-query';

function EditProfileScreen() {
  const queryClient = useQueryClient();
  const { mutate: updateProfile, isPending } = useMutation({
    mutationFn: (data) => userService.updateProfile(data),
    onSuccess: () => {
      queryClient.refetchQueries({ queryKey: ['user', 'profile'] });
    },
  });

  return (
    <Button
      onPress={() =>
        updateProfile({
          full_name: 'New Name',
          phone: '08012345678',
        })
      }
    >
      Update Profile
    </Button>
  );
}
```

### Submit KYC
```tsx
import { userService } from '@/api/services';

function KYCScreen() {
  const [bvn, setBvn] = useState('');
  const [nin, setNin] = useState('');

  const handleSubmitKYC = async () => {
    try {
      const response = await userService.submitKYC(bvn, nin);
      alert(response.message); // "KYC submitted successfully..."
    } catch (error) {
      console.error('KYC submission failed:', error);
    }
  };

  return (
    <>
      <Input value={bvn} onChangeText={setBvn} placeholder="BVN" />
      <Input value={nin} onChangeText={setNin} placeholder="NIN" />
      <Button onPress={handleSubmitKYC}>Submit KYC</Button>
    </>
  );
}
```

## Error Handling

All mutations automatically handle errors. For custom handling:

```tsx
const { mutate, error } = useLogin();

mutate(credentials, {
  onError: (error) => {
    // error is an AxiosError
    const message = error.response?.data?.message || 'An error occurred';
    showErrorToast(message);
  },
});
```

## Authentication Token

The token is:
- ✅ Automatically saved to AsyncStorage after login
- ✅ Automatically sent with every API request via interceptor
- ✅ Automatically restored on app launch
- ✅ Automatically cleared on logout

Access it in your store:

```tsx
import { useAuthStore } from '@/store';

const token = useAuthStore((state) => state.token);
const user = useAuthStore((state) => state.user);
const isLoggedIn = !!token;
```

## API Response Format

All responses follow this format:

```typescript
{
  success: boolean,
  message?: string,
  // ... response-specific data
}
```

## Protected Routes

All endpoints except `/api/auth/login` and `/api/auth/register` require:
- **Header**: `Authorization: Bearer {token}`
- This is automatically added by the axios interceptor

## Testing

Use these test credentials from the API docs:
```
Email: test@dotvests.com
Password: yourpassword
```

Or create a new account via signup.

## Troubleshooting

**"Authorization" error on requests**
- Ensure you're logged in: check `useAuthStore` for token
- Token might be expired - implement refresh token logic in interceptor

**"Route not found" error**
- Check endpoint path (e.g., `/api/wallet/deposit` not `/api/deposit`)
- Verify method (POST vs GET, etc.)

**Requests failing with 4xx/5xx**
- Check response: `error.response?.data?.message`
- Log full error for debugging

## Next Steps

1. ✅ Set up authentication screens (login/signup)
2. ✅ Create navigation guards for protected routes
3. ✅ Build dashboard with portfolio overview
4. ✅ Implement stock browsing
5. ✅ Add trading interface
6. ✅ Build wallet management screens

Everything is production-ready! 🚀

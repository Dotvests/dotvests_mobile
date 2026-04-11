# Dotvest Mobile - API Integration Usage Guide

This guide shows you how to use the fully configured API integration with React Query, Zustand, and TypeScript.

## Quick Start Examples

### Authentication

```tsx
import { useLogin, useSignup } from '@/hooks';

function LoginScreen() {
  const { mutate: login, isPending, error } = useLogin();

  const handleLogin = () => {
    login(
      { email: 'user@example.com', password: 'password123' },
      {
        onSuccess: () => {
          // User is authenticated, auth store is updated
          console.log('Login successful');
        },
      }
    );
  };

  return (
    <Button
      disabled={isPending}
      onPress={handleLogin}
    >
      {isPending ? 'Logging in...' : 'Login'}
    </Button>
  );
}
```

### Getting Stocks

```tsx
import { useStocks, useSearchStocks } from '@/hooks';
import { View, Text, FlatList } from 'react-native';

function StocksScreen() {
  const { data: response, isLoading, error } = useStocks();
  const stocks = response?.data?.items || [];

  return (
    <FlatList
      data={stocks}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <View>
          <Text>{item.symbol}</Text>
          <Text>${item.currentPrice}</Text>
          <Text color={item.change > 0 ? 'green' : 'red'}>
            {item.changePercent}%
          </Text>
        </View>
      )}
    />
  );
}
```

### Searching Stocks

```tsx
import { useSearchStocks } from '@/hooks';
import { useState } from 'react';

function SearchStocks() {
  const [query, setQuery] = useState('');
  const { data: response, isLoading } = useSearchStocks(query);
  const results = response?.data?.items || [];

  return (
    <>
      <Input
        value={query}
        onChangeText={setQuery}
        placeholder="Search stocks..."
      />
      {isLoading && <Text>Searching...</Text>}
      {/* Render results */}
    </>
  );
}
```

### Portfolio

```tsx
import { usePortfolio, usePortfolioHoldings, usePortfolioMetrics } from '@/hooks';

function PortfolioScreen() {
  const { data: portfolio } = usePortfolio();
  const { data: holdings } = usePortfolioHoldings();
  const { data: metrics } = usePortfolioMetrics();

  const totalValue = portfolio?.data?.totalValue || 0;
  const gainLoss = portfolio?.data?.totalGainLoss || 0;
  const gainLossPercent = portfolio?.data?.gainLossPercent || 0;

  return (
    <>
      <Text size="$6">${totalValue.toFixed(2)}</Text>
      <Text color={gainLoss > 0 ? 'green' : 'red'}>
        {gainLoss > 0 ? '+' : ''}{gainLoss.toFixed(2)} ({gainLossPercent}%)
      </Text>

      <Text>Holdings ({holdings?.data?.length || 0})</Text>
      {/* Render holdings */}
    </>
  );
}
```

### Buy Stock

```tsx
import { useCreateOrder } from '@/hooks';

function BuyStockDialog() {
  const [quantity, setQuantity] = useState('');
  const { mutate: createOrder, isPending } = useCreateOrder();

  const handleBuy = () => {
    createOrder(
      {
        stockId: 'AAPL',
        quantity: parseInt(quantity),
        type: 'BUY',
      },
      {
        onSuccess: () => {
          console.log('Order placed successfully');
          setQuantity('');
          // Close dialog
        },
        onError: (error) => {
          console.error('Order failed:', error.message);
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
        keyboardType="number-pad"
      />
      <Button disabled={isPending} onPress={handleBuy}>
        {isPending ? 'Placing order...' : 'Buy'}
      </Button>
    </>
  );
}
```

### Wallet

```tsx
import { useWallet, useWalletBalance, useInitiateDeposit } from '@/hooks';

function WalletScreen() {
  const { data: wallet } = useWallet();
  const { data: balanceResponse } = useWalletBalance();
  const { mutate: deposit, isPending } = useInitiateDeposit();

  const balance = balanceResponse?.data?.balance || 0;

  const handleDeposit = () => {
    deposit(
      {
        amount: 1000,
        paymentMethod: 'card',
      },
      {
        onSuccess: (response) => {
          if (response.data?.paymentUrl) {
            // Open payment URL
            Linking.openURL(response.data.paymentUrl);
          }
        },
      }
    );
  };

  return (
    <>
      <Text>Balance: ${balance.toFixed(2)}</Text>
      <Button disabled={isPending} onPress={handleDeposit}>
        Deposit
      </Button>
    </>
  );
}
```

### User Profile

```tsx
import { useQuery } from '@tanstack/react-query';
import { userService } from '@/api/services';

function ProfileScreen() {
  const { data: response } = useQuery({
    queryKey: ['user', 'profile'],
    queryFn: () => userService.getProfile(),
  });

  const user = response?.data;

  return (
    <>
      <Text>{user?.firstName} {user?.lastName}</Text>
      <Text>{user?.email}</Text>
    </>
  );
}
```

## API Services Reference

All services are available in `app/api/services/`:

### authService
```typescript
authService.login(credentials)
authService.signup(credentials)
authService.logout()
authService.getCurrentUser()
authService.updateProfile(data)
authService.changePassword(oldPassword, newPassword)
```

### stockService
```typescript
stockService.getStocks(params)
stockService.getStock(id)
stockService.searchStocks(query, params)
stockService.getTrendingStocks(limit)
stockService.getPriceHistory(id, period)
stockService.getWatchlist()
stockService.addToWatchlist(stockId)
stockService.removeFromWatchlist(stockId)
```

### orderService
```typescript
orderService.getOrders(params)
orderService.getOrder(id)
orderService.createOrder(data)
orderService.updateOrder(id, data)
orderService.cancelOrder(id)
orderService.getOrderHistory(params)
orderService.getPendingOrders()
orderService.getCompletedOrders(params)
```

### walletService
```typescript
walletService.getWallet()
walletService.getBalance()
walletService.getTransactions(params)
walletService.getTransaction(id)
walletService.initiateDeposit(data)
walletService.confirmDeposit(transactionId)
walletService.initiateWithdrawal(data)
walletService.getDepositMethods()
walletService.getWithdrawalMethods()
```

### portfolioService
```typescript
portfolioService.getPortfolio()
portfolioService.getPortfolioOverview()
portfolioService.getPortfolioMetrics()
portfolioService.getHoldings()
portfolioService.getHolding(holdingId)
portfolioService.getPerformance(period)
portfolioService.getAllocation()
portfolioService.getDiversification()
portfolioService.getAlerts()
```

### paymentService
```typescript
paymentService.getPaymentMethods()
paymentService.addPaymentMethod(data)
paymentService.setDefaultPaymentMethod(methodId)
paymentService.removePaymentMethod(methodId)
paymentService.initiatePayment(data)
paymentService.verifyPayment(paymentId)
paymentService.getPaymentHistory()
```

### userService
```typescript
userService.getProfile()
userService.updateProfile(data)
userService.uploadProfileImage(formData)
userService.getUserStats()
userService.getPreferences()
userService.updatePreferences(data)
userService.getKYCStatus()
```

## Using useQuery Directly

For more control, use React Query directly:

```tsx
import { useQuery } from '@tanstack/react-query';
import { stockService } from '@/api/services';

function MyComponent() {
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['stocks', 'AAPL'],
    queryFn: () => stockService.getStock('AAPL'),
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 2,
  });

  return (
    <>
      {isLoading && <Text>Loading...</Text>}
      {error && <Text>Error: {error.message}</Text>}
      {data && <Text>{data.data?.name}</Text>}
      <Button onPress={() => refetch()}>Refresh</Button>
    </>
  );
}
```

## State Management with Zustand

### Auth Store

```tsx
import { useAuthStore } from '@/store';

function MyComponent() {
  const { user, token, isLoading, error } = useAuthStore();

  return (
    <>
      {user && <Text>Welcome, {user.firstName}</Text>}
      {error && <Text>Error: {error}</Text>}
    </>
  );
}
```

## Error Handling

Errors are automatically caught by mutations:

```tsx
const { mutate, error } = useCreateOrder();

mutate(
  { stockId: 'AAPL', quantity: 10, type: 'BUY' },
  {
    onError: (error) => {
      // error is an AxiosError
      const message = error.response?.data?.message || 'Unknown error';
      showErrorToast(message);
    },
  }
);
```

## Invalidating Queries

When data changes, invalidate related queries:

```tsx
import { useQueryClient } from '@tanstack/react-query';
import { useCreateOrder } from '@/hooks';

function BuyButton() {
  const queryClient = useQueryClient();
  const { mutate } = useCreateOrder();

  const handleBuy = () => {
    mutate(orderData, {
      onSuccess: () => {
        // Automatically handled in useCreateOrder hook
        // But you can also manually invalidate:
        queryClient.invalidateQueries({ queryKey: ['stocks'] });
      },
    });
  };

  return <Button onPress={handleBuy}>Buy</Button>;
}
```

## Query Refetching

Some hooks automatically refetch on intervals:
- `useWallet` - every 30 seconds
- `useWalletBalance` - every 30 seconds
- `usePortfolio` - every 60 seconds
- `usePortfolioOverview` - every 60 seconds
- `usePortfolioMetrics` - every 60 seconds
- `usePendingOrders` - every 10 seconds

Disable auto-refetch:

```tsx
usePortfolio({ refetchInterval: false })
```

## TypeScript Support

All hooks and services are fully typed:

```tsx
// The response type is inferred
const { data } = useStocks();
// data is: ApiResponse<PaginatedList<Stock>> | undefined

const { data: wallet } = useWallet();
// data is: ApiResponse<Wallet> | undefined

// Service functions have return types
const result = await stockService.getStock('AAPL');
// result is: ApiResponse<StockDetails>
```

## Best Practices

1. **Use hooks over services** - Hooks provide caching and automatic state management
2. **Handle loading states** - Always show loaders while fetching
3. **Handle errors gracefully** - Show user-friendly error messages
4. **Invalidate on mutations** - Keep data fresh after changes
5. **Use query keys wisely** - Structure for easy invalidation
6. **Leverage TypeScript** - Full type safety throughout

## Troubleshooting

**Data not refetching?**
- Check if data is stale using React Query DevTools
- Manually call refetch() function
- Check network tab for API responses

**Auth token not being sent?**
- Verify token is set in auth store
- Check interceptor in api/client.ts
- Verify API expects "Authorization: Bearer {token}"

**Queries failing with 401?**
- Token may be expired
- Implement token refresh in interceptor
- Clear auth store and redirect to login

**Type errors?**
- Ensure response types match your API
- Check ApiResponse generic type
- Verify model types in app/types/models.ts

## Next Steps

1. Configure `.env` with your actual API URL ✓
2. Test login/signup flows
3. Create additional store slices if needed
4. Add error toast notifications
5. Implement token refresh logic
6. Set up navigation guards for protected routes

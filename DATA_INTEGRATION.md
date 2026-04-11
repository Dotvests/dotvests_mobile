# Data Integration Guide - API to UI

This guide shows how to connect real API data to your beautiful UI screens.

## Architecture Overview

```
API Response → Transformers → UI Models → Components
```

Your API returns data in one format, transformers convert it to exactly what your UI needs, and components display it.

## Response Transformers

All transformers are in `app/api/transformers/`:
- `stockTransformers.ts` - Stock data formatting
- `portfolioTransformers.ts` - Portfolio & holdings formatting
- `walletTransformers.ts` - Wallet & transactions formatting
- `orderTransformers.ts` - Orders formatting
- `userTransformers.ts` - User profile formatting

### What Transformers Do

They normalize API responses to UI models:

```typescript
// API returns this
{
  id: 1,
  name: "DotVest",
  ticker: "DTV",
  price: 341.25,
  sector: "Financial Technology"
}

// Transform to this (what your UI expects)
{
  id: 1,
  symbol: "DTV",
  name: "DotVest",
  price: 341.25,
  trend: "up",
  change: "+5.23%",
  changeValue: "+17.50",
  marketCap: "₦341.2B",
  volume: "2.4M",
  logo: require('../../../assets/images/dotvestlogo.jpg'),
  sector: "Financial Technology"
}
```

## Using UI Hooks

Instead of raw API hooks, use these **UI-ready hooks** that automatically transform data:

### Stocks

```tsx
import { useStocksUI, useStockUI, useWatchlistUI } from '@/hooks';

function StocksScreen() {
  // Get all stocks with transformation
  const { data: stocks, isLoading, error } = useStocksUI();

  return (
    <FlatList
      data={stocks}
      renderItem={({ item }) => (
        <View>
          <Image source={item.logo} />
          <Text>{item.symbol}</Text>
          <Text>{item.name}</Text>
          <Text color={item.trend === 'up' ? 'green' : 'red'}>
            {item.change}
          </Text>
        </View>
      )}
    />
  );
}

// Get single stock
function StockDetail({ ticker }) {
  const { data: stock } = useStockUI(ticker);
  return <Text>{stock?.name} - {stock?.change}</Text>;
}

// Get watchlist
function WatchlistScreen() {
  const { data: watchlistStocks } = useWatchlistUI();
  return (
    <FlatList data={watchlistStocks} renderItem={...} />
  );
}
```

### Portfolio

```tsx
import { usePortfolioUI, usePortfolioPerformanceUI } from '@/hooks';

function PortfolioScreen() {
  // Get portfolio with holdings - all formatted
  const { data: portfolio, isLoading } = usePortfolioUI();

  if (isLoading) return <Text>Loading...</Text>;

  return (
    <>
      <Text>Total Value: ₦{portfolio?.totalValue}</Text>
      <Text>Gain/Loss: ₦{portfolio?.totalGainLoss}</Text>
      <Text>Return: {portfolio?.gainLossPercent}%</Text>
      
      {portfolio?.holdings.map((holding) => (
        <View key={holding.ticker}>
          <Text>{holding.stockName}</Text>
          <Text>{holding.quantity} shares @ ₦{holding.currentPrice}</Text>
          <Text color={holding.trend === 'up' ? 'green' : 'red'}>
            {holding.gainLossPercent}%
          </Text>
        </View>
      ))}
    </>
  );
}

// Get performance summary
function DashboardScreen() {
  const { data: performance } = usePortfolioPerformanceUI();

  return (
    <>
      <Text>Cash: ₦{performance?.walletBalance}</Text>
      <Text>Portfolio: ₦{performance?.portfolioValue}</Text>
      <Text>Total Assets: ₦{performance?.totalAssets}</Text>
    </>
  );
}
```

### Wallet

```tsx
import { useWalletUI, useTransactionsUI } from '@/hooks';

function WalletScreen() {
  const { data: wallet } = useWalletUI();
  const { data: transactions } = useTransactionsUI();

  return (
    <>
      <Text>Balance: ₦{wallet?.balance}</Text>
      
      {transactions?.map((tx) => (
        <View key={tx.reference}>
          <Text>{tx.icon} {tx.type.toUpperCase()}</Text>
          <Text>₦{tx.amount}</Text>
          <Text>{tx.description}</Text>
          <Text>{tx.reference}</Text>
        </View>
      ))}
    </>
  );
}
```

### Orders

```tsx
import { useMyOrdersUI } from '@/hooks';

function OrdersScreen() {
  const { data: orders } = useMyOrdersUI();

  return (
    <FlatList
      data={orders}
      renderItem={({ item }) => (
        <View>
          <Text>{item.type === 'buy' ? '📈 Buy' : '📉 Sell'}</Text>
          <Text>{item.stockName} ({item.ticker})</Text>
          <Text>{item.quantity} @ ₦{item.price}</Text>
          <Text>Total: ₦{item.total}</Text>
        </View>
      )}
    />
  );
}
```

## Update Your Screens

### Home Screen (index.tsx)

```tsx
import { usePortfolioUI, useStocksUI } from '@/hooks';
import { useWallet } from '@/hooks';

export default function Home() {
  // Replace mock data with real API
  const { data: portfolio } = usePortfolioUI();
  const { data: stocks } = useStocksUI();
  const { data: wallet } = useWalletUI();

  const currentBalance = wallet?.balance || 0;
  const portfolioValue = portfolio?.totalValue || 0;
  const totalValue = currentBalance + portfolioValue;

  // Rest of your UI stays the same
  // Just replace hardcoded values with data
  
  return (
    <YStack flex={1}>
      <Text>{formattedBalance}</Text>
      {/* Use portfolio.gainLossPercent instead of hardcoded +2.34% */}
      {/* Use stocks instead of mockStocks */}
    </YStack>
  );
}
```

### Markets Screen (markets.tsx)

```tsx
import { useStocksUI } from '@/hooks';

export default function Markets() {
  const { data: stocks, isLoading } = useStocksUI();
  const [searchQuery, setSearchQuery] = useState("");

  // Use real stocks from API
  const filteredStocks = stocks?.filter(
    (stock) =>
      stock.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      stock.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  ) || [];

  return (
    <FlatList
      data={filteredStocks}
      renderItem={({ item }) => (
        <XStack>
          <Image source={item.logo} />
          <Text>{item.symbol}</Text>
          <Text>{item.name}</Text>
          <Text>₦{item.price}</Text>
          <Text color={item.trend === 'up' ? '#00C076' : '#FF6838'}>
            {item.change}
          </Text>
        </XStack>
      )}
    />
  );
}
```

### Trade Screen (trade.tsx)

```tsx
import { useStocksUI, usePlaceOrder } from '@/hooks';
import { formatPrice } from '@/api/transformers';

export default function Trade() {
  const { data: stocks } = useStocksUI();
  const { mutate: placeOrder, isPending } = usePlaceOrder();
  const [selectedStock, setSelectedStock] = useState(stocks?.[0]);

  const handleTransaction = (type: 'buy' | 'sell') => {
    placeOrder(
      {
        stock_id: selectedStock.id,
        type,
        quantity: parseInt(quantity),
        price: selectedStock.price,
      },
      {
        onSuccess: (response) => {
          setTransactionSuccess(`✅ ${response.message}`);
        },
        onError: (error) => {
          setTransactionSuccess(`❌ ${error.response?.data?.message}`);
        },
      }
    );
  };

  return (
    <YStack>
      {/* Use stocks from API instead of mockStocks */}
      <ScrollView horizontal>
        {stocks?.map((stock) => (
          <Button key={stock.id} onPress={() => setSelectedStock(stock)}>
            <Text>{stock.symbol}</Text>
          </Button>
        ))}
      </ScrollView>

      {/* Display selected stock with formatting */}
      <Text>{selectedStock?.name}</Text>
      <Text>{formatPrice(selectedStock?.price)}</Text>
      <Text color={selectedStock?.trend === 'up' ? '#00C076' : '#FF6838'}>
        {selectedStock?.change}
      </Text>

      <Input value={quantity} onChangeText={setQuantity} />
      <Button
        onPress={() => handleTransaction('buy')}
        disabled={isPending}
      >
        {isPending ? 'Processing...' : 'Buy'}
      </Button>
    </YStack>
  );
}
```

## Handling Real API Errors

The transformers automatically handle:
- Missing fields (provides defaults)
- Format mismatches (normalizes values)
- Null/undefined values (prevents crashes)

For error handling:

```tsx
const { data, error, isLoading } = useStocksUI();

if (isLoading) return <Text>Loading stocks...</Text>;
if (error) return <Text>Failed to load: {error.message}</Text>;
if (!data || data.length === 0) return <Text>No stocks available</Text>;

return <FlatList data={data} renderItem={...} />;
```

## Type Safety

All transformers are fully typed:

```tsx
import { StockUI, PortfolioUI, WalletUI, OrderUI } from '@/api/transformers';

// TypeScript knows the exact structure
function renderStock(stock: StockUI) {
  return (
    <Text>{stock.symbol}</Text>  // ✅ TypeScript knows this exists
    <Text>{stock.notExist}</Text> // ❌ TypeScript error
  );
}
```

## Best Practices

1. **Use UI hooks, not raw API hooks** - They handle transformation automatically
2. **Let transformers format display values** - Use `formatPrice()` for consistency
3. **Trust the types** - TypeScript will tell you what data is available
4. **Handle loading/error states** - Always check `isLoading` and `error`
5. **Keep the design clean** - Your sleek UI design doesn't need API clutter

## Extending Transformers

To add new fields or change formatting:

```typescript
// In stockTransformers.ts
export function transformStock(apiStock: ApiStock): StockUI {
  return {
    // ... existing fields
    // Add new field
    marketCapLabel: formatMarketCap(apiStock.market_cap),
    // Or change format
    priceFormatted: `₦${apiStock.price.toFixed(2)}`,
  };
}

// Now available in components
const { data: stocks } = useStocksUI();
stocks?.map(stock => <Text>{stock.marketCapLabel}</Text>)
```

## Summary

✅ API responses → Transformers → UI Models → Your Components  
✅ Full type safety  
✅ Consistent formatting  
✅ Easy to extend  
✅ Error handling built-in  
✅ Your sleek design stays clean  

Everything is ready to drop into your screens! 🚀

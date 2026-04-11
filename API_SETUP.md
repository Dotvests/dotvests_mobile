# API Integration Setup

This project is configured for seamless API integration using:
- **React Query** (@tanstack/react-query) - Server state management
- **Zustand** - Client state management
- **Axios** - HTTP client with interceptors

## Directory Structure

```
app/
├── api/
│   ├── client.ts          # Axios instance with interceptors
│   ├── queryClient.ts     # React Query configuration
│   └── services/          # API service functions
│       ├── example.ts     # Example service (copy this pattern)
│       └── index.ts       # Service exports
├── hooks/
│   ├── useQuery.ts        # React Query hook wrapper
│   ├── useMutation.ts     # React Query mutation wrapper
│   └── index.ts           # Hook exports
├── store/
│   ├── authStore.ts       # Auth state (Zustand)
│   └── index.ts           # Store exports
├── types/
│   └── api.ts             # API response types
├── providers/
│   └── QueryProvider.tsx  # React Query provider wrapper
└── Provider.tsx           # Main provider with QueryProvider + Tamagui
```

## Configuration

### Environment Variables

Create a `.env` file in the root directory:

```
EXPO_PUBLIC_API_URL=https://your-api-endpoint.com
```

The API base URL is configurable via `EXPO_PUBLIC_API_URL`. Default is `https://api.example.com`.

## Usage

### Making API Requests

#### Using the useQuery Hook

```tsx
import { useQuery } from '@/hooks';

function MyComponent() {
  const { data, isLoading, error } = useQuery(
    ['stocks'], // query key
    '/stocks'   // endpoint
  );

  if (isLoading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;

  return <Text>{JSON.stringify(data)}</Text>;
}
```

#### Using the useMutation Hook

```tsx
import { useMutation } from '@/hooks';

function BuyStockButton() {
  const { mutate, isPending } = useMutation({
    url: '/stocks/buy',
    method: 'post',
    onSuccess: (data) => {
      console.log('Stock purchased:', data);
    },
    onError: (error) => {
      console.error('Purchase failed:', error);
    },
  });

  return (
    <Button
      disabled={isPending}
      onPress={() => mutate({ stockId: '1', quantity: 10 })}
    >
      {isPending ? 'Buying...' : 'Buy Stock'}
    </Button>
  );
}
```

#### Using Service Functions

```tsx
import { stockService } from '@/api/services';
import { useQuery } from '@tanstack/react-query';

function StockList() {
  const { data, isLoading } = useQuery({
    queryKey: ['stocks'],
    queryFn: () => stockService.getStocks(),
  });

  // Component logic...
}
```

### Creating New API Services

Create a new service file in `app/api/services/` following this pattern:

```tsx
// app/api/services/myService.ts
import apiClient from '../client';
import { ApiResponse } from '../../types/api';

export const myService = {
  // GET request
  getItems: async () => {
    const response = await apiClient.get<ApiResponse<Item[]>>('/items');
    return response.data;
  },

  // POST request
  createItem: async (data: CreateItemInput) => {
    const response = await apiClient.post<ApiResponse<Item>>('/items', data);
    return response.data;
  },

  // PUT request
  updateItem: async (id: string, data: UpdateItemInput) => {
    const response = await apiClient.put<ApiResponse<Item>>(`/items/${id}`, data);
    return response.data;
  },

  // DELETE request
  deleteItem: async (id: string) => {
    await apiClient.delete(`/items/${id}`);
  },
};
```

### Authentication

The auth store manages user authentication state:

```tsx
import { useAuthStore } from '@/store';

function LoginComponent() {
  const { setToken, setUser } = useAuthStore();

  const handleLogin = async () => {
    const response = await apiClient.post('/auth/login', credentials);
    setToken(response.data.token);
    setUser(response.data.user);
  };

  return {/* Component JSX */};
}
```

### Adding Authorization Headers

Update `app/api/client.ts` request interceptor to add auth tokens automatically:

```tsx
// In client.ts request interceptor
this.client.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  // ...
);
```

## React Query Features

### Caching Configuration

- **Stale Time**: 5 minutes - data older than this is considered stale
- **GC Time**: 10 minutes - unused data is removed after this period
- **Retry**: 1 attempt on failure
- **Refetch on Focus**: Disabled by default

Customize per query:

```tsx
useQuery(['stocks'], '/stocks', {
  staleTime: 1000 * 60 * 30, // 30 minutes
  retry: 3,
  refetchOnWindowFocus: true,
});
```

### Invalidating Queries

When data changes, invalidate the related query:

```tsx
import { useQueryClient } from '@tanstack/react-query';

function BuyStockButton() {
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    url: '/stocks/buy',
    onSuccess: () => {
      // Refetch stocks after purchase
      queryClient.invalidateQueries({ queryKey: ['stocks'] });
    },
  });
}
```

## Error Handling

The API client handles errors consistently. Global error handling in request interceptor:

```tsx
// In client.ts
this.client.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Handle unauthorized - refresh token or logout
    }
    return Promise.reject(error);
  }
);
```

## TypeScript Types

Define your API response types in `app/types/api.ts`:

```tsx
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface StockData {
  id: string;
  symbol: string;
  name: string;
  price: number;
}
```

## Best Practices

1. **Use service functions** - Keep API logic organized in service files
2. **Type your responses** - Always specify the response type in your queries/mutations
3. **Handle loading states** - Show loaders to users while fetching
4. **Invalidate on mutations** - Keep data fresh by invalidating related queries
5. **Use query keys wisely** - Structure keys for easy invalidation (e.g., `['stocks', id]`)
6. **Handle errors gracefully** - Show appropriate error messages to users
7. **Use async storage** - Auth tokens and user data are persisted automatically

## Troubleshooting

- **Queries not refetching**: Check if data is stale using React Query DevTools
- **Auth tokens not sent**: Verify token is set in auth store and interceptor is configured
- **CORS errors**: Check your API backend configuration
- **TypeScript errors**: Ensure response types match your API's actual response shape

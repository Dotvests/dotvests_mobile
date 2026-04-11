# Authentication & Navigation Flow

This guide explains how the app navigates between onboarding, auth, and main app screens based on user state.

## Architecture

```
App Startup
    ↓
useAuthNavigation Hook
    ├─ Check AsyncStorage for onboarding_completed flag
    ├─ Hydrate auth token from AsyncStorage
    └─ Check if user is logged in
    
Conditional Navigation:
├─ NO token + NO onboarding flag
│  └─ → Show ONBOARDING screens
│       └─ On signup → mark onboarding complete
│       └─ → Auto-login → App
│
├─ NO token + YES onboarding flag
│  └─ → Show LOGIN screen
│       └─ On login → → App
│
└─ YES token
   └─ → Show APP screens
```

## Navigation Flows

### Flow 1: First Time User (Brand New)
```
App Launch
  ↓
Onboarding (index) → "Get Started"
  ↓
Onboarding Screen 1 → "Next"
  ↓
Onboarding Screen 2 → "Next"
  ↓
Onboarding Screen 3 → "Create Account"
  ↓
Signup Screen → "Complete signup"
  ↓
Auto-Login with token
  ↓
Main App (Tabs)
```

### Flow 2: Returning User (Has Account, Already Onboarded)
```
App Launch
  ↓
Check: onboarding_completed = true ✓
Check: auth token exists = false ✗
  ↓
Login Screen → "Log in"
  ↓
Main App (Tabs)
```

### Flow 3: User Already Logged In
```
App Launch
  ↓
Check: auth token exists = true ✓
  ↓
Main App (Tabs)
  ↓
(No need to see login/onboarding again)
```

## Implementation Details

### useAuthNavigation Hook

Located in `app/hooks/useAuthNavigation.ts`

```typescript
const { isReady, isAuthenticated, onboardingCompleted, completeOnboarding } = useAuthNavigation();
```

**Returns:**
- `isReady` - Auth check complete, safe to navigate
- `isAuthenticated` - User has valid token
- `onboardingCompleted` - User has seen onboarding
- `completeOnboarding()` - Mark onboarding as complete

### Marking Onboarding Complete

When user completes signup:

```typescript
import { useAuthNavigation } from '@/hooks/useAuthNavigation';

export function useSignup() {
  const { completeOnboarding } = useAuthNavigation();

  return useMutation({
    mutationFn: async (credentials) => {
      return authService.signup(credentials);
    },
    onSuccess: async (response) => {
      // Mark onboarding as done
      await completeOnboarding();
      
      // Save token & user
      setToken(response.token);
      setUser(response.user);
    },
  });
}
```

## Storage

Auth state is persisted in AsyncStorage:

```
AsyncStorage:
├─ auth_token        (saved by useAuthStore)
├─ user              (saved by useAuthStore)
└─ onboarding_completed (marked on signup)
```

## Logout Behavior

When user logs out:

```typescript
const { logout } = useAuthStore();

logout(); // Clears token + user
         // onboarding_completed flag stays true
         // Next app launch → Login screen (not onboarding)
```

## Root Layout Navigation

The root layout (`app/_layout.tsx`) handles the conditional rendering:

1. **Loading State** - Shows "Loading..." while checking auth
2. **Authentication Check** - Calls `useAuthNavigation`
3. **Conditional Screens**:
   - If no token + no onboarding → Show `(onboarding)` group
   - If no token + onboarding done → Show `(auth)` group
   - If has token → Show `(tabs)` group

## Screen Organization

```
app/
├─ onboarding/           ← First time users
│  ├─ _layout.tsx
│  ├─ index.tsx         (Welcome screen)
│  ├─ screen1.tsx       (Trade like a pro)
│  ├─ screen2.tsx       (Bank-grade security)
│  └─ screen3.tsx       (Start your journey)
│
├─ auth/                ← Returning users
│  ├─ _layout.tsx
│  ├─ login.tsx
│  └─ signup.tsx
│
└─ (tabs)/              ← Authenticated users
   ├─ _layout.tsx
   └─ ...
```

## Testing Auth Flows

### Test Flow 1: First Time User
```
1. Clear app data / uninstall
2. App launches → See onboarding
3. Complete all 3 screens
4. Sign up → Auto-logged in
5. Close app
6. Reopen → See main app (no onboarding)
```

### Test Flow 2: Returning User
```
1. Clear AsyncStorage auth token only:
   await AsyncStorage.removeItem('auth_token');
2. App launches → See login (not onboarding!)
3. Log in → See main app
```

### Test Flow 3: Already Logged In
```
1. Have valid token in AsyncStorage
2. App launches → See main app immediately
3. No onboarding, no login screen
```

## Customization

### Skip Onboarding Option
Users can skip onboarding on any screen:

```tsx
<Button onPress={() => router.push('/auth/login')}>
  Skip for now
</Button>
```

### Change Onboarding Screens
Edit the screens in `app/onboarding/`:
- `index.tsx` - Welcome screen
- `screen1.tsx` - First feature highlight
- `screen2.tsx` - Second feature highlight
- `screen3.tsx` - Final CTA

### Change Initial Routes
In `app/_layout.tsx`, modify the screen options to change animations or initial routes:

```typescript
<Stack.Screen
  name="onboarding"
  options={{
    animationTypeForReplace: isAuthenticated ? 'fade' : 'slide_from_right',
  }}
/>
```

## Future Enhancements

### Add Biometric Auth
```typescript
import * as LocalAuthentication from 'expo-local-authentication';

// In useAuthNavigation hook
const [biometricAvailable, setBiometricAvailable] = useState(false);

useEffect(() => {
  LocalAuthentication.hasHardwareAsync().then(setBiometricAvailable);
}, []);

// Use fingerprint/face as password
```

### Deep Linking
When app is opened from deep link while logged out:
```typescript
// Currently shows login screen
// Could show onboarding first if needed
```

## Debugging

### Check Auth State
```typescript
import { useAuthStore } from '@/store';

const { token, user } = useAuthStore();
console.log('Token:', token);
console.log('User:', user);
```

### Check Onboarding Status
```typescript
import AsyncStorage from '@react-native-async-storage/async-storage';

const onboardingDone = await AsyncStorage.getItem('onboarding_completed');
console.log('Onboarding completed:', onboardingDone);
```

### Check Navigation
```typescript
import { useSegments } from 'expo-router';

const segments = useSegments();
console.log('Current route:', segments);
// Output examples: ['onboarding'], ['auth'], ['(tabs)']
```

## Summary

✅ First-time users see onboarding  
✅ After signup, auto-logged in with token  
✅ Returning users go straight to login  
✅ Logged-in users skip all auth screens  
✅ Logout → back to login (not onboarding)  
✅ Token persisted in AsyncStorage  
✅ Ready for biometric auth later  

All navigation is automatic based on auth state!

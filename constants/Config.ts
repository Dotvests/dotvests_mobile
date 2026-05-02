import { Platform } from 'react-native';

export const Config = {
  // Brand Metadata
  APP_NAME: 'DotVests',
  TAGLINE: 'Modern stock trading with a crypto heartbeat',
  BLOCKCHAIN_NAME: 'Polymesh',
  
  // Contact & Address
  HQ_ADDRESS: 'No. 23 Efflong Essien Street, Off Aka Road, Uyo',
  SUPPORT_EMAIL: 'support@dotvests.app',
  
  // Trading Defaults
  DEFAULT_SLIPPAGE_BPS: 50, // 0.5%
  PRICE_LOCK_SECONDS: 10,
  
  // API Config
  STALE_TIME_MARKETS: 5 * 60 * 1000, // 5 minutes
  STALE_TIME_TRADE: 0, // Fresh fetch every time for trading
  
  // Maps & Location
  MAP_LOCATION_URL: Platform.select({
    ios: 'maps://0,0?q=No.+23+Efflong+Essien+Street+Uyo',
    android: 'geo:0,0?q=No.+23+Efflong+Essien+Street+Uyo',
    default: 'https://www.google.com/maps/search/?api=1&query=No.+23+Efflong+Essien+Street+Uyo',
  }),
  
  // Social
  SOCIAL: {
    TWITTER: '@dotvests',
    WEBSITE: 'https://dotvests.app',
  }
};

export default Config;

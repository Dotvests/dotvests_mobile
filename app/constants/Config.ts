const Config = {
  APP_NAME: 'DotVests',
  TAGLINE: 'Institutional-Grade Tokenized Assets',
  SUPPORT_EMAIL: 'support@dotvests.io',
  COMPANY_NAME: 'DotVests Inc.',
  HQ_ADDRESS: '123 Fintech Way, San Francisco, CA',
  
  // Trading Defaults
  DEFAULT_SLIPPAGE_BPS: 50, // 0.5%
  PRICE_LOCK_SECONDS: 10,
  MAX_SLIPPAGE_BPS: 300, // 3%
  
  // API URLs
  API_URL: process.env.EXPO_PUBLIC_API_URL || 'https://api.dotvests.io',
  WS_URL: process.env.EXPO_PUBLIC_WS_URL || 'wss://ws.dotvests.io',
  
  // Branding
  PRIMARY_COLOR: '#D4AF37', // Gold
  SECONDARY_COLOR: '#000000', // Black
};

export default Config;

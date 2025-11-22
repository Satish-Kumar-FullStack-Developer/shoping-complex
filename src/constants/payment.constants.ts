/**
 * Payment & Currency Constants
 * 
 * NOTE: These values should be replaced with backend configuration later.
 * Hardcoded conversion rates should be fetched from backend API.
 */

// Currency Configuration
export const CURRENCY = {
  DEFAULT: 'INR',
  SYMBOL: '₹',
  SUPPORTED: ['INR', 'USD', 'EUR'],
} as const;

// Exchange Rates
// TODO: Replace with backend API call to get real-time exchange rates
export const EXCHANGE_RATES = {
  USD_TO_INR: 82.5, // 1 USD = ~82.5 INR
  EUR_TO_INR: 90.0, // 1 EUR = ~90 INR
  // Add more rates as needed
} as const;

// Payment Gateway Configuration
export const PAYMENT_GATEWAY = {
  // TODO: Replace with backend configuration
  RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || '',
  RAZORPAY_SECRET: process.env.RAZORPAY_SECRET || '',
  TIMEOUT: 30000, // 30 seconds
} as const;

// Payment Methods
export const PAYMENT_METHODS = {
  RAZORPAY: 'razorpay',
  COD: 'cod', // Cash on Delivery
  // TODO: Add more payment methods from backend
} as const;

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  PROCESSING: 'processing',
  SHIPPED: 'shipped',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
  REFUNDED: 'refunded',
  // TODO: Get these from backend
} as const;

// Price-related Constants
export const PRICE = {
  MIN_ORDER_VALUE: 100, // TODO: Get from backend
  FREE_SHIPPING_ABOVE: 500, // TODO: Get from backend
  SHIPPING_COST: 50, // TODO: Get from backend
  TAX_PERCENTAGE: 18, // TODO: Get from backend
} as const;

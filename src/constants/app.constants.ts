/**
 * Application Configuration Constants
 * 
 * NOTE: These values should be replaced with backend configuration later.
 * Use environment variables for deployment-specific settings.
 */

// Application Settings
export const APP_CONFIG = {
  NAME: 'Shopping Complex',
  VERSION: '1.0.0',
  // TODO: Get from backend CMS or config service
} as const;

// Routes Configuration
export const ROUTES = {
  HOME: '/',
  PRODUCTS: '/products',
  CART: '/cart',
  CHECKOUT: '/checkout',
  CHECKOUT_SUCCESS: '/checkout/success',
  LOGIN: '/login',
  CATEGORIES: '/categories',
  ABOUT: '/about',
  CONTACT: '/contact',
  PROFILE: '/profile',
  // TODO: Add more routes and get from backend
} as const;

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 12,
  MAX_PAGE_SIZE: 100,
  // TODO: Get from backend
} as const;

// Search Configuration
export const SEARCH = {
  MIN_QUERY_LENGTH: 2,
  DEBOUNCE_DELAY: 300, // milliseconds
  // TODO: Get from backend
} as const;

// Image Configuration
export const IMAGE_CONFIG = {
  PLACEHOLDER: '/images/placeholder.jpg',
  DEFAULT_IMAGE_WIDTH: 500,
  DEFAULT_IMAGE_HEIGHT: 500,
  // TODO: Get image sizes from backend CMS
  SUPPORTED_FORMATS: ['jpg', 'png', 'webp', 'avif'],
} as const;

// Timeout Configuration
export const TIMEOUT = {
  API_CALL: 30000, // 30 seconds
  SESSION: 3600000, // 1 hour
  CACHE: 300000, // 5 minutes
  // TODO: Get from backend
} as const;

// Validation Rules
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  EMAIL_PATTERN: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_PATTERN: /^\d{10}$/,
  // TODO: Get validation rules from backend
} as const;

// Feature Flags
export const FEATURES = {
  ENABLE_WISHLIST: true,
  ENABLE_REVIEWS: true,
  ENABLE_RATINGS: true,
  ENABLE_RECOMMENDATIONS: true,
  // TODO: Get feature flags from backend
} as const;

// Contact Information
export const CONTACT_INFO = {
  EMAIL: 'support@shoppingcomplex.com',
  PHONE: '+1234567890',
  ADDRESS: 'Shopping Complex, Main Street',
  // TODO: Get from backend
} as const;

// Social Media Links
export const SOCIAL_MEDIA = {
  FACEBOOK: 'https://facebook.com/shoppingcomplex',
  TWITTER: 'https://twitter.com/shoppingcomplex',
  INSTAGRAM: 'https://instagram.com/shoppingcomplex',
  LINKEDIN: 'https://linkedin.com/company/shoppingcomplex',
  // TODO: Get from backend CMS
} as const;

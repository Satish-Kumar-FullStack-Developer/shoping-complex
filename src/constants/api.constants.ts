/**
 * API Endpoints Configuration
 * 
 * NOTE: These endpoints are currently using mock data.
 * Replace with actual backend endpoints when available.
 * Backend endpoints should be configured in environment variables.
 */

// API Base URL - will be replaced with backend endpoint
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

// Payment Gateway Endpoints
export const PAYMENT_ENDPOINTS = {
  // TODO: Replace with backend payment endpoint
  CREATE_ORDER: `${API_BASE_URL}/payment/create-order`,
  VERIFY_PAYMENT: `${API_BASE_URL}/payment/verify`,
  VERIFY_CREDENTIALS: `${API_BASE_URL}/payment/verify-credentials`,
} as const;

// Authentication Endpoints
export const AUTH_ENDPOINTS = {
  // TODO: Replace with backend auth endpoints
  SIGN_IN: `${API_BASE_URL}/auth/signin`,
  SIGN_UP: `${API_BASE_URL}/auth/signup`,
  SIGN_OUT: `${API_BASE_URL}/auth/signout`,
  SESSION: `${API_BASE_URL}/auth/session`,
} as const;

// Product Endpoints
export const PRODUCT_ENDPOINTS = {
  // TODO: Replace with backend product endpoints
  GET_ALL: `${API_BASE_URL}/products`,
  GET_BY_ID: (id: string) => `${API_BASE_URL}/products/${id}`,
  GET_BY_CATEGORY: (category: string) => `${API_BASE_URL}/products/category/${category}`,
  SEARCH: `${API_BASE_URL}/products/search`,
} as const;

// Category Endpoints
export const CATEGORY_ENDPOINTS = {
  // TODO: Replace with backend category endpoints
  GET_ALL: `${API_BASE_URL}/categories`,
  GET_BY_ID: (id: string) => `${API_BASE_URL}/categories/${id}`,
} as const;

// Cart Endpoints
export const CART_ENDPOINTS = {
  // TODO: Replace with backend cart endpoints
  GET: `${API_BASE_URL}/cart`,
  ADD_ITEM: `${API_BASE_URL}/cart/add`,
  REMOVE_ITEM: `${API_BASE_URL}/cart/remove`,
  UPDATE_ITEM: `${API_BASE_URL}/cart/update`,
  CLEAR: `${API_BASE_URL}/cart/clear`,
} as const;

// Checkout Endpoints
export const CHECKOUT_ENDPOINTS = {
  // TODO: Replace with backend checkout endpoints
  CREATE_ORDER: `${API_BASE_URL}/checkout/order`,
  GET_ORDER: (orderId: string) => `${API_BASE_URL}/checkout/order/${orderId}`,
} as const;

/**
 * Constants Index
 * 
 * Centralized export of all application constants.
 * Use these constants throughout the application instead of hardcoding values.
 * 
 * NOTE: All constants can be replaced with backend endpoints and configurations.
 * When backend is ready, update the respective constant files with API calls.
 */

export * from './api.constants';
export * from './payment.constants';
export * from './app.constants';

/**
 * MIGRATION GUIDE FOR BACKEND INTEGRATION:
 * 
 * 1. API Endpoints (api.constants.ts):
 *    - Replace static URLs with actual backend endpoints
 *    - Update environment variables for different environments
 *    - Add error handling for failed endpoint calls
 * 
 * 2. Payment Constants (payment.constants.ts):
 *    - Replace hardcoded exchange rates with backend API calls
 *    - Replace payment gateway credentials with backend config
 *    - Fetch order statuses from backend
 *    - Get pricing rules from backend database
 * 
 * 3. Application Config (app.constants.ts):
 *    - Fetch app configuration from backend CMS
 *    - Get routes from backend routing service
 *    - Fetch feature flags from backend
 *    - Get contact info from backend
 *    - Fetch social media links from backend
 * 
 * 4. Implementation Steps:
 *    - Create backend API endpoints for configuration
 *    - Create service layer to fetch constants
 *    - Cache constants with appropriate TTL
 *    - Implement fallback values for offline mode
 *    - Add error handling and logging
 */

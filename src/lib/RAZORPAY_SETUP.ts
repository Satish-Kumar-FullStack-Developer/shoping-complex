/**
 * Razorpay Payment Integration - Setup Guide
 * 
 * To make Razorpay work, follow these steps:
 */

/**
 * STEP 1: Get Your Razorpay API Keys
 * 
 * 1. Go to https://dashboard.razorpay.com
 * 2. Log in or create an account
 * 3. Navigate to Settings → API Keys
 * 4. Copy your Key ID (Publishable Key)
 * 5. Copy your Key Secret (Secret Key)
 */

/**
 * STEP 2: Set Environment Variables
 * 
 * Create a .env.local file in the root directory with:
 * 
 * NEXT_PUBLIC_RAZORPAY_KEY_ID=your_key_id_here
 * RAZORPAY_SECRET=your_key_secret_here
 * 
 * Note: 
 * - NEXT_PUBLIC_* variables are exposed to browser (Key ID is public)
 * - RAZORPAY_SECRET must never be exposed to the browser
 * - Always keep your Secret Key confidential
 */

/**
 * STEP 3: Verify Configuration
 * 
 * Check if variables are loaded:
 * - Open browser console (F12)
 * - Go to checkout page
 * - Look for error messages in console
 */

/**
 * STEP 4: Testing
 * 
 * Test with Razorpay test credentials:
 * 
 * Key ID: rzp_test_1234567890abcd (example)
 * Key Secret: rp_test_abcdef1234567890 (example)
 * 
 * Use test card: 4111111111111111
 * Expiry: Any future date (MM/YY)
 * CVV: Any 3 digits
 */

/**
 * TROUBLESHOOTING
 * 
 * 1. "Razorpay is not configured" Error
 *    → Check if NEXT_PUBLIC_RAZORPAY_KEY_ID is set in .env.local
 *    → Restart development server after adding .env.local
 * 
 * 2. "Failed to create order" Error
 *    → Check browser console for error details
 *    → Verify RAZORPAY_SECRET is set on server
 *    → Check if amount is a valid number
 * 
 * 3. "Payment verification failed" Error
 *    → Check if RAZORPAY_SECRET matches your Razorpay account
 *    → Verify signature verification logic in /api/payment/verify
 * 
 * 4. Razorpay modal doesn't open
 *    → Check if Razorpay script loaded (look in Network tab)
 *    → Verify Key ID is correct
 *    → Check console for JavaScript errors
 * 
 * 5. Payment processed but order not created
 *    → Backend order creation might be failing
 *    → Check server logs in terminal
 *    → Verify database connection
 */

export const RAZORPAY_SETUP = {
  docs: 'https://razorpay.com/docs',
  testMode: 'https://razorpay.com/docs/payments/paymentlinks/links-with-checkout/test-mode/',
  troubleshooting: 'https://razorpay.com/docs/api/errors/',
};

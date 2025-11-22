import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { PAYMENT_GATEWAY, EXCHANGE_RATES, CURRENCY } from '@/constants/payment.constants';

export async function POST(req: Request) {
  try {
    // Validate environment variables
    // TODO: Replace with backend payment service configuration
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    
    if (!keyId || !keySecret) {
      console.error('Razorpay credentials not found', {
        keyId: keyId ? 'present' : 'missing',
        keySecret: keySecret ? 'present' : 'missing',
      });
      return NextResponse.json(
        { error: 'Payment gateway configuration missing' },
        { status: 500 }
      );
    }

    const { amount } = await req.json();

    // Validate amount
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    // TODO: Get exchange rate from backend API instead of hardcoded value
    // Convert amount to INR if needed (assuming input is in USD)
    const amountInINR = Math.round(amount * EXCHANGE_RATES.USD_TO_INR);

    const options = {
      amount: amountInINR * 100, // Convert to paise
      currency: CURRENCY.DEFAULT,
      receipt: `order_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json(order, { status: 200 });
  } catch (error: any) {
    console.error('Error creating order:', error);
    return NextResponse.json(
      { 
        error: error.message || 'Error creating order',
        details: error.error?.description || error.stack,
      },
      { status: 500 }
    );
  }
}
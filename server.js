/**
 * server.js — Razorpay Payment Backend
 * Express server handling order creation, payment verification, and webhooks.
 * NEVER expose RAZORPAY_KEY_SECRET to the frontend.
 */

import express from 'express';
import cors from 'cors';
import crypto from 'crypto';
import Razorpay from 'razorpay';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));

// Raw body needed for webhook signature verification — must come BEFORE express.json()
app.use('/api/payments/webhook', express.raw({ type: 'application/json' }));

// JSON body parser for all other routes
app.use(express.json());

// ── Razorpay Instance ───────────────────────────────────────────────────────
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,       // e.g. rzp_test_XXXXXXXXXX
  key_secret: process.env.RAZORPAY_KEY_SECRET, // NEVER sent to frontend
});

// ── POST /api/payments/create-order ────────────────────────────────────────
/**
 * Creates a Razorpay order on the backend.
 * Frontend calls this first, then opens the Razorpay checkout with the returned order_id.
 *
 * Body: { amount: number (in rupees), currency?: string, receipt?: string, notes?: object }
 * Returns: { orderId, amount, currency, keyId }
 */
app.post('/api/payments/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt, notes = {} } = req.body;

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount. Must be a positive number in rupees.' });
    }

    // Razorpay accepts amounts in paise (1 INR = 100 paise)
    const options = {
      amount: Math.round(amount * 100),
      currency,
      receipt: receipt || `receipt_${Date.now()}`,
      notes, // Attach order metadata (userId, cartId, etc.) for reference
    };

    const order = await razorpay.orders.create(options);

    // Return only what the frontend needs — key_secret stays server-side
    res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.RAZORPAY_KEY_ID, // Public key is safe to send
    });
  } catch (err) {
    console.error('Razorpay create-order error:', err);
    res.status(500).json({ error: 'Failed to create payment order. Please try again.' });
  }
});

// ── POST /api/payments/verify ───────────────────────────────────────────────
/**
 * Verifies Razorpay payment signature using HMAC-SHA256.
 * This is the security-critical step — always verify before fulfilling the order.
 *
 * Body: { razorpay_order_id, razorpay_payment_id, razorpay_signature }
 * Returns: { success: boolean, message: string }
 */
app.post('/api/payments/verify', async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: 'Missing payment verification fields.' });
    }

    // Razorpay signature = HMAC-SHA256(order_id + "|" + payment_id, key_secret)
    const body = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    const isValid = crypto.timingSafeEqual(
      Buffer.from(expectedSignature, 'hex'),
      Buffer.from(razorpay_signature, 'hex')
    );

    if (!isValid) {
      console.warn('Payment signature mismatch for order:', razorpay_order_id);
      return res.status(400).json({ success: false, message: 'Payment verification failed. Invalid signature.' });
    }

    // ✅ Signature verified — safe to fulfil the order in your DB here
    // e.g. await db.orders.update({ status: 'paid', paymentId: razorpay_payment_id }, { where: { razorpayOrderId: razorpay_order_id } });

    console.log(`Payment verified ✓  order=${razorpay_order_id}  payment=${razorpay_payment_id}`);
    res.json({ success: true, message: 'Payment verified successfully.' });
  } catch (err) {
    console.error('Payment verification error:', err);
    res.status(500).json({ success: false, message: 'Server error during verification.' });
  }
});

// ── POST /api/payments/webhook ──────────────────────────────────────────────
/**
 * Razorpay Webhook Handler
 * Configure this URL in: Razorpay Dashboard → Settings → Webhooks
 * Set the same RAZORPAY_WEBHOOK_SECRET in your .env and in the Razorpay dashboard.
 *
 * Handles async payment confirmations (useful for UPI, netbanking delays).
 */
app.post('/api/payments/webhook', (req, res) => {
  try {
    const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET;
    const razorpaySignature = req.headers['x-razorpay-signature'];

    if (!webhookSecret || !razorpaySignature) {
      return res.status(400).json({ error: 'Missing webhook configuration.' });
    }

    // Verify webhook authenticity using raw body
    const expectedSignature = crypto
      .createHmac('sha256', webhookSecret)
      .update(req.body) // req.body is raw Buffer for this route
      .digest('hex');

    const isValid = crypto.timingSafeEqual(
      Buffer.from(expectedSignature, 'hex'),
      Buffer.from(razorpaySignature, 'hex')
    );

    if (!isValid) {
      console.warn('Webhook signature mismatch');
      return res.status(400).json({ error: 'Invalid webhook signature.' });
    }

    // Parse the webhook payload
    const event = JSON.parse(req.body.toString());
    console.log(`Webhook event received: ${event.event}`);

    // Handle specific events
    switch (event.event) {
      case 'payment.captured':
        // Payment was captured (async confirmation)
        const payment = event.payload.payment.entity;
        console.log(`Payment captured: ${payment.id} for order: ${payment.order_id}`);
        // TODO: Update your DB order status to 'paid'
        break;

      case 'payment.failed':
        // Payment failed
        const failedPayment = event.payload.payment.entity;
        console.log(`Payment failed: ${failedPayment.id} reason: ${failedPayment.error_description}`);
        // TODO: Update your DB order status to 'failed', notify user
        break;

      case 'order.paid':
        // The entire order amount has been paid
        const order = event.payload.order.entity;
        console.log(`Order fully paid: ${order.id}`);
        break;

      default:
        console.log(`Unhandled webhook event: ${event.event}`);
    }

    // Always respond 200 quickly — Razorpay retries if it doesn't get 2xx
    res.status(200).json({ status: 'ok' });
  } catch (err) {
    console.error('Webhook processing error:', err);
    res.status(500).json({ error: 'Webhook processing failed.' });
  }
});

// ── Start Server ────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Payment server running on http://localhost:${PORT}`);
  console.log(`   Razorpay Key ID: ${process.env.RAZORPAY_KEY_ID ? '✓ set' : '✗ MISSING'}`);
  console.log(`   Razorpay Secret: ${process.env.RAZORPAY_KEY_SECRET ? '✓ set' : '✗ MISSING'}`);
});

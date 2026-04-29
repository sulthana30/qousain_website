/**
 * src/lib/razorpay.ts
 *
 * Frontend Razorpay integration helper.
 * Calls backend at localhost:3001 to create & verify orders.
 */

const API_URL = 'http://localhost:3001';
const RAZORPAY_KEY_ID = 'rzp_test_SfM8MGL0oY2zS8';

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface InitiatePaymentOptions {
  amountInRupees: number;
  description?: string;
  notes?: Record<string, string>;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  onSuccess: (response: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  }) => void;
  onDismiss?: () => void;
  onError?: (message: string) => void;
}

export async function initiatePayment({
  amountInRupees,
  description = 'Repurpose Craft Order',
  notes = {},
  prefill = {},
  onSuccess,
  onDismiss,
  onError,
}: InitiatePaymentOptions): Promise<void> {
  try {
    // ── Step 1: Create order on backend ───────────────────────────────────
    const res = await fetch(`${API_URL}/api/payments/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: amountInRupees, notes }),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.error || `Server error ${res.status}: Could not create order.`);
    }

    const { orderId, amount, currency } = await res.json();

    if (!orderId) {
      throw new Error('Invalid response from payment server. Missing orderId.');
    }

    // ── Step 2: Check Razorpay SDK is loaded ──────────────────────────────
    if (typeof window.Razorpay === 'undefined') {
      throw new Error(
        'Razorpay SDK not loaded. Add this to your index.html <head>:\n' +
        '<script src="https://checkout.razorpay.com/v1/checkout.js"></script>'
      );
    }

    // ── Step 3: Open Razorpay checkout ────────────────────────────────────
    const options = {
      key: RAZORPAY_KEY_ID,
      amount,
      currency,
      name: 'Repurpose Craft',
      description,
      order_id: orderId,
      prefill,
      notes,
      theme: { color: '#2D6A4F' },

      // ── Step 4: Verify signature on backend ───────────────────────────────
      handler: async function (response: {
        razorpay_payment_id: string;
        razorpay_order_id: string;
        razorpay_signature: string;
      }) {
        try {
          const verifyRes = await fetch(`${API_URL}/api/payments/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });

          const verifyData = await verifyRes.json();

          if (verifyData.success) {
            onSuccess(response); // ✅ Verified — place the order
          } else {
            onError?.(verifyData.message || 'Payment verification failed.');
          }
        } catch (err: any) {
          onError?.('Verification failed: ' + (err.message || 'Unknown error'));
        }
      },

      modal: {
        ondismiss: function () {
          onDismiss?.();
        },
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.on('payment.failed', function (response: any) {
      onError?.(response?.error?.description || 'Payment failed. Please try again.');
    });

    rzp.open();
  } catch (err: any) {
    console.error('initiatePayment error:', err);
    onError?.(err.message || 'Something went wrong. Please try again.');
  }
}

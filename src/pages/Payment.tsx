/**
 * src/pages/Payment.tsx
 *
 * Handles Razorpay online payment and Cash on Delivery.
 * - Razorpay: creates backend order → opens checkout → verifies signature → places order
 * - COD: places order directly
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, Loader2, ShieldCheck, Lock } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { useAddresses } from '../hooks/useAddresses';
import { initiatePayment } from '../lib/razorpay';
import { placeOrder } from '../lib/orders';

export default function Payment() {
  const navigate = useNavigate();
  const { user, cart } = useApp();
  const { selectedAddress } = useAddresses(user?.id ?? null);

  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'cod'>('razorpay');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { items, subtotal, clearCart } = cart;
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  // ── Guard ────────────────────────────────────────────────────────────────
  if (!user || items.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Nothing to pay for. Please add items to your cart.</p>
          <Button onClick={() => navigate('/shop')}>Shop Now</Button>
        </div>
      </div>
    );
  }

  // ── COD flow ─────────────────────────────────────────────────────────────
  const handleCOD = async () => {
    if (!selectedAddress) {
      setError('No delivery address selected. Please go back to checkout.');
      return;
    }
    setProcessing(true);
    setError(null);

    const order = await placeOrder({
      userId: user.id,
      cartItems: items,
      address: selectedAddress,
      paymentMethod: 'cod',
    });

    if (!order) {
      setError('Failed to place order. Please try again.');
      setProcessing(false);
      return;
    }

    await clearCart();
    navigate('/order-success', { state: { orderId: order.id } });
  };

  // ── Razorpay flow ─────────────────────────────────────────────────────────
  const handleRazorpay = async () => {
    if (!selectedAddress) {
      setError('No delivery address selected. Please go back to checkout.');
      return;
    }
    setProcessing(true);
    setError(null);

    await initiatePayment({
      amountInRupees: total,
      description: `Repurpose Craft Order (${items.length} item${items.length > 1 ? 's' : ''})`,
      notes: {
        userId: user.id,
        items: String(items.length),
      },
      prefill: {
        email: user.email,
        name: selectedAddress.full_name,
        contact: selectedAddress.phone,
      },

      // Called AFTER backend verifies the signature ✅
      onSuccess: async (response) => {
        const order = await placeOrder({
          userId: user.id,
          cartItems: items,
          address: selectedAddress,
          paymentMethod: 'razorpay',
          razorpayPaymentId: response.razorpay_payment_id,
          razorpayOrderId: response.razorpay_order_id,
          razorpaySignature: response.razorpay_signature,
        });

        setProcessing(false);

        if (!order) {
          setError(
            'Payment received but order creation failed. Please contact support with payment ID: ' +
              response.razorpay_payment_id
          );
          return;
        }

        await clearCart();
        navigate('/order-success', { state: { orderId: order.id } });
      },

      // User closed the Razorpay modal
      onDismiss: () => {
        setProcessing(false);
      },

      // Payment failed or verification failed
      onError: (msg) => {
        setError(msg);
        setProcessing(false);
        navigate('/order-failed');
      },
    });
  };

  const handlePlaceOrder = () => {
    if (paymentMethod === 'cod') handleCOD();
    else handleRazorpay();
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-forest-800 mb-8">Payment</h1>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Payment Method Selection */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <h2 className="text-2xl font-serif font-bold text-forest-800 mb-6">Payment Method</h2>

              <div className="space-y-4">

                {/* Razorpay */}
                <label
                  className={`block p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'razorpay'
                      ? 'border-forest-500 bg-sage-50'
                      : 'border-gray-200 hover:border-sage-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="razorpay"
                    checked={paymentMethod === 'razorpay'}
                    onChange={() => setPaymentMethod('razorpay')}
                    className="sr-only"
                  />
                  <div className="flex items-center space-x-3">
                    <div className="w-6 h-6 flex items-center justify-center text-forest-600">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93c-1.71-.36-3.16-1.46-3.27-3.4h1.96c.1 1.05.82 1.87 2.65 1.87 1.96 0 2.4-.98 2.4-1.59 0-.83-.44-1.61-2.67-2.14-2.48-.6-4.18-1.62-4.18-3.67 0-1.72 1.39-2.84 3.11-3.21V4h2.67v1.95c1.86.45 2.79 1.86 2.85 3.39H14.3c-.05-1.11-.64-1.87-2.22-1.87-1.5 0-2.4.68-2.4 1.64 0 .84.65 1.39 2.67 1.91s4.18 1.39 4.18 3.91c-.01 1.83-1.38 2.83-3.12 3.16z" />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-800">Pay Online</div>
                      <div className="text-sm text-gray-600">UPI · Cards · NetBanking · Wallets (via Razorpay)</div>
                    </div>
                    <div className="text-xs text-forest-600 font-medium bg-forest-50 px-2 py-1 rounded">
                      Recommended
                    </div>
                  </div>
                </label>

                {/* COD */}
                <label
                  className={`block p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-forest-500 bg-sage-50'
                      : 'border-gray-200 hover:border-sage-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="sr-only"
                  />
                  <div className="flex items-center space-x-3">
                    <Wallet className="w-6 h-6 text-forest-600" />
                    <div>
                      <div className="font-semibold text-gray-800">Cash on Delivery</div>
                      <div className="text-sm text-gray-600">Pay when your order arrives</div>
                    </div>
                  </div>
                </label>
              </div>

              {paymentMethod === 'razorpay' && (
                <div className="mt-4 bg-blue-50 rounded-lg p-4 text-sm text-blue-700 flex items-start gap-2">
                  <Lock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    Clicking "Pay Now" will open the Razorpay secure payment window. Your payment is
                    verified server-side before your order is confirmed.
                  </span>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="mt-4 bg-sage-50 rounded-lg p-4 text-sm text-gray-700">
                  Please keep the exact amount of{' '}
                  <strong>₹{total.toLocaleString('en-IN')}</strong> ready at the time of delivery.
                </div>
              )}
            </div>

            {/* Delivery Address Preview */}
            {selectedAddress && (
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-serif font-bold text-forest-800 mb-3">Delivering To</h2>
                <p className="font-semibold text-gray-800">{selectedAddress.full_name}</p>
                <p className="text-gray-600 text-sm">{selectedAddress.address_line}</p>
                <p className="text-gray-600 text-sm">
                  {selectedAddress.city}, {selectedAddress.state} – {selectedAddress.pincode}
                </p>
                <p className="text-gray-600 text-sm mt-1">📞 {selectedAddress.phone}</p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-serif font-bold text-forest-800 mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-700 truncate mr-2">
                      {item.product?.name} × {item.quantity}
                    </span>
                    <span className="font-semibold text-gray-800 flex-shrink-0">
                      ₹{((item.product?.price ?? 0) * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold text-forest-600">
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-800">Total</span>
                    <span className="text-2xl font-bold text-forest-700">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                fullWidth
                size="lg"
                onClick={handlePlaceOrder}
                disabled={processing}
              >
                {processing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin mr-2 inline" />
                    Processing...
                  </>
                ) : paymentMethod === 'cod' ? (
                  'Place Order (COD)'
                ) : (
                  'Pay Now'
                )}
              </Button>

              <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Payments secured &amp; verified by Razorpay</span>
              </div>

              <p className="mt-2 text-xs text-gray-400 text-center">
                By placing this order, you agree to our Terms of Service and Privacy Policy
              </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

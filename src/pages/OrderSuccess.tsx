import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Package, Home } from 'lucide-react';
import Button from '../components/Button';

export default function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();
  // orderId is passed from Payment.tsx via navigate('/order-success', { state: { orderId } })
  const orderId: number | undefined = location.state?.orderId;

  useEffect(() => {
    // If someone navigates here directly without a real order, redirect
    if (!orderId) navigate('/shop', { replace: true });
  }, [orderId, navigate]);

  if (!orderId) return null;

  const displayId = `RC${String(orderId).padStart(6, '0')}`;

  return (
    <div className="min-h-screen bg-cream-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>

          <h1 className="text-4xl font-serif font-bold text-forest-800 mb-4">
            Order Placed Successfully!
          </h1>

          <p className="text-xl text-gray-700 mb-8">
            Thank you for supporting sustainable craftsmanship 🌿
          </p>

          <div className="bg-sage-50 rounded-lg p-6 mb-8">
            <p className="text-sm text-gray-600 mb-2">Your Order ID</p>
            <p className="text-3xl font-bold text-forest-700 mb-4">{displayId}</p>
            <p className="text-gray-600 text-sm">
              A confirmation has been sent to your email address. You can track your order from your account.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-cream-100 rounded-lg p-6">
              <Package className="w-8 h-8 text-sage-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Estimated Delivery</h3>
              <p className="text-gray-600 text-sm">5–7 Business Days</p>
            </div>
            <div className="bg-cream-100 rounded-lg p-6">
              <Home className="w-8 h-8 text-sage-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Track Your Order</h3>
              <p className="text-gray-600 text-sm">Check status in My Account → Orders</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/account">
              <Button size="lg">View My Orders</Button>
            </Link>
            <Link to="/shop">
              <Button variant="outline" size="lg">Continue Shopping</Button>
            </Link>
          </div>

          <div className="mt-8 pt-8 border-t">
            <p className="text-sm text-gray-600">
              Need help?{' '}
              <a href="mailto:hello@repurposecraft.com" className="text-forest-600 hover:text-forest-700 font-medium">
                hello@repurposecraft.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

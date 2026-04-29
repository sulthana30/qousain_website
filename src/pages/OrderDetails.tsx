import { Link, useParams } from 'react-router-dom';
import { Package, Truck, Home, CheckCircle, MapPin } from 'lucide-react';
import Button from '../components/Button';

export default function OrderDetails() {
  const { orderId } = useParams();

  const orderStatuses = [
    { status: 'Placed', icon: Package, completed: true, date: 'Jan 15, 2024 10:30 AM' },
    { status: 'Shipped', icon: Truck, completed: true, date: 'Jan 16, 2024 2:15 PM' },
    { status: 'Out for Delivery', icon: MapPin, completed: true, date: 'Jan 18, 2024 9:00 AM' },
    { status: 'Delivered', icon: Home, completed: false, date: '' },
  ];

  const orderItems = [
    {
      title: 'Handwoven Recycled Fabric Wall Hanging',
      price: 45,
      quantity: 1,
      image: 'https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
    {
      title: 'Upcycled Denim Tote Bag',
      price: 32,
      quantity: 2,
      image: 'https://images.pexels.com/photos/7679454/pexels-photo-7679454.jpeg?auto=compress&cs=tinysrgb&w=400',
    },
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link to="/account/orders" className="text-forest-600 hover:text-forest-700 font-medium">
            ← Back to Orders
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-3xl font-serif font-bold text-forest-800 mb-2">Order Details</h1>
                  <p className="text-gray-600">Order #{orderId}</p>
                </div>
                <span className="px-4 py-2 bg-sage-100 text-sage-700 rounded-full text-sm font-medium">
                  In Transit
                </span>
              </div>

              <div className="relative">
                {orderStatuses.map((status, index) => (
                  <div key={index} className="flex items-start space-x-4 mb-8 last:mb-0">
                    <div className="relative flex-shrink-0">
                      <div
                        className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          status.completed
                            ? 'bg-forest-500 text-white'
                            : 'bg-gray-200 text-gray-400'
                        }`}
                      >
                        <status.icon className="w-6 h-6" />
                      </div>
                      {index < orderStatuses.length - 1 && (
                        <div
                          className={`absolute top-12 left-1/2 transform -translate-x-1/2 w-0.5 h-16 ${
                            status.completed ? 'bg-forest-500' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 pt-2">
                      <div className="flex items-center justify-between">
                        <h3
                          className={`text-lg font-semibold ${
                            status.completed ? 'text-gray-800' : 'text-gray-400'
                          }`}
                        >
                          {status.status}
                        </h3>
                        {status.completed && (
                          <CheckCircle className="w-5 h-5 text-forest-500" />
                        )}
                      </div>
                      {status.date && (
                        <p className="text-sm text-gray-600 mt-1">{status.date}</p>
                      )}
                      {status.completed && index === orderStatuses.findIndex(s => !s.completed) - 1 && (
                        <p className="text-sm text-forest-600 mt-2 font-medium">
                          Your package is currently being delivered
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-serif font-bold text-forest-800 mb-6">Order Items</h2>
              <div className="space-y-4">
                {orderItems.map((item, index) => (
                  <div key={index} className="flex gap-4 pb-4 border-b last:border-b-0">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm mb-2">Quantity: {item.quantity}</p>
                      <p className="text-lg font-bold text-forest-700">${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 sticky top-24">
              <h2 className="text-xl font-serif font-bold text-forest-800 mb-4">Order Summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span className="font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold text-forest-600">FREE</span>
                </div>
                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-800">Total</span>
                    <span className="text-xl font-bold text-forest-700">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="border-t pt-6 mb-6">
                <h3 className="font-semibold text-gray-800 mb-3">Delivery Address</h3>
                <div className="text-gray-700 text-sm space-y-1">
                  <p className="font-medium">John Doe</p>
                  <p>123 Green Street, Apartment 4B</p>
                  <p>Downtown District</p>
                  <p>Eco City, California - 12345</p>
                  <p className="pt-2">Phone: +1 (555) 123-4567</p>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="font-semibold text-gray-800 mb-3">Payment Method</h3>
                <p className="text-gray-700 text-sm">Cash on Delivery</p>
              </div>

              <div className="mt-6">
                <Button variant="outline" fullWidth>
                  Download Invoice
                </Button>
              </div>
            </div>

            <div className="bg-sage-50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-800 mb-3">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Contact us if you have any questions about your order
              </p>
              <a
                href="mailto:hello@repurposecraft.com"
                className="text-forest-600 hover:text-forest-700 font-medium text-sm"
              >
                hello@repurposecraft.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

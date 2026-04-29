import { Link } from 'react-router-dom';
import { Minus, Plus, X, ShoppingBag, Leaf, Loader2 } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function Cart() {
  const { user, cart } = useApp();
  const { items, loading, subtotal, itemCount, removeItem, updateQuantity } = cart;

  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  if (!user) {
    return (
      <div className="min-h-screen bg-cream-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-6" />
          <h2 className="text-3xl font-serif font-bold text-gray-800 mb-4">Please log in</h2>
          <p className="text-gray-600 mb-8">You need to be logged in to view your cart</p>
          <Link to="/login"><Button size="lg">Login</Button></Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-forest-500" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ShoppingBag className="w-24 h-24 mx-auto text-gray-300 mb-6" />
          <h2 className="text-3xl font-serif font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <p className="text-gray-600 mb-8">Start shopping to add items to your cart</p>
          <Link to="/shop"><Button size="lg">Continue Shopping</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-forest-800 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6">
                {items.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row gap-4 pb-6 mb-6 border-b last:border-b-0 last:mb-0 last:pb-0">
                    <img
                      src={item.product?.image_url}
                      alt={item.product?.name}
                      className="w-full sm:w-32 h-32 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Link
                            to={`/product/${item.product_id}`}
                            className="text-lg font-semibold text-gray-800 hover:text-forest-600 transition-colors"
                          >
                            {item.product?.name}
                          </Link>
                          {item.product?.impact_text && (
                            <div className="flex items-center space-x-2 mt-1">
                              <Leaf className="w-4 h-4 text-sage-600 flex-shrink-0" />
                              <span className="text-sm text-gray-600">{item.product.impact_text}</span>
                            </div>
                          )}
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-gray-400 hover:text-red-600 transition-colors ml-2 flex-shrink-0"
                          aria-label="Remove item"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center space-x-3">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="text-lg font-semibold w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-forest-700">
                            ₹{((item.product?.price ?? 0) * item.quantity).toLocaleString('en-IN')}
                          </div>
                          <div className="text-sm text-gray-500">
                            ₹{item.product?.price?.toLocaleString('en-IN')} each
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <Link to="/shop" className="text-forest-600 hover:text-forest-700 font-medium inline-flex items-center">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
              <h2 className="text-2xl font-serif font-bold text-forest-800 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal ({itemCount} items)</span>
                  <span className="font-semibold">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Shipping</span>
                  <span className="font-semibold">
                    {shipping === 0
                      ? <span className="text-forest-600">FREE</span>
                      : `₹${shipping}`}
                  </span>
                </div>
                {subtotal < 500 && (
                  <div className="bg-sage-50 rounded-lg p-3">
                    <p className="text-sm text-sage-700">
                      Add ₹{(500 - subtotal).toLocaleString('en-IN')} more for free shipping!
                    </p>
                  </div>
                )}
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-gray-800">Total</span>
                    <span className="text-2xl font-bold text-forest-700">
                      ₹{total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              <Link to="/checkout">
                <Button fullWidth size="lg">Proceed to Checkout</Button>
              </Link>

              <div className="mt-6 pt-6 border-t">
                <h3 className="font-semibold text-gray-800 mb-3">Your Environmental Impact</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Leaf className="w-4 h-4 text-sage-600 flex-shrink-0" />
                    <span>This order prevents waste from reaching landfills</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Leaf className="w-4 h-4 text-sage-600 flex-shrink-0" />
                    <span>100% plastic-free packaging</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Leaf className="w-4 h-4 text-sage-600 flex-shrink-0" />
                    <span>Supporting sustainable craftsmanship</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

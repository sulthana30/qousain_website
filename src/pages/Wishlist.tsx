import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, Trash2, Loader2, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';

export default function Wishlist() {
  const { user, wishlist, cart } = useApp();
  const { items, loading, removeItem } = wishlist;
  const { addItem: addToCart, isInCart } = cart;

  const handleMoveToCart = async (productId: number) => {
    const added = await addToCart(productId, 1);
    if (added) await removeItem(productId);
  };

  // ── Not logged in ─────────────────────────────────────────────────────────
  if (!user) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center px-4">
          <Heart className="w-20 h-20 mx-auto text-gray-300 mb-6" />
          <h2 className="text-3xl font-serif font-bold text-gray-800 mb-3">Your Wishlist</h2>
          <p className="text-gray-600 mb-6">Please log in to view your saved items</p>
          <Link to="/login"><Button size="lg">Login</Button></Link>
        </div>
      </div>
    );
  }

  // ── Loading ───────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <Loader2 className="w-10 h-10 animate-spin text-forest-500" />
      </div>
    );
  }

  // ── Empty ─────────────────────────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center px-4">
          <Heart className="w-20 h-20 mx-auto text-gray-300 mb-6" />
          <h2 className="text-3xl font-serif font-bold text-gray-800 mb-3">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-6">Save products you love by clicking the heart icon</p>
          <Link to="/shop">
            <Button size="lg">
              Browse Products <ArrowRight className="w-5 h-5 ml-2 inline" />
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // ── Wishlist items ────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 fill-red-500 text-red-500" />
            <h1 className="text-4xl font-serif font-bold text-forest-800">My Wishlist</h1>
          </div>
          <span className="text-gray-500 text-sm">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => {
            const product = item.product;
            if (!product) return null;
            const alreadyInCart = isInCart(product.id);

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden group"
              >
                {/* Product Image */}
                <div className="relative overflow-hidden">
                  <Link to={`/product/${product.id}`}>
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>

                  {/* Remove from wishlist */}
                  <button
                    onClick={() => removeItem(product.id)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:bg-red-50 hover:text-red-500 transition-colors"
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 className="w-4 h-4 text-gray-500 hover:text-red-500" />
                  </button>

                  {/* Low stock badge */}
                  {product.stock > 0 && product.stock <= 5 && (
                    <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-semibold px-2 py-1 rounded-full">
                      Only {product.stock} left
                    </span>
                  )}
                  {product.stock === 0 && (
                    <span className="absolute top-3 left-3 bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded-full">
                      Out of Stock
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-4">
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-semibold text-gray-800 mb-1 hover:text-forest-600 transition-colors line-clamp-2 leading-tight">
                      {product.name}
                    </h3>
                  </Link>

                  {product.impact_text && (
                    <p className="text-xs text-sage-600 mb-3 line-clamp-1">🌿 {product.impact_text}</p>
                  )}

                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xl font-bold text-forest-700">
                      ₹{product.price.toLocaleString('en-IN')}
                    </span>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      product.stock > 0 ? 'bg-forest-100 text-forest-700' : 'bg-gray-100 text-gray-500'
                    }`}>
                      {product.stock > 0 ? 'In Stock' : 'Unavailable'}
                    </span>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-2">
                    <button
                      onClick={() => handleMoveToCart(product.id)}
                      disabled={product.stock === 0 || alreadyInCart}
                      className={`w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-sm transition-all ${
                        alreadyInCart
                          ? 'bg-sage-100 text-sage-700 cursor-default'
                          : product.stock === 0
                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                            : 'bg-forest-600 text-white hover:bg-forest-700 active:scale-95'
                      }`}
                    >
                      <ShoppingCart className="w-4 h-4" />
                      {alreadyInCart ? 'Already in Cart' : 'Move to Cart'}
                    </button>

                    <Link
                      to={`/product/${product.id}`}
                      className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-medium text-sm border-2 border-forest-200 text-forest-700 hover:border-forest-400 hover:bg-forest-50 transition-all"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-10 text-center">
          <Link to="/shop">
            <Button variant="outline" size="lg">
              Continue Shopping <ArrowRight className="w-5 h-5 ml-2 inline" />
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}

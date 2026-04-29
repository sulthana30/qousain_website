import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Heart, ShoppingCart, Minus, Plus, Star, Leaf, Loader2 } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import type { Product } from '../types/database';

export default function ProductDetail() {
  const { id } = useParams();
  const { user, cart, wishlist } = useApp();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [actionMsg, setActionMsg] = useState<string | null>(null);

  const { addItem: addToCart, isInCart } = cart;
  const { toggleItem: toggleWishlist, isInWishlist } = wishlist;

  const inCart = product ? isInCart(product.id) : false;
  const inWishlist = product ? isInWishlist(product.id) : false;

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'impact', label: 'Sustainability Impact' },
    { id: 'shipping', label: 'Shipping Info' },
  ];

  useEffect(() => {
    if (!id) return;
    supabase.from('products').select('*').eq('id', Number(id)).single()
      .then(({ data, error }) => {
        if (!error) setProduct(data);
        setLoading(false);
      });
  }, [id]);

  const showMsg = (msg: string) => {
    setActionMsg(msg);
    setTimeout(() => setActionMsg(null), 2500);
  };

  const handleAddToCart = async () => {
    if (!user) { showMsg('Please login to add items to cart'); return; }
    if (!product) return;
    const ok = await addToCart(product.id, quantity);
    if (ok) showMsg(inCart ? 'Quantity updated in cart' : 'Added to cart!');
  };

  const handleToggleWishlist = async () => {
    if (!user) { showMsg('Please login to use wishlist'); return; }
    if (!product) return;
    const ok = await toggleWishlist(product.id);
    if (ok) showMsg(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!');
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <Loader2 className="w-10 h-10 animate-spin text-forest-500" />
    </div>
  );

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center">
      <p className="text-gray-600 text-lg">Product not found.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      {/* Action Toast */}
      {actionMsg && (
        <div className="fixed top-4 right-4 z-50 bg-forest-600 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium transition-all">
          {actionMsg}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Image */}
            <div>
              <div className="mb-4 rounded-2xl overflow-hidden">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-96 object-cover"
                />
              </div>
            </div>

            {/* Details */}
            <div>
              <h1 className="text-3xl font-serif font-bold text-forest-800 mb-4">{product.name}</h1>

              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-gray-600 text-sm">(verified reviews)</span>
              </div>

              <div className="text-4xl font-bold text-forest-700 mb-6">
                ₹{product.price.toLocaleString('en-IN')}
              </div>

              {product.impact_text && (
                <div className="bg-sage-50 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-2 text-sage-700">
                    <Leaf className="w-5 h-5 flex-shrink-0" />
                    <span className="font-medium text-sm">{product.impact_text}</span>
                  </div>
                </div>
              )}

              <div className="mb-6">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  product.stock > 0
                    ? product.stock <= 5
                      ? 'bg-yellow-100 text-yellow-700'
                      : 'bg-forest-100 text-forest-700'
                    : 'bg-red-100 text-red-700'
                }`}>
                  {product.stock > 0
                    ? product.stock <= 5
                      ? `Only ${product.stock} left`
                      : 'In Stock'
                    : 'Out of Stock'}
                </span>
              </div>

              {/* Quantity */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-xl font-semibold w-12 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                    disabled={quantity >= product.stock}
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-4 mb-4">
                <Button
                  fullWidth
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                  variant={inCart ? 'secondary' : 'primary'}
                >
                  <ShoppingCart className="w-5 h-5 mr-2 inline" />
                  {inCart ? 'Update Cart' : 'Add to Cart'}
                </Button>
                <button
                  onClick={handleToggleWishlist}
                  className={`p-3 border-2 rounded-lg transition-colors flex-shrink-0 ${
                    inWishlist
                      ? 'border-red-400 bg-red-50 hover:bg-red-100'
                      : 'border-forest-500 hover:bg-forest-50'
                  }`}
                  aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart className={`w-6 h-6 ${inWishlist ? 'fill-red-500 text-red-500' : 'text-forest-700'}`} />
                </button>
              </div>

              <Button variant="secondary" fullWidth onClick={() => { handleAddToCart(); }}>
                Buy Now
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="border-b">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'text-forest-700 border-b-2 border-forest-600 bg-sage-50'
                      : 'text-gray-600 hover:text-forest-600'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-8">
            {activeTab === 'description' && (
              <p className="text-gray-700 leading-relaxed">{product.description}</p>
            )}
            {activeTab === 'impact' && (
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Leaf className="w-5 h-5 text-forest-600 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-700">{product.impact_text || 'This product is made from recycled or upcycled materials, reducing waste and supporting sustainable craftsmanship.'}</p>
                </div>
              </div>
            )}
            {activeTab === 'shipping' && (
              <div className="space-y-3 text-gray-700">
                <p>• Free shipping on orders above ₹500</p>
                <p>• Standard delivery: 5–7 business days</p>
                <p>• 100% plastic-free, eco-friendly packaging</p>
                <p>• Easy returns within 7 days of delivery</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

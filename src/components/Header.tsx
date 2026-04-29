import { Link } from 'react-router-dom';
import { ShoppingCart, User, Heart, Recycle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Header() {
  const { cart, wishlist } = useApp();

  const cartCount = cart.itemCount;
  const wishlistCount = wishlist.count;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-forest-500 p-2 rounded-full">
              <Recycle className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-serif font-semibold text-forest-700">
              Repurpose Craft
            </span>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-forest-600 transition-colors">Home</Link>
            <Link to="/shop" className="text-gray-700 hover:text-forest-600 transition-colors">Shop</Link>
            <Link to="/categories" className="text-gray-700 hover:text-forest-600 transition-colors">Categories</Link>
            <Link to="/custom-order" className="text-gray-700 hover:text-forest-600 transition-colors">Custom Orders</Link>
            <Link to="/about" className="text-gray-700 hover:text-forest-600 transition-colors">About</Link>
            <Link to="/contact" className="text-gray-700 hover:text-forest-600 transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link to="/account" className="text-gray-700 hover:text-forest-600 transition-colors">
              <User className="w-5 h-5" />
            </Link>

            <Link to="/wishlist" className="text-gray-700 hover:text-forest-600 transition-colors relative">
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-forest-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link to="/cart" className="text-gray-700 hover:text-forest-600 transition-colors relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-forest-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

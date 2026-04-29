import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Recycle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-forest-800 text-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-forest-500 p-2 rounded-full">
                <Recycle className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-serif font-semibold">Repurpose Craft</span>
            </div>
            <p className="text-cream-200 text-sm leading-relaxed">
              Transforming waste into beautiful, functional art. Every purchase helps reduce environmental impact while supporting traditional craftsmanship.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/shop" className="text-cream-200 hover:text-white transition-colors">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-cream-200 hover:text-white transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/custom-order" className="text-cream-200 hover:text-white transition-colors">
                  Custom Orders
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream-200 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-cream-200 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 text-cream-300 flex-shrink-0" />
                <span className="text-cream-200">123 Green Street, Eco City, EC 12345</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-4 h-4 text-cream-300 flex-shrink-0" />
                <span className="text-cream-200">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-cream-300 flex-shrink-0" />
                <span className="text-cream-200">hello@repurposecraft.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-cream-200 text-sm mb-4">
              Subscribe to get updates on new products and exclusive offers.
            </p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-lg bg-forest-700 text-white placeholder-cream-300 border border-forest-600 focus:outline-none focus:ring-2 focus:ring-sage-400"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-sage-500 text-white rounded-lg hover:bg-sage-600 transition-colors"
              >
                Subscribe
              </button>
            </form>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-cream-200 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-cream-200 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-cream-200 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-forest-700 mt-8 pt-8 text-center text-sm text-cream-300">
          <p>&copy; 2024 Repurpose Craft. All rights reserved. Crafted with love for the planet.</p>
        </div>
      </div>
    </footer>
  );
}

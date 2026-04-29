import { Upload, DollarSign, Package } from 'lucide-react';
import Button from '../components/Button';

export default function CustomOrder() {
  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-forest-700 to-sage-700 text-white rounded-2xl p-12 mb-8">
          <h1 className="text-4xl font-serif font-bold mb-4">Request Custom Design</h1>
          <p className="text-xl text-cream-100">
            Have a unique idea? We'll bring it to life using sustainable materials
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="text-center p-6 bg-sage-50 rounded-lg">
              <Upload className="w-10 h-10 text-forest-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Share Your Idea</h3>
              <p className="text-sm text-gray-600">Upload images or describe your vision</p>
            </div>
            <div className="text-center p-6 bg-sage-50 rounded-lg">
              <DollarSign className="w-10 h-10 text-forest-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Get a Quote</h3>
              <p className="text-sm text-gray-600">We'll provide a custom estimate</p>
            </div>
            <div className="text-center p-6 bg-sage-50 rounded-lg">
              <Package className="w-10 h-10 text-forest-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Receive Your Item</h3>
              <p className="text-sm text-gray-600">Handcrafted just for you</p>
            </div>
          </div>

          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Phone Number *
              </label>
              <input
                type="tel"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Product Category *
              </label>
              <select
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
              >
                <option value="">Select a category</option>
                <option value="home_decor">Home Decor</option>
                <option value="bags">Bags & Accessories</option>
                <option value="gifts">Gift Items</option>
                <option value="furniture">Furniture</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe Your Product Idea *
              </label>
              <textarea
                required
                rows={6}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                placeholder="Please provide as much detail as possible about what you'd like us to create. Include dimensions, colors, materials preferences, intended use, etc."
              />
              <p className="text-sm text-gray-500 mt-2">Minimum 50 characters</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Reference Images
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-forest-400 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 mb-2">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500">PNG, JPG up to 10MB (Max 5 images)</p>
                <input type="file" multiple accept="image/*" className="hidden" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Budget Range *
                </label>
                <select
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                >
                  <option value="">Select budget range</option>
                  <option value="0-50">$0 - $50</option>
                  <option value="50-100">$50 - $100</option>
                  <option value="100-200">$100 - $200</option>
                  <option value="200-500">$200 - $500</option>
                  <option value="500+">$500+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  defaultValue="1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Timeline / Deadline (Optional)
              </label>
              <input
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                placeholder="Any other information that would help us create your custom piece..."
              />
            </div>

            <div className="bg-sage-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-800 mb-3">What happens next?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start space-x-2">
                  <span className="text-forest-600 mt-1">•</span>
                  <span>Our team will review your request within 24-48 hours</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-forest-600 mt-1">•</span>
                  <span>We'll send you a detailed quote and timeline</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-forest-600 mt-1">•</span>
                  <span>Once approved, we'll start crafting your unique piece</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-forest-600 mt-1">•</span>
                  <span>You'll receive progress updates throughout the creation process</span>
                </li>
              </ul>
            </div>

            <div className="flex items-start space-x-2">
              <input
                type="checkbox"
                required
                className="w-4 h-4 mt-1 text-forest-600 rounded focus:ring-forest-500"
              />
              <label className="text-sm text-gray-700">
                I understand that custom orders require approval and may take 2-4 weeks to complete
              </label>
            </div>

            <Button type="submit" size="lg" fullWidth>
              Submit Custom Order Request
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

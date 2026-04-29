import { Link } from 'react-router-dom';
import { XCircle, RotateCcw, HelpCircle } from 'lucide-react';
import Button from '../components/Button';

export default function OrderFailed() {
  return (
    <div className="min-h-screen bg-cream-50 py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-red-100 rounded-full mb-6">
            <XCircle className="w-16 h-16 text-red-600" />
          </div>

          <h1 className="text-4xl font-serif font-bold text-gray-800 mb-4">
            Payment Failed
          </h1>

          <p className="text-xl text-gray-700 mb-8">
            Unfortunately, we couldn't process your payment
          </p>

          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
            <h3 className="font-semibold text-red-800 mb-2">What went wrong?</h3>
            <ul className="text-left text-gray-700 space-y-2">
              <li className="flex items-start space-x-2">
                <span className="text-red-600 mt-1">•</span>
                <span>Insufficient funds in your account</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-600 mt-1">•</span>
                <span>Card declined by your bank</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-600 mt-1">•</span>
                <span>Network connectivity issues</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-red-600 mt-1">•</span>
                <span>Incorrect payment details</span>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-cream-100 rounded-lg p-6">
              <RotateCcw className="w-8 h-8 text-sage-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Try Again</h3>
              <p className="text-gray-600 text-sm">Retry payment with same or different method</p>
            </div>
            <div className="bg-cream-100 rounded-lg p-6">
              <HelpCircle className="w-8 h-8 text-sage-600 mx-auto mb-3" />
              <h3 className="font-semibold text-gray-800 mb-2">Need Help?</h3>
              <p className="text-gray-600 text-sm">Contact our support team for assistance</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/payment">
              <Button size="lg">Retry Payment</Button>
            </Link>
            <Link to="/cart">
              <Button variant="outline" size="lg">
                Back to Cart
              </Button>
            </Link>
          </div>

          <div className="mt-8 pt-8 border-t">
            <p className="text-sm text-gray-600 mb-4">
              Your items are still in your cart. No charges were made to your account.
            </p>
            <p className="text-sm text-gray-600">
              Need help? Contact us at{' '}
              <a href="mailto:hello@repurposecraft.com" className="text-forest-600 hover:text-forest-700 font-medium">
                hello@repurposecraft.com
              </a>{' '}
              or call{' '}
              <a href="tel:+15551234567" className="text-forest-600 hover:text-forest-700 font-medium">
                +1 (555) 123-4567
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

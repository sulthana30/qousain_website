import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Home, Briefcase, Loader2, Trash2 } from 'lucide-react';
import Button from '../components/Button';
import { useApp } from '../context/AppContext';
import { useAddresses, type AddressFormData } from '../hooks/useAddresses';

const EMPTY_FORM: AddressFormData = {
  full_name: '',
  phone: '',
  address_line: '',
  city: '',
  state: '',
  pincode: '',
};

export default function Checkout() {
  const navigate = useNavigate();
  const { user, cart } = useApp();
  const { addresses, loading: addrLoading, addAddress, deleteAddress, selectedId, setSelectedId } = useAddresses(user?.id ?? null);

  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<AddressFormData>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const { items, subtotal } = cart;
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  // Redirect unauthenticated users
  if (!user) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Please log in to continue</p>
          <Link to="/login"><Button>Login</Button></Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Your cart is empty</p>
          <Link to="/shop"><Button>Shop Now</Button></Link>
        </div>
      </div>
    );
  }

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!form.full_name || !form.phone || !form.address_line || !form.city || !form.state || !form.pincode) {
      setFormError('Please fill in all required fields.');
      return;
    }

    setSaving(true);
    const saved = await addAddress(form);
    setSaving(false);

    if (saved) {
      setForm(EMPTY_FORM);
      setShowForm(false);
    } else {
      setFormError('Failed to save address. Please try again.');
    }
  };

  const handleContinue = () => {
    if (!selectedId) {
      alert('Please select or add a delivery address.');
      return;
    }
    navigate('/payment');
  };

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-forest-800 mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Address Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-serif font-bold text-forest-800">Delivery Address</h2>
                <button
                  onClick={() => { setShowForm(!showForm); setFormError(null); }}
                  className="flex items-center space-x-2 text-forest-600 hover:text-forest-700 font-medium"
                >
                  <Plus className="w-5 h-5" />
                  <span>Add New</span>
                </button>
              </div>

              {/* New Address Form */}
              {showForm && (
                <form onSubmit={handleSaveAddress} className="mb-6 p-4 border-2 border-forest-200 rounded-xl bg-sage-50">
                  <h3 className="font-semibold text-forest-800 mb-4">New Address</h3>
                  {formError && (
                    <p className="text-red-600 text-sm mb-3">{formError}</p>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={form.full_name}
                        onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                        placeholder="Enter full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                        placeholder="10-digit mobile number"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Address Line *</label>
                    <input
                      type="text"
                      required
                      value={form.address_line}
                      onChange={(e) => setForm({ ...form, address_line: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                      placeholder="House no., Street, Area"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">State *</label>
                      <input
                        type="text"
                        required
                        value={form.state}
                        onChange={(e) => setForm({ ...form, state: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                        placeholder="State"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Pincode *</label>
                      <input
                        type="text"
                        required
                        value={form.pincode}
                        onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-forest-500 focus:border-transparent"
                        placeholder="6-digit pincode"
                      />
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <Button type="submit" disabled={saving}>
                      {saving ? <><Loader2 className="w-4 h-4 animate-spin mr-2 inline" />Saving...</> : 'Save Address'}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => { setShowForm(false); setFormError(null); setForm(EMPTY_FORM); }}>
                      Cancel
                    </Button>
                  </div>
                </form>
              )}

              {/* Saved Addresses */}
              {addrLoading ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-8 h-8 animate-spin text-forest-500" />
                </div>
              ) : addresses.length === 0 && !showForm ? (
                <div className="text-center py-8 text-gray-500">
                  <p>No saved addresses. Add one above to continue.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {addresses.map((address) => (
                    <label
                      key={address.id}
                      className={`block p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        selectedId === address.id
                          ? 'border-forest-500 bg-sage-50'
                          : 'border-gray-200 hover:border-sage-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name="address"
                        value={address.id}
                        checked={selectedId === address.id}
                        onChange={() => setSelectedId(address.id)}
                        className="sr-only"
                      />
                      <div className="flex items-start justify-between">
                        <div className="flex items-start space-x-3">
                          <Home className="w-5 h-5 text-forest-600 mt-1 flex-shrink-0" />
                          <div>
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-semibold text-gray-800">{address.full_name}</span>
                            </div>
                            <p className="text-gray-700 text-sm">{address.address_line}</p>
                            <p className="text-gray-700 text-sm">{address.city}, {address.state} – {address.pincode}</p>
                            <p className="text-gray-600 text-sm mt-1">📞 {address.phone}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => { e.preventDefault(); deleteAddress(address.id); }}
                          className="text-gray-400 hover:text-red-500 transition-colors ml-2 flex-shrink-0"
                          aria-label="Delete address"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </label>
                  ))}
                </div>
              )}
            </div>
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

              <Button fullWidth size="lg" onClick={handleContinue}>
                Continue to Payment
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

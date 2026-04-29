import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Package, Heart, MapPin, LogOut } from "lucide-react";
import Button from "../components/Button";
import ProductCard from "../components/ProductCard";
import { supabase } from "../lib/supabase";

type Tab = "profile" | "orders" | "addresses";

export default function Account() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data } = await supabase.auth.getUser();

    if (!data.user) {
      navigate("/login");
      return;
    }

    setUser(data.user);
    fetchOrders(data.user.id);
    fetchAddresses(data.user.id);
  };

  const fetchOrders = async (userId: string) => {
    const { data } = await supabase
      .from("orders")
      .select(`
        *,
        order_items(
          *,
          products(*)
        ),
        order_addresses(*)
      `)
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    setOrders(data || []);
    setLoading(false);
  };

  const fetchAddresses = async (userId: string) => {
    const { data } = await supabase
      .from("addresses")
      .select("*")
      .eq("user_id", userId);

    setAddresses(data || []);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  if (loading) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-cream-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-serif font-bold text-forest-800 mb-8">
          My Account
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* SIDEBAR */}
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-forest-500 rounded-full flex items-center justify-center mx-auto mb-3">
                  <User className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800">
                  {user?.email}
                </h2>
              </div>

              <nav className="space-y-2">
                {[
                  { id: "profile", label: "Profile" },
                  { id: "orders", label: "My Orders" },
                  { id: "addresses", label: "Addresses" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as Tab)}
                    className={`w-full px-4 py-3 rounded-lg transition ${
                      activeTab === tab.id
                        ? "bg-forest-500 text-white"
                        : "hover:bg-sage-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}

                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-3 rounded-lg text-red-600 hover:bg-red-50"
                >
                  <LogOut className="inline w-4 h-4 mr-2" />
                  Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg p-6">

              {/* PROFILE TAB */}
              {activeTab === "profile" && (
                <div>
                  <h2 className="text-2xl font-serif font-bold text-forest-800 mb-6">
                    Profile
                  </h2>
                  <p><strong>Email:</strong> {user?.email}</p>
                  <p><strong>User ID:</strong> {user?.id}</p>
                </div>
              )}

              {/* ORDERS TAB */}
              {activeTab === "orders" && (
                <div>
                  <h2 className="text-2xl font-serif font-bold text-forest-800 mb-6">
                    My Orders
                  </h2>

                  {orders.length === 0 ? (
                    <p>No orders yet.</p>
                  ) : (
                    orders.map((order) => (
                      <div
                        key={order.id}
                        className="border border-gray-200 rounded-lg p-6 mb-6"
                      >
                        <div className="flex justify-between mb-4">
                          <div>
                            <h3 className="font-semibold">
                              Order #{order.id}
                            </h3>
                            <p className="text-sm text-gray-600">
                              {new Date(order.created_at).toLocaleDateString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-forest-700">
                              ₹{order.total}
                            </p>
                            <p className="text-sm">{order.status}</p>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-3">
                          {order.order_items?.map((item: any) => (
                            <div
                              key={item.id}
                              className="flex items-center justify-between border-t pt-3"
                            >
                              <div className="flex items-center gap-4">
                                <img
                                  src={item.products?.image_url}
                                  alt={item.products?.name}
                                  className="w-16 h-16 object-cover rounded"
                                />
                                <div>
                                  <p className="font-medium">
                                    {item.products?.name}
                                  </p>
                                  <p className="text-sm text-gray-500">
                                    Qty: {item.quantity}
                                  </p>
                                </div>
                              </div>
                              <p className="font-semibold">
                                ₹{item.price}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* ADDRESSES TAB */}
              {activeTab === "addresses" && (
                <div>
                  <h2 className="text-2xl font-serif font-bold text-forest-800 mb-6">
                    Saved Addresses
                  </h2>

                  {addresses.length === 0 ? (
                    <p>No addresses saved.</p>
                  ) : (
                    addresses.map((addr) => (
                      <div
                        key={addr.id}
                        className="border border-gray-200 rounded-lg p-6 mb-4"
                      >
                        <p className="font-semibold">{addr.full_name}</p>
                        <p>{addr.address_line}</p>
                        <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                        <p>Phone: {addr.phone}</p>
                      </div>
                    ))
                  )}
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
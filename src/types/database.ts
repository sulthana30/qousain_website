// ─── Supabase Schema Types ─────────────────────────────────────────────────
// Matches exactly the tables visible in the DB schema screenshots

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image_url: string;
  category: string;
  stock: number;
  impact_text: string;
  created_at: string;
}

export interface CartItem {
  id: number;
  user_id: string;
  product_id: number;
  quantity: number;
  created_at: string;
  product?: Product;
}

export interface WishlistItem {
  id: number;
  user_id: string;
  product_id: number;
  created_at: string;
  product?: Product;
}

export interface Address {
  id: number;
  user_id: string;
  full_name: string;
  phone: string;
  city: string;
  state: string;
  pincode: string;
  address_line: string;
  created_at: string;
}

export interface Order {
  id: number;
  user_id: string;
  total: number;
  payment_method: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  created_at: string;
}

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
  product?: Product;
}

export interface OrderAddress {
  id: number;
  order_id: number;
  full_name: string;
  phone: string;
  city: string;
  state: string;
  pincode: string;
  address_line: string;
}

export interface Review {
  id: number;
  user_id: string;
  product_id: number;
  rating: number;
  comment: string;
  created_at: string;
}

export interface CustomRequest {
  id: number;
  user_id: string;
  description: string;
  budget: string;
  image_url: string;
  status: 'pending' | 'reviewed' | 'accepted' | 'rejected';
  created_at: string;
}

export interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id?: string;
  prefill?: { name?: string; email?: string; contact?: string };
  theme?: { color?: string };
  handler: (response: RazorpayPaymentResponse) => void;
  modal?: { ondismiss?: () => void };
}

export interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => { open: () => void };
  }
}

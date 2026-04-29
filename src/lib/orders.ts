import { supabase } from './supabase';
import type { CartItem, Address, Order } from '../types/database';

/**
 * placeOrder
 * ----------
 * Creates order + order_items + order_address snapshot in one transaction-like flow.
 * Called after payment confirmation (Razorpay success) or COD selection.
 */
export async function placeOrder(params: {
  userId: string;
  cartItems: CartItem[];
  address: Address;
  paymentMethod: string;
  razorpayPaymentId?: string;
}): Promise<Order | null> {
  const { userId, cartItems, address, paymentMethod, razorpayPaymentId } = params;

  const total = cartItems.reduce((sum, item) => sum + (item.product?.price ?? 0) * item.quantity, 0);

  // 1. Create order record
  const { data: order, error: orderErr } = await supabase
    .from('orders')
    .insert({
      user_id: userId,
      total,
      payment_method: razorpayPaymentId ? `razorpay:${razorpayPaymentId}` : paymentMethod,
      status: paymentMethod === 'cod' ? 'pending' : 'processing',
    })
    .select()
    .single();

  if (orderErr || !order) {
    console.error('Order creation failed:', orderErr);
    return null;
  }

  // 2. Save order items
  const { error: itemsErr } = await supabase.from('order_items').insert(
    cartItems.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.product?.price ?? 0,
    }))
  );
  if (itemsErr) console.error('Order items error:', itemsErr);

  // 3. Save address snapshot (separate table so address changes don't affect past orders)
  const { error: addrErr } = await supabase.from('order_addresses').insert({
    order_id: order.id,
    full_name: address.full_name,
    phone: address.phone,
    city: address.city,
    state: address.state,
    pincode: address.pincode,
    address_line: address.address_line,
  });
  if (addrErr) console.error('Order address error:', addrErr);

  return order;
}

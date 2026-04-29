import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { CartItem } from '../types/database';

export function useCart(userId: string | null) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCart = useCallback(async () => {
    if (!userId) { setItems([]); return; }
    setLoading(true);
    const { data, error } = await supabase
      .from('cart_items')
      .select('*, product:products(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) setError(error.message);
    else setItems(data ?? []);
    setLoading(false);
  }, [userId]);

  // Add item — upserts quantity if product already in cart
  const addItem = useCallback(async (productId: number, quantity = 1): Promise<boolean> => {
    if (!userId) return false;
    const existing = items.find((i) => i.product_id === productId);
    if (existing) return updateQuantity(existing.id, existing.quantity + quantity);

    const { data, error } = await supabase
      .from('cart_items')
      .insert({ user_id: userId, product_id: productId, quantity })
      .select('*, product:products(*)')
      .single();
    if (error) { setError(error.message); return false; }
    setItems((prev) => [data, ...prev]);
    return true;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, items]);

  const updateQuantity = useCallback(async (cartItemId: number, newQty: number): Promise<boolean> => {
    if (!userId) return false;
    if (newQty < 1) return removeItem(cartItemId);
    setItems((prev) => prev.map((i) => (i.id === cartItemId ? { ...i, quantity: newQty } : i)));
    const { error } = await supabase
      .from('cart_items')
      .update({ quantity: newQty })
      .eq('id', cartItemId)
      .eq('user_id', userId);
    if (error) { await fetchCart(); setError(error.message); return false; }
    return true;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, fetchCart]);

  const removeItem = useCallback(async (cartItemId: number): Promise<boolean> => {
    if (!userId) return false;
    setItems((prev) => prev.filter((i) => i.id !== cartItemId));
    const { error } = await supabase
      .from('cart_items').delete().eq('id', cartItemId).eq('user_id', userId);
    if (error) { await fetchCart(); setError(error.message); return false; }
    return true;
  }, [userId, fetchCart]);

  const clearCart = useCallback(async (): Promise<boolean> => {
    if (!userId) return false;
    setItems([]);
    const { error } = await supabase.from('cart_items').delete().eq('user_id', userId);
    if (error) { await fetchCart(); return false; }
    return true;
  }, [userId, fetchCart]);

  const isInCart = useCallback((productId: number) =>
    items.some((i) => i.product_id === productId), [items]);

  const subtotal = items.reduce((s, i) => s + (i.product?.price ?? 0) * i.quantity, 0);
  const itemCount = items.reduce((s, i) => s + i.quantity, 0);

  useEffect(() => { fetchCart(); }, [fetchCart]);

  // Real-time sync across tabs/devices
  useEffect(() => {
    if (!userId) return;
    const channel = supabase
      .channel(`cart:${userId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'cart_items', filter: `user_id=eq.${userId}` }, fetchCart)
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [userId, fetchCart]);

  return { items, loading, error, addItem, removeItem, updateQuantity, clearCart, isInCart, subtotal, itemCount, refetch: fetchCart };
}

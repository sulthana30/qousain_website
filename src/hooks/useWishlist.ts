import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { WishlistItem } from '../types/database';

// ─── CHANGE THIS if your Supabase table has a different name ─────────────────
// Check: Supabase Dashboard → Table Editor → exact table name
// Common names: 'wishlist', 'wishlists', 'user_wishlist'
const WISHLIST_TABLE = 'wishlist';
// ─────────────────────────────────────────────────────────────────────────────

export function useWishlist(userId: string | null) {
  const [items, setItems] = useState<WishlistItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchWishlist = useCallback(async () => {
    if (!userId) { setItems([]); return; }
    setLoading(true);
    setError(null);
    const { data, error: fetchErr } = await supabase
      .from(WISHLIST_TABLE)
      .select('*, product:products(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (fetchErr) {
      // "relation does not exist" → wrong table name in WISHLIST_TABLE above
      // "row-level security" → RLS policy blocking reads in Supabase
      console.error('[Wishlist] Fetch error:', fetchErr.message, fetchErr.hint);
      setError(fetchErr.message);
    } else {
      setItems(data ?? []);
    }
    setLoading(false);
  }, [userId]);

  const addItem = useCallback(async (productId: number): Promise<boolean> => {
    if (!userId) {
      console.warn('[Wishlist] Not logged in');
      return false;
    }
    if (items.some((i) => i.product_id === productId)) return true;

    const { data, error: insertErr } = await supabase
      .from(WISHLIST_TABLE)
      .insert({ user_id: userId, product_id: productId })
      .select('*, product:products(*)')
      .single();

    if (insertErr) {
      // "row-level security" → add INSERT policy in Supabase for authenticated users
      console.error('[Wishlist] Insert error:', insertErr.message, insertErr.hint);
      setError(insertErr.message);
      return false;
    }
    setItems((prev) => [data, ...prev]);
    return true;
  }, [userId, items]);

  const removeItem = useCallback(async (productId: number): Promise<boolean> => {
    if (!userId) return false;
    setItems((prev) => prev.filter((i) => i.product_id !== productId));
    const { error: deleteErr } = await supabase
      .from(WISHLIST_TABLE)
      .delete()
      .eq('user_id', userId)
      .eq('product_id', productId);
    if (deleteErr) {
      console.error('[Wishlist] Delete error:', deleteErr.message);
      await fetchWishlist();
      setError(deleteErr.message);
      return false;
    }
    return true;
  }, [userId, fetchWishlist]);

  const toggleItem = useCallback(async (productId: number): Promise<boolean> => {
    const alreadyIn = items.some((i) => i.product_id === productId);
    return alreadyIn ? removeItem(productId) : addItem(productId);
  }, [items, addItem, removeItem]);

  const isInWishlist = useCallback((productId: number) =>
    items.some((i) => i.product_id === productId), [items]);

  useEffect(() => { fetchWishlist(); }, [fetchWishlist]);

  useEffect(() => {
    if (!userId) return;
    const channel = supabase
      .channel(`wishlist:${userId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: WISHLIST_TABLE, filter: `user_id=eq.${userId}` }, () => fetchWishlist())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [userId, fetchWishlist]);

  return { items, loading, error, addItem, removeItem, toggleItem, isInWishlist, count: items.length, refetch: fetchWishlist };
}
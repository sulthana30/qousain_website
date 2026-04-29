import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { Address } from '../types/database';

export type AddressFormData = Omit<Address, 'id' | 'user_id' | 'created_at'>;

export function useAddresses(userId: string | null) {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const fetchAddresses = useCallback(async () => {
    if (!userId) { setAddresses([]); return; }
    setLoading(true);
    const { data, error } = await supabase
      .from('addresses')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) setError(error.message);
    else {
      setAddresses(data ?? []);
      // Auto-select first address if none selected yet
      if (data && data.length > 0 && !selectedId) setSelectedId(data[0].id);
    }
    setLoading(false);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const addAddress = useCallback(async (form: AddressFormData): Promise<Address | null> => {
    if (!userId) return null;
    const { data, error } = await supabase
      .from('addresses')
      .insert({ ...form, user_id: userId })
      .select()
      .single();
    if (error) { setError(error.message); return null; }
    setAddresses((prev) => [data, ...prev]);
    setSelectedId(data.id);
    return data;
  }, [userId]);

  const updateAddress = useCallback(async (id: number, form: Partial<AddressFormData>): Promise<boolean> => {
    if (!userId) return false;
    setAddresses((prev) => prev.map((a) => (a.id === id ? { ...a, ...form } : a)));
    const { error } = await supabase.from('addresses').update(form).eq('id', id).eq('user_id', userId);
    if (error) { await fetchAddresses(); setError(error.message); return false; }
    return true;
  }, [userId, fetchAddresses]);

  const deleteAddress = useCallback(async (id: number): Promise<boolean> => {
    if (!userId) return false;
    const remaining = addresses.filter((a) => a.id !== id);
    setAddresses(remaining);
    if (selectedId === id) setSelectedId(remaining[0]?.id ?? null);
    const { error } = await supabase.from('addresses').delete().eq('id', id).eq('user_id', userId);
    if (error) { await fetchAddresses(); setError(error.message); return false; }
    return true;
  }, [userId, addresses, selectedId, fetchAddresses]);

  const selectedAddress = addresses.find((a) => a.id === selectedId) ?? null;

  useEffect(() => { fetchAddresses(); }, [fetchAddresses]);

  return { addresses, loading, error, addAddress, updateAddress, deleteAddress, selectedId, setSelectedId, selectedAddress, refetch: fetchAddresses };
}

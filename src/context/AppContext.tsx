import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

interface AppContextType {
  user: User | null;
  authLoading: boolean;
  cart: ReturnType<typeof useCart>;
  wishlist: ReturnType<typeof useWishlist>;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null);
      setAuthLoading(false);
    });

    // Listen for auth changes (login, logout, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const cart = useCart(user?.id ?? null);
  const wishlist = useWishlist(user?.id ?? null);

  return (
    <AppContext.Provider value={{ user, authLoading, cart, wishlist }}>
      {children}
    </AppContext.Provider>
  );
}

// Convenience hook
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

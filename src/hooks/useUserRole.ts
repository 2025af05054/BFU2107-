import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

export type UserRole = 'admin' | 'supplier' | 'customer';
const priority: UserRole[] = ['admin', 'supplier', 'customer'];

export const useUserRole = () => {
  const { user } = useAuth();
  const [result, setResult] = useState<{ account: typeof user; role: UserRole | null } | null>(null);

  useEffect(() => {
    setResult(null);
    if (!user || user.is_anonymous) return;

    let active = true;
    const fetchUserRole = async () => {
      let role: UserRole | null = null;
      try {
        const { data, error } = await supabase
          .from('user_roles')
          .select('role')
          .eq('user_id', user.id);
        if (error) throw error;
        role = priority.find(candidate => data?.some(row => row.role === candidate)) ?? null;
      } catch (error) {
        console.error('Error fetching user role:', error);
      }
      if (active) setResult({ account: user, role });
    };

    void fetchUserRole();
    return () => { active = false; };
  }, [user]);

  // Never render a previous account's privileges while the new lookup runs.
  const loading = !!user && !user.is_anonymous && result?.account !== user;
  const role = user && !user.is_anonymous && result?.account === user ? result.role : null;
  const hasRole = (requiredRole: UserRole) => role === requiredRole;

  return {
    role,
    loading,
    hasRole,
    isAdmin: () => hasRole('admin'),
    isSupplier: () => hasRole('supplier'),
    isCustomer: () => hasRole('customer'),
  };
};

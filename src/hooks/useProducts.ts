import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface SupplierProduct {
  id: string;
  name: string;
  description: string;
  // The only price customers ever see. Suppliers also keep a private floor
  // price for their own negotiation reference, but that never reaches this
  // customer-facing hook.
  price: number;
  category: string;
  images: string[];
  supplier_name?: string;
  stock_available?: number | null;
  supplier_id: string;
  created_at: string;
  supplier: {
    company_name: string;
    contact_info: any;
  };
}

interface ProductsResponse {
  products: SupplierProduct[];
  total: number;
}

// Use the Supabase URL from environment
const SUPABASE_URL = "https://fbgioxhbuullokzmqwqn.supabase.co";

export const useProducts = () => {
  return useQuery<ProductsResponse>({
    queryKey: ['products'],
    queryFn: async () => {
      // Use the public products API endpoint
      const response = await fetch(`${SUPABASE_URL}/functions/v1/products`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (updated from cacheTime)
  });
};

// Alternative hook using direct Supabase client (for authenticated requests)
export const useProductsDirect = () => {
  return useQuery<SupplierProduct[]>({
    queryKey: ['products-direct'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('supplier_products')
        .select(`
          id,
          name,
          description,
          price,
          category,
          images,
          supplier_name,
          stock_available,
          supplier_id,
          created_at,
          suppliers(
            company_name,
            contact_info
          )
        `)
        .eq('status', 'approved')
        .order('created_at', { ascending: false });

      if (error) throw error;

      return data?.map(product => ({
        id: product.id,
        name: product.name,
        description: product.description || '',
        price: product.price || 0,
        category: product.category || 'Uncategorized',
        images: product.images || [],
        supplier_id: product.supplier_id,
        stock_available: product.stock_available,
        created_at: product.created_at,
        supplier: {
          company_name: product.suppliers?.company_name || product.supplier_name || 'Unknown Supplier',
          contact_info: product.suppliers?.contact_info || {}
        }
      })) || [];
    },
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};
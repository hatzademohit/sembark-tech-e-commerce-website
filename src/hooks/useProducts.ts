import { useState, useEffect } from 'react';
import { getProducts, type GetProductsParams } from '../api/products.api';
import type { Product } from '../types';

interface UseProductsReturn {
  data: Product[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useProducts(params: GetProductsParams): UseProductsReturn {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let cancelled = false;

    async function fetchProducts() {
      setLoading(true);
      setError(null);
      try {
        const products = await getProducts(params);
        if (!cancelled) {
          setData(products);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch products');
          setData([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    params.categoryId?.join(','),
    params.price_min,
    params.price_max,
    params.sort,
    params.offset,
    params.limit,
    retryCount,
  ]);

  const refetch = () => setRetryCount((c) => c + 1);

  return { data, loading, error, refetch };
}

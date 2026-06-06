import { useState, useEffect } from 'react';
import { getProductById } from '../api/products.api';
import type { Product } from '../types';

interface UseProductDetailReturn {
  data: Product | null;
  loading: boolean;
  error: string | null;
}

export function useProductDetail(id: number | undefined): UseProductDetailReturn {
  const [data, setData] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id === undefined) {
      setLoading(false);
      setError('Invalid product ID');
      return;
    }

    const productId = id;
    let cancelled = false;

    async function fetchProduct() {
      setLoading(true);
      setError(null);
      try {
        const product = await getProductById(productId);
        if (!cancelled) {
          setData(product);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to fetch product');
          setData(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  return { data, loading, error };
}

import { useSQLiteContext } from 'expo-sqlite';
import { useCallback, useEffect, useState } from 'react';

import { STRINGS } from '@/constants/strings';
import type { Product } from '@/types/product';

import { fetchAndCacheProducts, readProductsFromCache } from '../products-repository';

export function useProducts() {
  const db = useSQLiteContext();

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Pull-to-refresh: always goes to the network.
  const refresh = useCallback(async () => {
    setIsRefreshing(true);
    setError(null);
    try {
      setProducts(await fetchAndCacheProducts(db));
    } catch {
      setError(STRINGS.loadError);
    } finally {
      setIsRefreshing(false);
    }
  }, [db]);

  // First load: show the cache straight away, then update from the network.
  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const cached = await readProductsFromCache(db);
        if (active && cached.length > 0) {
          setProducts(cached);
          setIsLoading(false); // we have something to show already
        }

        const fresh = await fetchAndCacheProducts(db);
        if (active) setProducts(fresh);
      } catch {
        if (active) setError(STRINGS.loadError);
      } finally {
        if (active) setIsLoading(false);
      }
    }

    load();

    return () => {
      active = false;
    };
  }, [db]);

  return { products, isLoading, isRefreshing, error, refresh };
}
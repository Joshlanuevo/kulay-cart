import type { SQLiteDatabase } from 'expo-sqlite';

import type { Product } from '@/types/product';

import { fetchProducts } from './api/products-api';
import { getCachedProducts, saveProducts } from './db/products-dao';

/** Read whatever we saved last time. Fast, works offline. */
export async function readProductsFromCache(db: SQLiteDatabase): Promise<Product[]> {
  return getCachedProducts(db);
}

/** Hit the network, then overwrite the cache with what came back. */
export async function fetchAndCacheProducts(db: SQLiteDatabase): Promise<Product[]> {
  const fresh = await fetchProducts();
  await saveProducts(db, fresh);
  return fresh;
}
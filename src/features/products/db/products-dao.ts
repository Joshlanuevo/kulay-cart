import type { SQLiteDatabase } from 'expo-sqlite';

import type { Product } from '@/types/product';

// The shape SQLite gives back - snake_case columns, not our Product type.
interface ProductRow {
  id: string;
  product_name: string;
  description: string;
  price: number;
}

function toProduct(row: ProductRow): Product {
  return {
    id: row.id,
    productName: row.product_name,
    description: row.description,
    price: row.price,
  };
}

export async function getCachedProducts(db: SQLiteDatabase): Promise<Product[]> {
  const rows = await db.getAllAsync<ProductRow>('SELECT * FROM products ORDER BY rowid');
  return rows.map(toProduct);
}

export async function saveProducts(db: SQLiteDatabase, products: Product[]): Promise<void> {
  await db.withTransactionAsync(async () => {
    // Replace the whole cache so deleted products disappear too.
    await db.runAsync('DELETE FROM products');

    for (const product of products) {
      await db.runAsync(
        `INSERT INTO products (id, product_name, description, price)
         VALUES ($id, $productName, $description, $price)`,
        {
          $id: product.id,
          $productName: product.productName,
          $description: product.description,
          $price: product.price,
        },
      );
    }
  });
}

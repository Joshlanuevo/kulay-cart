import { Stack } from 'expo-router';
import { SQLiteProvider } from 'expo-sqlite';
import '../../global.css';

import { CartBadge } from '@/components/cart-badge';
import { STRINGS } from '@/constants/strings';
import { CartProvider } from '@/context/cart-context';
import { DATABASE_NAME, migrateDbIfNeeded } from '@/lib/db';

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName={DATABASE_NAME} onInit={migrateDbIfNeeded}>
      <CartProvider>
        <Stack>
          <Stack.Screen
            name="index"
            options={{
              title: STRINGS.menuTitle,
              headerRight: () => <CartBadge />,
            }}
          />
          <Stack.Screen name="cart" options={{ title: STRINGS.cartTitle }} />
        </Stack>
      </CartProvider>
    </SQLiteProvider>
  );
}

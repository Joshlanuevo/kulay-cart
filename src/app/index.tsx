import { ActivityIndicator, FlatList, RefreshControl, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/product-card';
import { COLORS } from '@/constants/colors';
import { STRINGS } from '@/constants/strings';
import { useProducts } from '@/features/products/hooks/use-products';

export default function MenuScreen() {
  const insets = useSafeAreaInsets();
  const { products, isLoading, isRefreshing, error, refresh } = useProducts();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-brand-light">
        <ActivityIndicator size="large" color={COLORS.brand} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-brand-light">
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerClassName="grow p-4 gap-3"
        contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={refresh}
            tintColor={COLORS.brand}
            colors={[COLORS.brand]}
          />
        }
        ListEmptyComponent={
          <View className="flex-1 items-center justify-center p-8">
            <Text className="text-center text-lg text-gray-500">
              {error ?? STRINGS.emptyMenu}
            </Text>
          </View>
        }
      />
    </View>
  );
}
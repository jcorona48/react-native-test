import { useProductStore } from '@/stores/product.store';
import { useEffect } from 'react';
import { Link } from 'expo-router';
import { View, Text, ScrollView } from 'react-native';

export const ListProductPage = () => {
  const { fetchProducts, products } = useProductStore();

  useEffect(() => {
    if (products.length !== 0) return;
    fetchProducts();
  }, [fetchProducts, products]);

  return (
    <ScrollView className="mt-14 flex-1">
      <Text className="mb-4 text-center text-2xl font-bold">Product List</Text>
      <View className="flex-1 items-center gap-4 px-4 pb-10">
        {products.map((product) => (
          <Link
            key={product.id}
            href={{
              pathname: '/products/edit/[id]',
              params: { id: product.id },
            }}>
            <View className="mb-4 w-full rounded border p-4">
              <Text className="text-xl font-semibold">{product.name}</Text>
              <Text className="text-lg text-gray-700">${product.price.toFixed(2)}</Text>
              <Text className="text-gray-600">{product.description}</Text>
            </View>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
};

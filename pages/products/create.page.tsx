import { View, Text } from 'react-native';
import { ProductForm } from '@/components/ProductForm';

export const CreateProductPage = () => {
  return (
    <View className="mt-14 flex-1 items-center">
      <Text className="mb-4 text-2xl font-bold">Create Product</Text>

      <ProductForm />
    </View>
  );
};

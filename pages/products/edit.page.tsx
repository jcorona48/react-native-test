import { useProductStore } from '@/stores/product.store';
import { View, Text, TextInput } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/Button';
import { useMemo } from 'react';
import { useGlobalSearchParams, router } from 'expo-router';
import { Product } from '@/services/product.service';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  price: z.number().min(1, 'Price must be a positive number'),
  description: z.string().min(1, 'Description is required'),
});

export const EditProductPage = () => {
  const { updateProduct, products } = useProductStore();
  const { id } = useGlobalSearchParams<{ id: string }>();
  const product = useMemo(() => {
    return products.find((prod) => prod.id === Number(id));
  }, [products, id]) as Product;
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: product.name,
      price: product.price,
      description: product.description,
    },
  });

  const onSubmit = async (data: z.infer<typeof schema>) => {
    await updateProduct({
      id: product.id,
      ...data,
    });
    router.back();
  };

  return (
    <View className="mt-14 flex-1 items-center">
      <Text className="mb-4 text-2xl font-bold">Edit Product</Text>
      <Controller
        control={control}
        name="name"
        render={({ field: { onChange, onBlur, value } }) => (
          <View className="mb-4 w-11/12">
            <TextInput
              className="rounded border p-2"
              placeholder="Name"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
            {errors.name && <Text className="text-red-500">{errors.name.message}</Text>}
          </View>
        )}
      />
      <Controller
        control={control}
        name="price"
        render={({ field: { onChange, onBlur, value } }) => (
          <View className="mb-4 w-11/12">
            <TextInput
              className="rounded border p-2"
              placeholder="Price"
              keyboardType="numeric"
              onBlur={onBlur}
              onChangeText={(text) => {
                try {
                  console.log('Parsing price:', text);
                  onChange(parseFloat(text) || 0);
                } catch {
                  console.log('Failed to parse price, setting to 0');
                  onChange(0);
                }
              }}
              value={value.toString()}
            />
            {errors.price && <Text className="text-red-500">{errors.price.message}</Text>}
          </View>
        )}
      />
      <Controller
        control={control}
        name="description"
        render={({ field: { onChange, onBlur, value } }) => (
          <View className="mb-4 w-11/12">
            <TextInput
              className="rounded border p-2"
              placeholder="Description"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value}
            />
            {errors.description && (
              <Text className="text-red-500">{errors.description.message}</Text>
            )}
          </View>
        )}
      />
      <Button title="Edit Product" className="max-w-60" onPress={handleSubmit(onSubmit)} />
    </View>
  );
};

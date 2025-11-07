import { Button } from '@/components/Button';
import { useProductStore } from '@/stores/product.store';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Text, TextInput, View } from 'react-native';
import { z } from 'zod';
import { cn } from '@/utils/tailwind.utils';

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  price: z.coerce.number().min(1, 'Price must be a positive number'),
  description: z.string().min(1, 'Description is required'),
});

const invalidClassNameInput = 'text-red-500 border-red-500';
const validClassNameFields = 'text-green-500 border-green-500';

export const ProductForm = () => {
  const { createProduct } = useProductStore();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, dirtyFields },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      price: 0,
      description: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof schema>) => {
    await createProduct(data);
    reset();
  };

  return (
    <View className="w-full flex-1 items-center">
      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <View className="mb-4 w-11/12">
            <TextInput
              className={cn(
                'rounded-xl border p-4 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200',
                errors.name && invalidClassNameInput
              )}
              placeholder="Name"
              {...field}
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
              className="rounded-xl border p-4 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              placeholder="Price"
              keyboardType="numeric"
              onBlur={onBlur}
              onChangeText={onChange}
              value={value as string}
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
              className="rounded-xl border p-4 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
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
      <Button title="Create Product" className="max-w-60" onPress={handleSubmit(onSubmit)} />
    </View>
  );
};

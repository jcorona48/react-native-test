import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { OptionMenuButton } from '@/components/OptionMenu';
import { useNavigation, type Href } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';

type MenuOption = {
  title: string;
  href: Href;
  icon: keyof typeof FontAwesome.glyphMap;
};

const MenuOptions: MenuOption[] = [
  { title: 'Add Product', href: '/products/create', icon: 'plus' },
  { title: 'List Products', href: '/products/list', icon: 'list' },
];

export const ProductPage = () => {
  return (
    <View className="flex-1 items-center justify-center gap-4">
      {MenuOptions.map((option, index) => (
        <OptionMenuButton key={`option-${index}`} href={option.href}>
          <FontAwesome name={option.icon} size={60} color="white" />
        </OptionMenuButton>
      ))}
    </View>
  );
};

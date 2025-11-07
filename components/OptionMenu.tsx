import { forwardRef } from 'react';
import { Text, View } from 'react-native';
import { Link, LinkProps } from 'expo-router';
import { type Href } from 'expo-router';
type OptionMenuButtonProps = {
  title?: string;
  href: Href;
} & LinkProps;

export const OptionMenuButton = forwardRef<View, OptionMenuButtonProps>(
  ({ title, children, href, ...touchableProps }, ref) => {
    return (
      <Link href={href} className="items-center justify-center" {...touchableProps}>
        <View ref={ref} className={`${styles.button} ${touchableProps.className} `}>
          {title && <Text className={styles.buttonText}>{title}</Text>}
          {children}
        </View>
      </Link>
    );
  }
);

OptionMenuButton.displayName = 'OptionMenuButton';

const styles = {
  button:
    'items-center bg-indigo-500 rounded-[28px] shadow-md p-4 w-[200px] h-[200px] aspect-square justify-center',
  buttonText: 'text-white text-lg font-semibold text-center',
};

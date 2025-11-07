import { View, Text, StyleSheet } from 'react-native';
import { Button } from '@/components/Button';

export const SettingsPage = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home Page</Text>
      <Button title="Go to Details" onPress={() => {}} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

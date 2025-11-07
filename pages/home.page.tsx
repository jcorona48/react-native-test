import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button } from '@/components/Button';
import { useRickStore } from '@/stores/rick.store';

export const HomePage = () => {
  const { characters, fetchAllCharacters, setCharacters } = useRickStore((state) => state);

  const handleRemoveCharacters = () => {
    setCharacters([]);
  };
  return (
    <View className="flex-1 pt-10">
      <Text style={styles.title}>Home Page</Text>
      <ScrollView>
        <View className="p-4">
          {characters.map((character) => (
            <View key={character.id} style={{ marginTop: 10 }}>
              <Text>{character.name}</Text>
              <Text>${character.status}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
      {characters.length === 0 ? (
        <Button title="Fetch Characters" onPress={fetchAllCharacters} />
      ) : (
        <Button title="Remove Characters" onPress={handleRemoveCharacters} />
      )}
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

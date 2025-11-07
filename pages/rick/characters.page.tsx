import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Button } from '@/components/Button';
import { useRickStore } from '@/stores/rick.store';
import { Image } from 'expo-image';
import { Link } from 'expo-router';

const placeholderImage = 'https://via.placeholder.com/150';

export const RickPage = () => {
  const { characters, fetchAllCharacters, setCharacters } = useRickStore((state) => state);
  const handleRemoveCharacters = () => {
    setCharacters([]);
  };
  return (
    <View className="mt-14 flex-1">
      <Text style={styles.title}>Rick & Morty Page</Text>
      <ScrollView>
        <View className="p-4">
          {characters.map((character) => (
            <Link href={`/rick/${character.id}`} key={character.id}>
              <View className="flex-row items-center gap-4">
                <Image
                  source={{ uri: character.image || placeholderImage }}
                  style={styles.image}
                  contentFit="cover"
                />
                <View>
                  <Text className="text-red-500">Name: {character.name}</Text>
                  <Text>Status: {character.status}</Text>
                  <Text>Species: {character.species}</Text>
                </View>
              </View>
            </Link>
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
  image: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
});

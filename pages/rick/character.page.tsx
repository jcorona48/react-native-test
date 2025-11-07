import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRickStore } from '@/stores/rick.store';
import { Image } from 'expo-image';
import { Link, useGlobalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { Character } from '@/services/rick.service';

const placeholderImage = 'https://via.placeholder.com/150';

export const CharacterPage = () => {
  const { characters } = useRickStore((state) => state);
  const { id } = useGlobalSearchParams<{ id: string }>();
  const character = useMemo(() => {
    return characters.find((char) => char.id === Number(id));
  }, [characters, id]) as Character;
  return (
    <View className="mt-14 flex-1">
      <Text style={styles.title}>Rick & Morty Page</Text>
      <ScrollView>
        <View className="p-4">
          <Link href={`/rick/${character.id}`} key={character.id}>
            <View className="items-center gap-4">
              <Image
                source={{ uri: character.image || placeholderImage }}
                style={styles.image}
                contentFit="cover"
              />
              <View>
                <Text className="text-red-500">Name: {character.name}</Text>
                <Text>Status: {character.status}</Text>
                <Text>Species: {character.species}</Text>
                <Text>Gender: {character.gender}</Text>
                <Text>Origin: {character.origin.name}</Text>
                <Text>Location: {character.location.name}</Text>
                {character.episode.length > 0 && (
                  <View className="flex-col">
                    <Text>Episodes:</Text>
                    {character.episode.map((ep, index) => (
                      <Text key={index} className="text-wrap">
                        {ep}
                      </Text>
                    ))}
                  </View>
                )}
              </View>
            </View>
          </Link>
        </View>
      </ScrollView>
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

import { RickService, type Character } from '@/services/rick.service';
import { create } from 'zustand';

export type RickState = {
  characters: Character[];
  setCharacters: (characters: Character[]) => void;
  fetchAllCharacters: () => Promise<Character[]>;
  fetchCharacterById: (id: number) => Promise<Character>;
};

export const useRickStore = create<RickState>((set) => {
  const rickService = new RickService();

  return {
    characters: [],
    fetchAllCharacters: async () => {
      const response = await rickService.getAllCharacters();
      const characters: Character[] = response.results;
      set({ characters });
      return characters;
    },
    fetchCharacterById: async (id: number) => {
      const character: Character = await rickService.getCharacter(id);
      return character;
    },
    setCharacters: (characters: Character[]) => set({ characters }),
  };
});

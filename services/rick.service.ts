import { ApiService } from './api.service';

export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  type: string;
  gender: string;
  origin: {
    name: string;
    url: string;
  };
  location: {
    name: string;
    url: string;
  };
  image: string;
  episode: string[];
  url: string;
  created: string;
};

export class RickService extends ApiService {
  constructor() {
    super({
      baseURL: 'https://rickandmortyapi.com/api',
    });
  }

  public async getCharacter(id: number) {
    return this.get<Character>(`/character/${id}`);
  }

  public async getAllCharacters() {
    return this.get<{ results: Character[] }>('/character');
  }
}

import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private readonly cache: Cache;

  constructor(cacheInterval = 5 * 60 * 1000) {
    this.cache = new Cache(cacheInterval);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const endpoint = pageURL ?? `${PokeAPI.baseURL}/location-area?offset=0&limit=20`;
    const cached = this.cache.get<ShallowLocations>(endpoint);
    if (cached) {
      return cached.val;
    }

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Failed to fetch locations: ${response.status}`);
    }

    const data = (await response.json()) as ShallowLocations;
    this.cache.add(endpoint, data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const endpoint = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<Location>(endpoint);
    if (cached) {
      return cached.val;
    }

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Failed to fetch location ${locationName}: ${response.status}`);
    }

    const data = (await response.json()) as Location;
    this.cache.add(endpoint, data);
    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const endpoint = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cached = this.cache.get<Pokemon>(endpoint);
    if (cached) {
      return cached.val;
    }

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Failed to fetch pokemon ${pokemonName}: ${response.status}`);
    }

    const data = (await response.json()) as Pokemon;
    this.cache.add(endpoint, data);
    return data;
  }
}

export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{
    name: string;
    url: string;
  }>;
};

export type Location = {
  id: number;
  name: string;
  game_index: number;
  encounter_method_rates: Array<{
    encounter_method: {
      name: string;
      url: string;
    };
    version_details: Array<{
      rate: number;
      version: {
        name: string;
        url: string;
      };
    }>;
  }>;
  location: {
    name: string;
    url: string;
  };
  names: Array<{
    name: string;
    language: {
      name: string;
      url: string;
    };
  }>;
  pokemon_encounters: Array<{
    pokemon: {
      name: string;
      url: string;
    };
    version_details: Array<{
      version: {
        name: string;
        url: string;
      };
      max_chance: number;
      encounter_details: Array<{
        min_level: number;
        max_level: number;
        condition_values: Array<{
          name: string;
          url: string;
        }>;
        chance: number;
        method: {
          name: string;
          url: string;
        };
      }>;
    }>;
  }>;
}

export type Pokemon = {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  stats: Array<{
    base_stat: number;
    effort: number;
    stat: {
      name: string;
      url: string;
    };
  }>;
  types: Array<{
    slot: number;
    type: {
      name: string;
      url: string;
    };
  }>;
};

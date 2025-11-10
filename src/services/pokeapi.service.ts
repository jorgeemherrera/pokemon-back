import {
  PaginationParams,
  PokemonBase,
  PokemonDetail,
} from "@interfaces/pokemon.interface";
import axios from "axios";

const API_URL = process.env.POKEAPI_URL || "https://pokeapi.co/api/v2";
let allPokemonsCache: PokemonBase[] | null = null;

export const getPokemons = async (params: PaginationParams) => {
  const { limit = 20, offset = 0, sort = "number" } = params;

  if (sort === "number") {
    const { data } = await axios.get(
      `${API_URL}/pokemon?limit=${limit}&offset=${offset}`
    );

    const results = await Promise.all(
      data.results.map(async (pokemon: PokemonBase) => {
        const response = await axios.get(pokemon.url);
        const detail = response.data;

        return {
          id: detail.id,
          name: detail.name,
          image: detail.sprites.other["official-artwork"].front_default,
        } as PokemonDetail;
      })
    );

    return {
      count: data.count,
      next: data.next,
      previous: data.previous,
      results,
    };
  }

  if (!allPokemonsCache) {
    const { data } = await axios.get(`${API_URL}/pokemon?limit=10000&offset=0`);
    allPokemonsCache = data.results;
  }

  const sortedByName = [...allPokemonsCache!].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  const total = sortedByName.length;
  const pageItems = sortedByName.slice(offset, offset + limit);

  const baseUrl = `http://localhost:3000/api/pokemons?sort=name&limit=${limit}`;
  const nextOffset = offset + limit;
  const prevOffset = offset - limit;

  const next = nextOffset < total ? `${baseUrl}&offset=${nextOffset}` : null;
  const previous = prevOffset >= 0 ? `${baseUrl}&offset=${prevOffset}` : null;

  const results = await Promise.all(
    pageItems.map(async (pokemon: PokemonBase) => {
      const response = await axios.get(pokemon.url);
      const detail = response.data;

      return {
        id: detail.id,
        name: detail.name,
        image: detail.sprites.other["official-artwork"].front_default,
      } as PokemonDetail;
    })
  );

  return {
    count: total,
    next,
    previous,
    results,
  };
};

export const getPokemonById = async (id: number) => {
  const { data } = await axios.get(`${API_URL}/pokemon/${id}`);
  const species = await axios.get(data.species.url);

  return {
    id: data.id,
    name: data.name,
    image: data.sprites.other["official-artwork"].front_default,
    types: data.types.map((t: any) => t.type.name),
    weight: `${(data.weight / 10).toFixed(1)} kg`,
    height: `${(data.height / 10).toFixed(1)} m`,
    abilities: data.abilities.map((a: any) => a.ability.name),
    description:
      species.data.flavor_text_entries
        .find((entry: any) => entry.language.name === "en")
        ?.flavor_text.replace(/\f/g, " ") || "No description available.",
    stats: {
      hp: data.stats[0].base_stat,
      attack: data.stats[1].base_stat,
      defense: data.stats[2].base_stat,
      specialAttack: data.stats[3].base_stat,
      specialDefense: data.stats[4].base_stat,
      speed: data.stats[5].base_stat,
    },
  };
};

export const getPokemonBySearch = async (search: string) => {
  try {
    const request = `${API_URL}/pokemon/${search.toLowerCase()}`;
    const response = await axios.get(request);
    const detail = response.data;

    const pokemon: PokemonDetail = {
      id: detail.id,
      name: detail.name,
      image: detail.sprites.other["official-artwork"].front_default,
    };

    return {
      count: 1,
      next: null,
      previous: null,
      results: [pokemon],
    };
  } catch (error) {
    console.error("Error fetching Pokémon:", error);
    return {
      count: 0,
      next: null,
      previous: null,
      results: [],
    };
  }
};

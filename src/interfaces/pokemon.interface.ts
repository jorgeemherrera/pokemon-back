export interface PaginationParams {
  limit: number;
  offset: number;
  sort: string;
}

export interface PokemonBase {
  url: string;
  name: string;
}

export interface PokemonDetail {
  id: string;
  name: string;
  image: string;
}

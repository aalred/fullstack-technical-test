import { Pokemon } from "./pokemons.entity";

export interface GetPokemonsParams {
  limit?: number;
  page?: number;
  search?: string;
}

export interface GetPokemonsResponseDto {
  total: number;
  limit: number;
  page: number;
  totalPages: number;
  pokemons: Pokemon[];
}

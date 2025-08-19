import api from "./config/api-instance";
import { GetPokemonsParams, GetPokemonsResponseDto } from "src/types/pokemons/pokemons.dto";

export async function getPokemonsService({
  limit,
  page,
  search,
}: GetPokemonsParams): Promise<GetPokemonsResponseDto> {
  const { data } = await api.get<GetPokemonsResponseDto>("/pokemons", {
    params: { limit, page, search },
  });
  return data;
}

export async function getPokemonPDFService(name: string): Promise<Blob> {
  const { data } = await api.get<Blob>(`/pokemons/${name}/pdf`, {
    responseType: "blob",
  });
  return data;
}

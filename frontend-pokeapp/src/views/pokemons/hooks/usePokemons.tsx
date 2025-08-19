import { useQuery, useMutation } from "@tanstack/react-query";
import {
  getPokemonsService,
  getPokemonPDFService,
} from "src/services/pokemons.service";

interface UseGetPokemonsParams {
  limit?: number;
  page?: number;
  search?: string;
}

export function useGetPokemons({ limit, page, search }: UseGetPokemonsParams) {
  return useQuery({
    queryKey: ["pokemons", { limit, page, search }],
    queryFn: () => getPokemonsService({ limit, page, search }),
    placeholderData: (previousData) => previousData,
  });
}

export function useGetPokemonPDF() {
  return useMutation({
    mutationFn: (name: string) => getPokemonPDFService(name),
  });
}

import PokemonsView from "src/views/pokemons/Pokemons.view";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "FullStack Test PokeApp - Pokedex" },
    {
      name: "description",
      content:
        "Explora la Pokédex y descubre información sobre cada Pokémon.",
    },
  ];
}

export default function Pokedex() {
  return <PokemonsView />;
}

import { Pokemon } from "src/types/pokemons/pokemons.entity";

interface PokemonListProps {
  pokemons: Pokemon[];
  onGeneratePdf: (pokemonName: string) => void;
  isGeneratingPdf: boolean;
}

export default function PokemonList({
  pokemons,
  onGeneratePdf,
  isGeneratingPdf,
}: PokemonListProps) {
  const getPokemonIdFromUrl = (url: string) => {
    const parts = url.split("/").filter(Boolean);
    return parts.pop();
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {pokemons.map((pokemon) => {
        const pokemonId = getPokemonIdFromUrl(pokemon.url);
        const imageUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemonId}.png`;

        return (
          <div
            key={pokemon.name}
            className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm flex flex-col items-center gap-2 text-center">
            <img
              src={imageUrl}
              alt={pokemon.name}
              className="w-24 h-24 object-contain"
              loading="lazy"
            />
            <span className="capitalize font-semibold text-lg">
              {pokemon.name}
            </span>
            <button
              onClick={() => onGeneratePdf(pokemon.name)}
              disabled={isGeneratingPdf}
              className="w-full mt-auto px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:bg-red-400">
              {isGeneratingPdf ? "..." : "PDF"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

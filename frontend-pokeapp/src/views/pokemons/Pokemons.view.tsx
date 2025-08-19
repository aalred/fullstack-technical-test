import { useState, type FormEvent } from "react";
import { useGetPokemons, useGetPokemonPDF } from "./hooks/usePokemons";
import PokemonFilters from "./components/PokemonFilters";
import PokemonList from "./components/PokemonList";
import Pagination from "./components/Pagination";
import TitleMain from "src/featured/TitleMain";

export default function PokemonsView() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);

  const {
    data: pokemonsData,
    isLoading: isLoadingPokemons,
    isError,
  } = useGetPokemons({
    limit,
    page,
    search: debouncedSearch,
  });

  const { mutate: generatePdf, isPending: isGeneratingPdf } =
    useGetPokemonPDF();

  const handleGeneratePdf = (pokemonName: string) => {
    generatePdf(pokemonName, {
      onSuccess: (pdfBlob) => {
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(pdfUrl, "_blank");
      },
      onError: () => {
        alert(
          "No se pudo generar el PDF para este Pokémon. Es posible que no tenga una imagen disponible."
        );
      },
    });
  };

  const handleLimitChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newLimit = Number(e.target.value);
    if (newLimit > 0 && newLimit <= 2000) {
      setLimit(newLimit);
      setPage(1);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDebouncedSearch(search);
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearch("");
    setDebouncedSearch("");
    setPage(1);
  };

  return (
    <main className="container mx-2 md:mx-auto px-2 py-4 md:p-8">
      <header className="mb-8">
        <TitleMain>Pokédex</TitleMain>
      </header>

      <PokemonFilters
        search={search}
        onSearchChange={setSearch}
        limit={limit}
        onLimitChange={handleLimitChange}
        onSubmit={handleSubmit}
        onClearSearch={handleClearSearch}
        debouncedSearch={debouncedSearch}
        isLoading={isLoadingPokemons}
        isGeneratingPdf={isGeneratingPdf}
      />

      {isLoadingPokemons && <p className="text-center">Cargando Pokémon...</p>}
      {isError && <p>Ocurrió un error al cargar los Pokémon.</p>}

      {pokemonsData && (
        <>
          <PokemonList
            pokemons={pokemonsData.pokemons}
            onGeneratePdf={handleGeneratePdf}
            isGeneratingPdf={isGeneratingPdf}
          />
          <Pagination
            currentPage={pokemonsData.page}
            totalPages={pokemonsData.totalPages}
            onPageChange={setPage}
            isLoading={isLoadingPokemons}
          />
        </>
      )}
    </main>
  );
}

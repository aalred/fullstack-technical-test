import { FormEvent } from "react";

interface PokemonFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  limit: number;
  onLimitChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onClearSearch: () => void;
  debouncedSearch: string;
  isLoading: boolean;
  isGeneratingPdf: boolean;
}

export default function PokemonFilters({
  search,
  onSearchChange,
  limit,
  onLimitChange,
  onSubmit,
  onClearSearch,
  debouncedSearch,
  isLoading,
  isGeneratingPdf,
}: PokemonFiltersProps) {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 p-4 bg-gray-50 rounded-lg border">
      <form
        onSubmit={onSubmit}
        className="flex-grow flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          placeholder="Buscar Pokémon..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="flex-grow p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-blue-400"
          disabled={isLoading || isGeneratingPdf}>
          {isLoading ? "Buscando..." : "Buscar"}
        </button>
        {debouncedSearch && (
          <button
            type="button"
            onClick={onClearSearch}
            className="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600 disabled:bg-gray-300"
            disabled={isLoading || isGeneratingPdf}>
            Limpiar
          </button>
        )}
      </form>
      <div className="flex items-center gap-2">
        <label htmlFor="limit-input" className="text-sm font-medium">
          Límite:
        </label>
        <input
          id="limit-input"
          type="number"
          value={limit??1}
          onChange={onLimitChange}
          className="w-24 p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          min="1"
          max="2000"
        />
      </div>
    </div>
  );
};

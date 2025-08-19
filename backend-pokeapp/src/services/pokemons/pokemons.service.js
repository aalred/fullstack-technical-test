const {
  validateAndParseParams,
} = require("../../utils/validate-params.utils.js");
const { getPokemonsAPI } = require("../api/pokeapi.js");
/**
 * Gets a paginated, filtered, and sorted list of Pokémon.
 * It fetches all Pokémon from the external API and then applies the filters in-memory.
 * @param {number} [limit=10] - The number of Pokémon per page. Defaults to 10.
 * @param {number} [page=1] - The current page number. Defaults to 1.
 * @param {string} [search=""] - A search term to filter Pokémon by name (partial, case-insensitive match).
 * @returns {Promise<{total: number, limit: number, page: number, totalPages: number, pokemons: {name: string, url: string}[]}>} The paginated list of Pokémon.
 */
async function getPokemonsService(limit = 10, page = 1, search = "") {
  const { numLimit, numPage, searchTerm } = validateAndParseParams(
    limit,
    page,
    search
  );
  try {
    const { results: allPokemons } = await getPokemonsAPI();

    const filteredPokemons = searchTerm
      ? allPokemons.filter((pokemon) =>
          pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : allPokemons;

    filteredPokemons.sort((a, b) => a.name.localeCompare(b.name));

    const total = filteredPokemons.length;
    const totalPages = Math.ceil(total / numLimit);
    const offset = (numPage - 1) * numLimit;

    const paginatedPokemons = filteredPokemons.slice(offset, offset + numLimit);

    return {
      total,
      limit: numLimit,
      page: numPage,
      totalPages,
      pokemons: paginatedPokemons,
    };
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getPokemonsService,
};

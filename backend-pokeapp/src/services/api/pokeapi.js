/**
 * Gets a list of Pokémon from the PokeAPI.
 * @param {number} [limit=2000] - The number of Pokémon to fetch.
 * @param {number} [offset=0] - The offset for pagination.
 * @returns {Promise<{count: number, results: {name: string, url: string}[]}>} The list of Pokémon.
 */
async function getPokemonsAPI(limit = 2000, offset = 0) {
  try {
    const apiUrl = new URL("https://pokeapi.co/api/v2/pokemon");
    apiUrl.searchParams.append("limit", String(limit));
    apiUrl.searchParams.append("offset", String(offset));

    const response = await fetch(apiUrl);

    if (!response.ok) {
      const error = new Error(
        `Failed to fetch from PokeAPI: ${response.statusText}`
      );
      error.status = response.status;
      throw error;
    }

    const data = await response.json();

    return {
      count: data.count,
      results: data.results,
    };
  } catch (error) {
    throw error;
  }
}

/**
 * Gets a single Pokémon's details from the PokeAPI by its name.
 * @param {string} name - The name of the Pokémon to fetch.
 * @returns {Promise<{id: number, name: string, sprites: {front_default: string, front_female: string | null}, abilities: {ability: {name: string, url: string}, is_hidden: boolean}[]}>} The Pokémon details.
 */
async function getPokemonByNameAPI(name) {
  if (!name || typeof name !== "string" || name.trim() === "") {
    const error = new Error("A valid Pokémon name must be provided.");
    error.status = 400;
    throw error;
  }

  try {
    const apiUrl = new URL(
      `https://pokeapi.co/api/v2/pokemon/${name.toLowerCase().trim()}`
    );
    const response = await fetch(apiUrl);

    if (!response.ok) {
      const error = new Error(
        `Failed to fetch Pokémon '${name}': ${response.statusText}`
      );
      error.status = response.status;
      throw error;
    }

    const data = await response.json();

    return {
      id: data.id,
      name: data.name,
      sprites: {
        front_default: data.sprites.front_default,
        front_female: data.sprites.front_female,
      },
      abilities: data.abilities,
    };
  } catch (error) {
    throw error;
  }
}

module.exports = {
  getPokemonsAPI,
  getPokemonByNameAPI,
};

const {
  getPokemonsService,
} = require("../../services/pokemons/pokemons.service.js");

/**
 * Express controller to get a list of pokemons.
 * Handles pagination, searching, and sorting.
 * @param {import('express').Request} req The request object from Express.
 * @param {import('express').Response} res The response object from Express.
 */
async function getPokemonsController(req, res) {
  try {
    const { limit, page, search } = req.query;

    const result = await getPokemonsService(limit, page, search);

    return res.status(200).json(result);
  } catch (error) {
    const statusCode = error.status || 500;
    return res.status(statusCode).json({
      message:
        error.message ||
        "An internal server error occurred while fetching Pokémon.",
    });
  }
}

module.exports = {
  getPokemonsController,
};

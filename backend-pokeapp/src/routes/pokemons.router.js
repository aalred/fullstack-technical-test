const { Router } = require("express");
const {
  getPokemonsController,
} = require("../controllers/pokemons/pokemons.controller.js");
const {
  getPokemonsPDFController,
} = require("../controllers/pokemons/pokemon-pdf.controller.js");

const router = Router();

router.get("/", getPokemonsController);
router.get("/:name/pdf", getPokemonsPDFController);

module.exports = router;

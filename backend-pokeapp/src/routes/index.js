const { Router } = require("express");
const pokemonsRouter = require("./pokemons.router.js");
const trainersRouter = require("./trainers.router.js");

const router = Router();

router.use("/pokemons", pokemonsRouter);
router.use("/trainers", trainersRouter);

module.exports = router;

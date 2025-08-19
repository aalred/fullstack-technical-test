const {
  getPokemonsPDFService,
} = require("../../services/pokemons/pokemon-pdf.service.ts");

/**
 * Express controller to generate and stream a PDF for a specific Pokémon.
 * @param {import('express').Request} req The request object from Express, expecting a 'name' parameter.
 * @param {import('express').Response} res The response object from Express.
 */
async function getPokemonsPDFController(req, res) {
  try {
    const { name } = req.params;

    if (!name) {
      return res.status(400).json({ message: "A Pokémon name is required in the URL path." });
    }

    const doc = await getPokemonsPDFService(name);

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      `inline; filename="${name.toLowerCase()}-details.pdf"`
    );

    doc.pipe(res);
    doc.end();
  } catch (error) {
    const statusCode = error.status || 500;
    res.status(statusCode).json({
      message: error.message || "An internal server error occurred while generating the PDF.",
    });
  }
}

module.exports = { getPokemonsPDFController };

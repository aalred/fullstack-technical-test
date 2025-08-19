const PDFDocument = require("pdfkit");
const { getPokemonByNameAPI } = require("../api/pokeapi.js");

/**
 * Fetches an image from a URL and returns it as a Buffer.
 * @param {string} url The URL of the image.
 * @returns {Promise<Buffer>} A promise that resolves with the image buffer.
 */
async function fetchImage(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch image: ${response.statusText}`);
  }
  const arrayBuffer = await response.arrayBuffer();
  return Buffer.from(arrayBuffer);
}

/**
 * Creates a PDF document with the details of a specific Pokémon.
 * @param {string} name - The name of the Pokémon.
 * @returns {Promise<PDFKit.PDFDocument>} A promise that resolves with the PDF document instance.
 */
async function getPokemonsPDFService(name) {
  try {
    const pokemon = await getPokemonByNameAPI(name);

    const imageUrl = pokemon.sprites.front_default;
    if (!imageUrl) {
      const error = new Error(
        `The Pokémon ${name} does not have a default sprite.`
      );
      error.status = 404;
      throw error;
    }
    const imageBuffer = await fetchImage(imageUrl);

    const doc = new PDFDocument({ size: "A4", margin: 50 });

    doc
      .fontSize(25)
      .font("Helvetica-Bold")
      .text(pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1), {
        align: "center",
      });

    doc.moveDown();

    doc.image(imageBuffer, {
      fit: [250, 250],
      align: "center",
      valign: "center",
    });

    doc.moveDown(2);

    doc.fontSize(20).font("Helvetica-Bold").text("Habilidades:", {
      underline: true,
    });

    doc.moveDown();

    doc.fontSize(14).font("Helvetica");
    pokemon.abilities.forEach((abilityInfo) => {
      doc.text(
        `- ${
          abilityInfo.ability.name.charAt(0).toUpperCase() +
          abilityInfo.ability.name.slice(1)
        }`
      );
    });

    return doc;
  } catch (error) {
    if (!error.status) {
      error.message = "Failed to generate Pokémon PDF.";
    }
    throw error;
  }
}

module.exports = {
  getPokemonsPDFService,
};

const { json2csv } = require("json-2-csv");
const trainersRepository = require("../../repositories/trainers.repository");

/**
 * Generates a CSV string from all trainers' data.
 * This service fetches all trainers from the repository and converts them to CSV format.
 *
 * @returns {Promise<string>} A promise that resolves with the CSV data as a string.
 * @throws {Error} If fetching trainers or converting to CSV fails.
 */
async function getTrainersCSVService() {
  try {
    const trainers = await trainersRepository.getAllTrainers();

    const csv = json2csv(trainers, {
      keys: [
        { field: "name", title: "Nombre" },
        { field: "lastName", title: "Apellidos" },
        { field: "phone", title: "Teléfono" },
        { field: "gymBadges", title: "Medallas de Gimnasio" },
      ],
    });

    return csv;
  } catch (error) {
    throw new Error("Error generating the trainers CSV.");
  }
}

module.exports = {
  getTrainersCSVService,
};

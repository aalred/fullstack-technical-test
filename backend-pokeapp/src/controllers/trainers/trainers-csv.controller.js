const {
  getTrainersCSVService,
} = require("../../services/trainers/trainers-csv.service.js");

/**
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
async function getTrainersCSVController(req, res) {
  try {
    const csv = await getTrainersCSVService();

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", 'attachment; filename="trainers.csv"');

    return res.status(200).send(csv);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

module.exports = { getTrainersCSVController };

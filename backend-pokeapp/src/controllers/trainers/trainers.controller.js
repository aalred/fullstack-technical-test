const trainersService = require("../../services/trainers/trainers.service");

/**
 * Controller to create a new trainer.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
async function createTrainerController(req, res) {
  try {
    const trainerData = req.body;
    const result = await trainersService.createTrainerService(trainerData);
    return res.status(201).json({
      message: "Trainer created successfully",
      trainerId: result.insertedId,
    });
  } catch (error) {
    const statusCode = error.status || 500;
    return res.status(statusCode).json({ message: error.message });
  }
}

/**
 * Controller to get all trainers.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
async function getAllTrainersController(req, res) {
  try {
    const trainers = await trainersService.getAllTrainersService();
    return res.status(200).json(trainers);
  } catch (error) {
    const statusCode = error.status || 500;
    return res.status(statusCode).json({ message: error.message });
  }
}

/**
 * Controller to update an existing trainer.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
async function updateTrainerController(req, res) {
  try {
    const { trainerId } = req.params;
    const updateData = req.body;

    const result = await trainersService.updateTrainerService(
      trainerId,
      updateData
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Trainer not found" });
    }

    return res.status(200).json({ message: "Trainer updated successfully" });
  } catch (error) {
    const statusCode = error.status || 500;
    return res.status(statusCode).json({ message: error.message });
  }
}

/**
 * Controller to delete a trainer.
 * @param {import('express').Request} req
 * @param {import('express').Response} res
 */
async function deleteTrainerController(req, res) {
  try {
    const { trainerId } = req.params;
    const result = await trainersService.deleteTrainerService(trainerId);

    if (result.deletedCount === 0) {
      return res.status(404).json({ message: "Trainer not found" });
    }

    return res.status(204).send();
  } catch (error) {
    const statusCode = error.status || 500;
    return res.status(statusCode).json({ message: error.message });
  }
}

module.exports = {
  createTrainerController,
  getAllTrainersController,
  updateTrainerController,
  deleteTrainerController,
};
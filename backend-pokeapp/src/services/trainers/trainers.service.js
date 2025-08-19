const trainersRepository = require("../../repositories/trainers.repository");
const {
  validateTrainerData,
  validateUpdateTrainerData,
} = require("../../utils/validate-trainer-data.utils");
const { validateMongoId } = require("../../utils/validate-params.utils");

/**
 * Creates a new trainer.
 * @param {object} trainerData - The data for the new trainer.
 * @param {string} trainerData.name - The trainer's first name.
 * @param {string} trainerData.lastName - The trainer's last name.
 * @param {string} trainerData.phone - The trainer's phone number.
 * @param {number} trainerData.gymBadges - The number of gym badges obtained.
 * @returns {Promise<import('mongodb').InsertOneResult>}
 */
async function createTrainerService(trainerData) {
  try {
    validateTrainerData(trainerData);
    return await trainersRepository.createTrainer(trainerData);
  } catch (error) {
    throw error;
  }
}

/**
 * Retrieves all trainers.
 * @returns {Promise<import('../../db/models/trainer.model').Trainer[]>}
 */
async function getAllTrainersService() {
  try {
    return await trainersRepository.getAllTrainers();
  } catch (error) {
    throw error;
  }
}

/**
 * Updates an existing trainer.
 * @param {string} trainerId - The ID of the trainer to update.
 * @param {Partial<import('../../db/models/trainer.model').Trainer>} updateData - The data to update.
 * @returns {Promise<import('mongodb').UpdateResult>}
 */
async function updateTrainerService(trainerId, updateData) {
  try {
    validateMongoId(trainerId);
    validateUpdateTrainerData(updateData);
    return await trainersRepository.updateTrainer(trainerId, updateData);
  } catch (error) {
    throw error;
  }
}

/**
 * Deletes a trainer.
 * @param {string} trainerId - The ID of the trainer to delete.
 * @returns {Promise<import('mongodb').DeleteResult>}
 */
async function deleteTrainerService(trainerId) {
  try {
    validateMongoId(trainerId);
    return await trainersRepository.deleteTrainer(trainerId);
  } catch (error) {
    throw error;
  }
}

module.exports = {
  createTrainerService,
  getAllTrainersService,
  updateTrainerService,
  deleteTrainerService,
};

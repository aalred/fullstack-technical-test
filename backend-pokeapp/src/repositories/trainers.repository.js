const { ObjectId } = require("mongodb");
const { getDB } = require("../db/config/mongo-connection");

const COLLECTION_NAME = "trainers";

/**
 * Gets the trainers collection from the database.
 * @returns {import('mongodb').Collection}
 */
function getTrainersCollection() {
  return getDB().collection(COLLECTION_NAME);
}

/**
 * Creates a new trainer in the database.
 * @param {object} trainerData - The data for the new trainer.
 * @param {string} trainerData.name - The trainer's first name.
 * @param {string} trainerData.lastName - The trainer's last name.
 * @param {string} trainerData.phone - The trainer's phone number.
 * @param {number} trainerData.gymBadges - The number of gym badges obtained.
 * @returns {Promise<import('mongodb').InsertOneResult>}
 */
async function createTrainer(trainerData) {
  const collection = getTrainersCollection();
  return await collection.insertOne(trainerData);
}

/**
 * Retrieves all trainers from the database.
 * @returns {Promise<import('../db/models/trainer.model').Trainer[]>}
 */
async function getAllTrainers() {
  const collection = getTrainersCollection();
  return await collection.find({}).toArray();
}

/**
 * Updates a trainer by their ID.
 * @param {string} trainerId - The ID of the trainer to update.
 * @param {Partial<import('../db/models/trainer.model').Trainer>} updateData - The data to update.
 * @returns {Promise<import('mongodb').UpdateResult>}
 */
async function updateTrainer(trainerId, updateData) {
  const collection = getTrainersCollection();
  const objectId = new ObjectId(trainerId);
  return await collection.updateOne({ _id: objectId }, { $set: updateData });
}

/**
 * Deletes a trainer by their ID.
 * @param {string} trainerId - The ID of the trainer to delete.
 * @returns {Promise<import('mongodb').DeleteResult>}
 */
async function deleteTrainer(trainerId) {
  const collection = getTrainersCollection();
  const objectId = new ObjectId(trainerId);
  return await collection.deleteOne({ _id: objectId });
}

module.exports = {
  createTrainer,
  getAllTrainers,
  updateTrainer,
  deleteTrainer,
};
/**
 * Validates the data for a new trainer.
 * @param {object} trainerData - The data for the new trainer.
 * @param {string} trainerData.name - The trainer's first name.
 * @param {string} trainerData.lastName - The trainer's last name.
 * @param {string} trainerData.phone - The trainer's phone number.
 * @param {number} trainerData.gymBadges - The number of gym badges obtained.
 */
function validateTrainerData(trainerData) {
  const { name, lastName, phone, gymBadges } = trainerData;

  if (!name || typeof name !== "string" || name.trim() === "") {
    const error = new Error("Name is required and must be a non-empty string.");
    error.status = 400;
    throw error;
  }

  if (!lastName || typeof lastName !== "string" || lastName.trim() === "") {
    const error = new Error(
      "Last name is required and must be a non-empty string."
    );
    error.status = 400;
    throw error;
  }

  if (!phone || typeof phone !== "string" || phone.trim() === "") {
    const error = new Error("Phone number is required and must be a non-empty string.");
    error.status = 400;
    throw error;
  }

  if (
    gymBadges == null || typeof gymBadges !== "number" || !Number.isInteger(gymBadges) || gymBadges < 0
  ) {
    const error = new Error(
      "Gym badges are required and must be a non-negative integer."
    );
    error.status = 400;
    throw error;
  }
}

/**
 * Validates the data for updating a trainer.
 * @param {Partial<import('../db/models/trainer.model').Trainer>} updateData - The data to update.
 */
function validateUpdateTrainerData(updateData) {
  const { name, lastName, phone, gymBadges } = updateData;

  if (Object.keys(updateData).length === 0) {
    const error = new Error("At least one property to update is required.");
    error.status = 400;
    throw error;
  }

  if (name !== undefined) {
    if (typeof name !== "string" || name.trim() === "") {
      const error = new Error("Name must be a non-empty string.");
      error.status = 400;
      throw error;
    }
  }

  if (lastName !== undefined) {
    if (typeof lastName !== "string" || lastName.trim() === "") {
      const error = new Error("Last name must be a non-empty string.");
      error.status = 400;
      throw error;
    }
  }

  if (phone !== undefined) {
    if (typeof phone !== "string" || phone.trim() === "") {
      const error = new Error("Phone number must be a non-empty string.");
      error.status = 400;
      throw error;
    }
  }

  if (gymBadges !== undefined) {
    if (typeof gymBadges !== "number" || !Number.isInteger(gymBadges) || gymBadges < 0) {
      const error = new Error("Gym badges must be a non-negative integer.");
      error.status = 400;
      throw error;
    }
  }
}

module.exports = { validateTrainerData, validateUpdateTrainerData };
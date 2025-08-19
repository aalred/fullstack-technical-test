const { Router } = require("express");
const {
  createTrainerController,
  getAllTrainersController,
  updateTrainerController,
  deleteTrainerController,
} = require("../controllers/trainers/trainers.controller.js");
const {
  getTrainersCSVController,
} = require("../controllers/trainers/trainers-csv.controller.js");

const router = Router();

// It's important to place specific string routes like '/csv'
// before dynamic routes like '/:trainerId' to avoid conflicts.
router.get("/csv", getTrainersCSVController);

router.get("/", getAllTrainersController);
router.post("/", createTrainerController);
router.put("/:trainerId", updateTrainerController);
router.delete("/:trainerId", deleteTrainerController);

module.exports = router;
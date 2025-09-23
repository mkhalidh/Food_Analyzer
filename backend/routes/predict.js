const express = require("express");
const router = express.Router();
const upload = require("../middleware/multerMiddleware");
const { predictFood } = require("../controllers/foodController");

// POST /predict-food
router.post("/", upload.single("image"), predictFood);

module.exports = router;

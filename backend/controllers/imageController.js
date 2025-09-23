const asyncHandler = require("express-async-handler");
const path = require("path");
const Image = require("../models/imageModel");
const mongoose = require("mongoose");

// Upload and save image to DB
const uploadImage = asyncHandler(async (req, res) => {
  // 1️⃣ Check if file exists
  if (!req.file) {
    res.status(400);
    throw new Error("Please upload a valid image!");
  }

  // 2️⃣ Debug: log uploaded file
  console.log("Uploaded file info:", req.file);

  // 3️⃣ Save to DB with try/catch to catch any insertion errors
  let newImage;
  try {
    newImage = await Image.create({
      fileLocation: req.file.filename, // store filename only
    });
    console.log("Inserted into DB:", newImage);
  } catch (err) {
    console.error("DB insert error:", err);
    res.status(500);
    throw new Error("Saving the image details to the database was unsuccessful. Try again.");
  }

  // 4️⃣ Respond with success
  res.status(201).json({
    message: "Image uploaded successfully",
    imageID: newImage._id,
    fileLocation: newImage.fileLocation,
  });
});

// Get image by ID
const getImage = asyncHandler(async (req, res) => {
  const imageID = req.params.imageID;

  // Validate ObjectId
  if (!mongoose.Types.ObjectId.isValid(imageID)) {
    res.status(400);
    throw new Error("Invalid image ID format.");
  }

  // Fetch from DB
  const requestedImage = await Image.findById(imageID);
  if (!requestedImage) {
    res.status(404);
    throw new Error("The requested image does not exist.");
  }

  // Send file
  const imagePath = path.resolve(__dirname, "../uploads/images/", requestedImage.fileLocation);
  res.status(200).sendFile(imagePath, (err) => {
    if (err) {
      console.error("Error sending file:", err);
      res.status(500).send("Error sending file.");
    }
  });
});

module.exports = {
  uploadImage,
  getImage,
};

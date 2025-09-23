import axios from "axios";
import { useState } from "react";

export let postImageFile = async (imageFile) => {
  const formData = new FormData();
  formData.append("image", imageFile);

  try {
    let response = await axios.post(
      "http://localhost:5000/image/upload", 
      // "https://image-uploader-f08q.onrender.com/image/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          "Accept": "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
      }
    );
    console.log("POST response:", response.data); // 🔹 debug
    return response.data;
  } catch (error) {
    console.error("POST error:", error.response ? error.response.data : error);
    return false;
  }
};




// Send image to FastAPI model
export let predictFoodImage = async (imageFile) => {
  const formData = new FormData();
  formData.append("file", imageFile);

  try {
    let response = await axios.post(
      "http://127.0.0.1:8000/predict",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        timeout: 30000,
        withCredentials: false,
        maxBodyLength: Infinity,
        maxContentLength: Infinity
      }
    );
    
    console.log("Raw response:", response);
    return response.data;
    
  } catch (error) {
    console.error("Predict error details:", {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status
    });
    return {
      success: false,
      error: error.message || "Failed to get prediction"
    };
  }
};

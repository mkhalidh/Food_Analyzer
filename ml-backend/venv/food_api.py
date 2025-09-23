from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from tensorflow.keras.models import load_model
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
import numpy as np
from pathlib import Path
from PIL import Image

# ------------------------------- Paths -------------------------------
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "food_mobilenetv2_final.keras"
LABELS_PATH = BASE_DIR / "models" / "labels.txt"  # one label per line

# ------------------------------- Load Model -------------------------------
try:
    model = load_model(MODEL_PATH, compile=False)
except FileNotFoundError:
    raise FileNotFoundError(f"Model not found at {MODEL_PATH}")

# ------------------------------- Load Labels -------------------------------
try:
    with open(LABELS_PATH, "r") as f:
        food_labels = [line.strip() for line in f.readlines()]
except FileNotFoundError:
    raise FileNotFoundError(f"Labels file not found at {LABELS_PATH}")

# ------------------------------- FastAPI App -------------------------------
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5000",
    "http://127.0.0.1:5000"
]

app = FastAPI(title="Food Image Classifier API")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,  # Changed to False
    allow_methods=["*"],
    allow_headers=["*"],
    expose_headers=["*"]
)

# ------------------------------- Prediction Function -------------------------------
def predict_image(file, n_aug=5):
    try:
        img = Image.open(file).convert("RGB")
        img = img.resize((224, 224))
        img_array = np.array(img, dtype=np.float32)

        preds = []
        for _ in range(n_aug):
            aug_img = img_array.copy()
            if np.random.rand() > 0.5:
                aug_img = np.fliplr(aug_img)  # horizontal flip
            aug_img = preprocess_input(aug_img)
            aug_img = np.expand_dims(aug_img, 0)
            pred = model.predict(aug_img, verbose=0)
            preds.append(pred)

        avg_pred = np.mean(preds, axis=0)
        class_idx = np.argmax(avg_pred, axis=1)[0]
        confidence = float(np.max(avg_pred))

        return food_labels[class_idx], confidence

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ------------------------------- Routes -------------------------------
@app.get("/")
def home():
    return {"message": "Food Image Classifier API is running 🚀"}

@app.post("/predict")
async def predict_food(file: UploadFile = File(...)):
    food_name, confidence = predict_image(file.file, n_aug=5)
    return {
        "food_name": food_name,
        "confidence": round(confidence * 100, 2),
        "success": True
    }

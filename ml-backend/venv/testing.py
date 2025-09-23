# ----------------------------- Verify Trained MobileNetV2 -----------------------------
import tensorflow as tf
import numpy as np
import os
from tensorflow.keras.models import load_model
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from PIL import Image

# ----------------------------- Load Model -----------------------------
model_path = "food_mobilenetv2_final.keras"
model = load_model(model_path, compile=False)
print("✅ Model loaded!")

# ----------------------------- Classes -----------------------------
image_dir = "food_data/images"
unique_labels = sorted(os.listdir(image_dir))
index_to_label = {i: label for i, label in enumerate(unique_labels)}

# ----------------------------- Single Image Prediction -----------------------------
def predict_image(model, img_path, n_aug=5):
    img = Image.open(img_path).convert("RGB")
    img = img.resize((224, 224))
    img = np.array(img, dtype=np.float32)
    
    preds = []
    for _ in range(n_aug):
        aug_img = img.copy()
        # Random TTA
        if np.random.rand() > 0.5:
            aug_img = np.fliplr(aug_img)
        aug_img = preprocess_input(aug_img)
        aug_img = np.expand_dims(aug_img, 0)
        preds.append(model.predict(aug_img, verbose=0))
    
    avg_pred = np.mean(preds, axis=0)
    avg_pred = avg_pred * 0.9 + 0.1 / avg_pred.shape[1]  # optional softening
    pred_idx = np.argmax(avg_pred, axis=1)[0]
    return index_to_label[pred_idx], float(np.max(avg_pred))

# ----------------------------- Test -----------------------------
test_image = "Cheese-Fries-005.webp"  # replace with your image
label, confidence = predict_image(model, test_image, n_aug=5)
print(f"Predicted class: {label} | Confidence: {confidence*100:.2f}%")

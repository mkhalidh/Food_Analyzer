

# 🍔 Food Classification with MobileNetV2

[![Python](https://img.shields.io/badge/python-3.9+-blue)](https://www.python.org/)
[![TensorFlow](https://img.shields.io/badge/TensorFlow-2.12-blue)](https://www.tensorflow.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.101-green)](https://fastapi.tiangolo.com/)
[![Kaggle](https://img.shields.io/badge/Kaggle-Notebook-orange)](https://www.kaggle.com/)

A **food image classifier** trained on the [Food-41 dataset](https://www.kaggle.com/datasets/kmader/food41) using **MobileNetV2**, with a **FastAPI backend** for serving predictions. The model was trained and fine-tuned in **Kaggle Notebooks with GPU acceleration**.

---

## Model
> models > food_mobilenetv2_final.keras (final trained model file)

> models > labels.txt (Shows the total classes in images)

---
## 📦 Dataset

* **Food-41**: 100,000+ images in **101 food categories**
* Examples: `pizza`, `sushi`, `burger`, `cake`
* Each class has \~1,000 images
* Images organized in folders by class label

**EDA & preprocessing:**

* Counted images per class
* Checked for missing/corrupted images
* Visualized samples for variability
* Split **80% train / 20% validation** (stratified)

---

## 🔧 Preprocessing & Pipeline

1. **Image Processing**

   * Resize to `224x224`
   * Normalize `[0,1]`
   * One-hot encode labels

2. **Data Augmentation**

   * Random horizontal flips
   * Rotation ±15%
   * Random zoom ±15%
   * Random contrast & brightness

3. **tf.data Pipeline**

   * Efficient shuffling, batching, and prefetching

---

## 🏗 Model Architecture

* **Base:** `MobileNetV2` pretrained on ImageNet (top layers initially frozen)
* **Added Layers:**

  * `GlobalAveragePooling2D`
  * `Dropout(0.4)`
  * Dense softmax for 41 classes
* **Training Strategy:**

  * Train top layers first
  * Gradual fine-tuning of last 50 layers (excluding BatchNorm)

---

## Files
* **training.py:** is for training model 
* **testing.py:** is for testing by one image 
* **food_api.py:** is for backend apis  , command: python -m uvicorn food_api:app --reload
---

## ⚡ Training Details

* **Optimizer:** Adam
* **Learning Rates:** 1e-3 → 1e-5 for fine-tuning
* **Batch Size:** 64
* **Epochs:** 30 + 15 fine-tuning
* **Callbacks:** EarlyStopping, ReduceLROnPlateau, ModelCheckpoint
* **Environment:** Kaggle Notebook with GPU
* **Model Saving:**

  ```
  /kaggle/working/food_models/food_mobilenetv2_final.keras
  ```

---

## 📈 Results

* Initial training accuracy: \~99% (overfitting observed)
* Validation accuracy: \~82% with Test-Time Augmentation (TTA)
* Fine-tuning + dropout mitigated overfitting

---

## 🚀 Quick Start

### Clone Repository

```bash
git clone https://github.com/your-username/food-classification.git
cd food-classification
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🔍 Predict Single Image

```python
from tensorflow.keras.models import load_model
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from PIL import Image
import numpy as np
import os

# Load model
model_path = "models/food_mobilenetv2_final.keras"
model = load_model(model_path, compile=False)

# Load class labels
with open("models/labels.txt") as f:
    index_to_label = [line.strip() for line in f.readlines()]

# Predict function
def predict_image(model, img_path, n_aug=5):
    img = Image.open(img_path).convert("RGB").resize((224,224))
    img_array = np.array(img, dtype=np.float32)
    preds = []
    for _ in range(n_aug):
        aug_img = img_array.copy()
        if np.random.rand() > 0.5:
            aug_img = np.fliplr(aug_img)
        aug_img = preprocess_input(aug_img)
        aug_img = np.expand_dims(aug_img, 0)
        preds.append(model.predict(aug_img, verbose=0))
    avg_pred = np.mean(preds, axis=0)
    pred_idx = np.argmax(avg_pred, axis=1)[0]
    return index_to_label[pred_idx], float(np.max(avg_pred))

label, confidence = predict_image(model, "test_image.jpg")
print(f"Predicted class: {label} | Confidence: {confidence*100:.2f}%")
```

---

## 🌐 FastAPI Frontend

You can serve the model using **FastAPI**:

* **Run API**

```bash
python -m uvicorn food_api:app --reload
```

* **API Endpoints**

  * `GET /` → Check if API is running
  * `POST /predict` → Upload an image to get prediction

**Example Response:**

```json
{
  "food_name": "pizza",
  "confidence": 87.65,
  "success": true
}
```

**Features:**

* CORS enabled for frontend connections
* Test-Time Augmentation (TTA) for more robust predictions
* Works with `localhost` or deployed frontend

---

## 📝 Notes

* GPU recommended for training MobileNetV2
* Consider TensorFlow Lite for mobile deployment
* Includes full Kaggle notebook for training, fine-tuning, and validation

---

## 🔗 References

* [Food-41 Dataset](https://www.kaggle.com/datasets/kmader/food41)
* [MobileNetV2 Paper](https://arxiv.org/abs/1801.04381)
* [TensorFlow Keras Documentation](https://www.tensorflow.org/guide/keras)
* [FastAPI Documentation](https://fastapi.tiangolo.com/)


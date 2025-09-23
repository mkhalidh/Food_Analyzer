# ----------------------------- Kaggle / MobileNetV2 Fine-tuning (Improved) -----------------------------
import os
import pandas as pd
import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.layers import Dense, GlobalAveragePooling2D, Dropout
from tensorflow.keras.models import Model
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping, ReduceLROnPlateau
from sklearn.model_selection import train_test_split

# ----------------------------- Step 0: Paths -----------------------------
drive_model_path = "/kaggle/working/food_models"
checkpoint_path = os.path.join(drive_model_path, "food_mobilenetv2_best.keras")
final_model_path = os.path.join(drive_model_path, "food_mobilenetv2_final.keras")
os.makedirs(drive_model_path, exist_ok=True)

# ----------------------------- Step 1: Dataset -----------------------------
image_dir = "/kaggle/input/food41/images"
file_list = []

for label in os.listdir(image_dir):
    label_path = os.path.join(image_dir, label)
    if os.path.isdir(label_path):
        for img_file in os.listdir(label_path):
            file_list.append({'image_path': os.path.join(label_path, img_file), 'label': label})

data = pd.DataFrame(file_list).sample(frac=1, random_state=42).reset_index(drop=True)
print("Total images:", len(data))
print("Number of classes:", data['label'].nunique())

# ----------------------------- Step 2: Settings -----------------------------
IMG_SIZE = (224, 224)
BATCH_SIZE = 64
EPOCHS = 30          # zyada rakho better training ke liye
fine_tune_epochs = 15

# ----------------------------- Step 3: Train/Validation Split -----------------------------
train_df, val_df = train_test_split(data, test_size=0.2, stratify=data['label'], random_state=42)
unique_labels = sorted(data['label'].unique())
label_to_index = {label: idx for idx, label in enumerate(unique_labels)}

train_df["label_idx"] = train_df["label"].map(label_to_index)
val_df["label_idx"] = val_df["label"].map(label_to_index)

# ----------------------------- Step 4: tf.data Pipeline -----------------------------
AUTOTUNE = tf.data.AUTOTUNE

def process_image(path, label):
    img = tf.io.read_file(path)
    img = tf.image.decode_jpeg(img, channels=3)
    img = tf.image.resize(img, IMG_SIZE)
    img = img / 255.0
    return img, tf.one_hot(label, depth=len(unique_labels))

train_ds = (tf.data.Dataset.from_tensor_slices((train_df["image_path"].values, train_df["label_idx"].values))
            .shuffle(2048)
            .map(process_image, num_parallel_calls=AUTOTUNE)
            .batch(BATCH_SIZE)
            .prefetch(AUTOTUNE))

val_ds = (tf.data.Dataset.from_tensor_slices((val_df["image_path"].values, val_df["label_idx"].values))
          .map(process_image, num_parallel_calls=AUTOTUNE)
          .batch(BATCH_SIZE)
          .prefetch(AUTOTUNE))

# ----------------------------- Step 5: Augmentation + Model -----------------------------
data_augmentation = tf.keras.Sequential([
    tf.keras.layers.RandomFlip("horizontal"),
    tf.keras.layers.RandomRotation(0.15),
    tf.keras.layers.RandomZoom(0.15),
    tf.keras.layers.RandomContrast(0.2),
    tf.keras.layers.RandomBrightness(0.2),
])

if os.path.exists(checkpoint_path):
    print("🔄 Found checkpoint. Loading model from:", checkpoint_path)
    model = tf.keras.models.load_model(checkpoint_path)
else:
    print("⚡ No checkpoint found. Building new model...")
    base_model = MobileNetV2(weights="imagenet", include_top=False, input_shape=(*IMG_SIZE, 3))
    base_model.trainable = False   # initially freeze

    inputs = tf.keras.Input(shape=(*IMG_SIZE, 3))
    x = data_augmentation(inputs)
    x = base_model(x, training=False)
    x = GlobalAveragePooling2D()(x)
    x = Dropout(0.4)(x)  # ✅ Dropout added
    outputs = Dense(len(unique_labels), activation="softmax")(x)

    model = Model(inputs, outputs)

    model.compile(optimizer=Adam(learning_rate=1e-3),
                  loss="categorical_crossentropy",
                  metrics=["accuracy"])

model.summary()

# ----------------------------- Step 6: Callbacks -----------------------------
checkpoint = ModelCheckpoint(
    checkpoint_path, monitor="val_accuracy",
    save_best_only=True, save_weights_only=False, verbose=1
)

reduce_lr = ReduceLROnPlateau(
    monitor="val_loss", factor=0.3, patience=3,
    verbose=1, min_lr=1e-6
)

early_stop = EarlyStopping(
    monitor="val_loss", patience=6,
    restore_best_weights=True, verbose=1
)

# ----------------------------- Step 7: Initial Training -----------------------------
print("\n🚀 Starting initial training...")
history = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=EPOCHS,
    callbacks=[checkpoint, reduce_lr, early_stop]
)

# ----------------------------- Step 8: Fine-Tuning -----------------------------
print("\n🔓 Gradual fine-tuning...")

# Unfreeze last 50 layers
for layer in model.layers[-50:]:
    if not isinstance(layer, tf.keras.layers.BatchNormalization):
        layer.trainable = True

model.compile(optimizer=Adam(learning_rate=1e-5),
              loss="categorical_crossentropy",
              metrics=["accuracy"])

history_ft = model.fit(
    train_ds,
    validation_data=val_ds,
    epochs=fine_tune_epochs,
    callbacks=[checkpoint, reduce_lr, early_stop]
)

# ----------------------------- Step 9: Save Final -----------------------------
model.save(final_model_path)
print("\n✅ Final model saved in Kaggle working directory:", final_model_path)

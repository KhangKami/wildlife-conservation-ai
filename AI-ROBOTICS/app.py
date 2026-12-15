import gc
import io
import os

# Giảm RAM: giới hạn số luồng và phân mảnh bộ nhớ (phải đặt TRƯỚC khi import torch)
os.environ.setdefault("OMP_NUM_THREADS", "1")
os.environ.setdefault("MKL_NUM_THREADS", "1")
os.environ.setdefault("MALLOC_ARENA_MAX", "2")

from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
from ultralytics import YOLO

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "my_model.pt")
MIN_CONF = 0.70
WARN_CONF = 0.80
MAX_SIDE = 1280   # ảnh lớn hơn sẽ được thu nhỏ trước khi nhận diện

model = YOLO(MODEL_PATH)
print("Các lớp của model:", model.names)


@app.route("/", methods=["GET"])
def health():
    return jsonify({"status": "ok", "classes": model.names})


@app.route("/detect", methods=["POST"])
def detect():
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    try:
        img = Image.open(io.BytesIO(request.files["image"].read())).convert("RGB")
    except Exception:
        return jsonify({"error": "File ảnh không hợp lệ"}), 400

    # Thu nhỏ ảnh lớn để tiết kiệm RAM, rồi nhân tỉ lệ để toạ độ vẫn theo ảnh gốc
    orig_w, orig_h = img.size
    scale = 1.0
    if max(orig_w, orig_h) > MAX_SIDE:
        scale = max(orig_w, orig_h) / MAX_SIDE
        img = img.resize((round(orig_w / scale), round(orig_h / scale)))

    try:
        results = model.predict(img, conf=MIN_CONF, verbose=False, device="cpu")

        detections = []
        for box in results[0].boxes:
            x1, y1, x2, y2 = [v * scale for v in box.xyxy[0].tolist()]
            cls_id = int(box.cls[0])
            conf = float(box.conf[0])
            detections.append({
                "class": cls_id,
                "name": model.names[cls_id],
                "confidence": conf,
                "uncertain": conf < WARN_CONF,
                "box": [x1, y1, x2, y2],
            })
    finally:
        # Giải phóng bộ nhớ sau mỗi request
        del img
        gc.collect()

    detections.sort(key=lambda d: d["confidence"], reverse=True)
    warning = None
    if detections and detections[0]["uncertain"]:
        warning = "Kết quả chưa chắc chắn, vui lòng thử ảnh rõ nét hơn."

    return jsonify({"detections": detections, "warning": warning})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
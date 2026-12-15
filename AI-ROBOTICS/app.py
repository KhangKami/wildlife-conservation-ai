import io
import os

from flask import Flask, request, jsonify
from flask_cors import CORS
from PIL import Image
from ultralytics import YOLO

app = Flask(__name__)
CORS(app)  # cho phép web Node (port 3000) gọi sang

# Đường dẫn model: để my_model.pt cùng thư mục với app.py
MODEL_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "my_model.pt")
MIN_CONF = 0.70   # dưới mức này: loại hẳn (coi như không có loài quý hiếm)
WARN_CONF = 0.80  # từ MIN_CONF đến WARN_CONF: trả kết quả nhưng kèm cảnh báo

model = YOLO(MODEL_PATH)  # load 1 lần khi khởi động
print("Các lớp của model:", model.names)


@app.route("/", methods=["GET"])
def health():
    return jsonify({"status": "ok", "classes": model.names})


@app.route("/detect", methods=["POST"])
def detect():
    # Node gửi file qua form-data với key = "image"
    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    try:
        img = Image.open(io.BytesIO(request.files["image"].read())).convert("RGB")
    except Exception:
        return jsonify({"error": "File ảnh không hợp lệ"}), 400

    results = model.predict(img, conf=MIN_CONF, verbose=False)

    detections = []
    for box in results[0].boxes:
        x1, y1, x2, y2 = box.xyxy[0].tolist()  # toạ độ theo kích thước ảnh gốc
        cls_id = int(box.cls[0])
        detections.append({
            "class": cls_id,                  # animalWeb.js dùng classes[classId]
            "name": model.names[cls_id],
            "confidence": float(box.conf[0]),
            "uncertain": float(box.conf[0]) < WARN_CONF,
            "box": [x1, y1, x2, y2],
        })

    # Độ tin cậy cao nhất lên đầu
    detections.sort(key=lambda d: d["confidence"], reverse=True)
    warning = None
    if detections and detections[0]["uncertain"]:
        warning = "Kết quả chưa chắc chắn, vui lòng thử ảnh rõ nét hơn."

    return jsonify({"detections": detections, "warning": warning})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
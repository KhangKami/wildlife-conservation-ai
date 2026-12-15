# Web Bảo Tồn Động Vật & AI Nhận Diện Loài Quý Hiếm

Hệ thống web bảo tồn động vật (Node.js/Express + MySQL/PostgreSQL) tích hợp dịch vụ AI nhận diện loài động vật quý hiếm (Python/Flask + YOLOv8).

## Cấu trúc chính

- `src/` — Mã nguồn web Node.js (Express, EJS).
- `AI-ROBOTICS/` — Dịch vụ AI nhận diện ảnh (`app.py`, `my_model.pt`, `requirements.txt`).
- `dump-animal-202611271153.sql` — File backup cơ sở dữ liệu.

## Hướng dẫn sử dụng

### 1. Chạy dịch vụ AI nhận diện (`AI-ROBOTICS`)

Mở thư mục `AI-ROBOTICS` bằng **PyCharm** (hoặc terminal):

1. Tạo và kích hoạt môi trường ảo Python (nếu chưa có):
   ```powershell
   cd AI-ROBOTICS
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```
2. Cài đặt các thư viện cần thiết:
   ```powershell
   pip install -r requirements.txt
   ```
3. Chạy server AI (mặc định chạy ở `http://localhost:5000`):
   ```powershell
   python app.py
   ```
   *(Trong PyCharm, bạn có thể nhấn nút Run trực tiếp trên file `AI-ROBOTICS/app.py`)*

### 2. Chạy Web Node.js

1. Cài đặt dependencies ở thư mục gốc:
   ```powershell
   npm install
   ```
2. Cấu hình file `.env` (thông tin kết nối database, port...).
3. Khởi động server web:
   ```powershell
   npm start
   ```
   Web sẽ chạy và gọi sang API nhận diện tại `http://localhost:5000/detect`.

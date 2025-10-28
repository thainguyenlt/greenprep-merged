import express from "express";
import mysql from "mysql2";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Xác định đường dẫn tuyệt đối đến thư mục "ui"
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uiPath = path.join(__dirname, "ui");

// Cấu hình kết nối MySQL
const dbConfig = {
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "greenprep",
};

// Hàm kết nối lại MySQL nhiều lần cho tới khi thành công
let db;
function connectWithRetry() {
  db = mysql.createConnection(dbConfig);

  db.connect((err) => {
    if (err) {
      console.error("❌ Lỗi kết nối MySQL:", err.message);
      console.log("🔁 Thử kết nối lại sau 5 giây...");
      setTimeout(connectWithRetry, 5000);
    } else {
      console.log("✅ Kết nối MySQL thành công!");
    }
  });

  db.on("error", (err) => {
    console.error("⚠️ Lỗi MySQL:", err);
    if (err.code === "PROTOCOL_CONNECTION_LOST") {
      connectWithRetry();
    } else {
      throw err;
    }
  });
}

connectWithRetry();

// API mẫu để kiểm tra backend
app.get("/api/test", (req, res) => {
  res.json({ message: "✅ API backend đang hoạt động!" });
});

// Phục vụ giao diện tĩnh trong thư mục ui/
app.use(express.static(uiPath));
app.get("*", (req, res) => {
  res.sendFile(path.join(uiPath, "index.html"));
});

// Khởi chạy server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`)
);

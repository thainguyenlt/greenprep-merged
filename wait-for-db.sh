#!/bin/sh
# Đợi MySQL sẵn sàng trước khi khởi chạy Node.js
echo "⏳ Đang chờ MySQL khởi động..."
until nc -z -v -w30 db 3306
do
  echo "❌ Chưa kết nối được, thử lại sau 3s..."
  sleep 3
done

echo "✅ MySQL đã sẵn sàng!"
exec "$@"

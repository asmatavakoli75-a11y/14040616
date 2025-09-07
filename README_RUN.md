# Run Frontend + Backend

## Frontend
# Adjust to your actual frontend directory if different
npm install
npm run dev

## Backend
# If your backend is in ./server or another folder, install and run there:
cd server
npm install
cp .env.example .env  # if exists; otherwise define necessary env vars like MONGO_URI
npm run dev || npm start

# Proxy (optional):
# If frontend is Vite and you want /api to hit backend at http://localhost:5000,
# add a vite.config.* with a server.proxy for '/api'.

## Installer notes
- سرور اگر `installer.lock` وجود نداشته باشد، فقط مسیرهای نصب را فعال می‌کند.
- بعد از ساختن `installer.lock`، **یک بار سرور را ری‌استارت کنید** تا مسیرهای اصلی لود شوند.
- اگر اتصال MongoDB خطا دهد، اکنون لاگ دقیق چاپ می‌شود (بدون خروج خاموش).

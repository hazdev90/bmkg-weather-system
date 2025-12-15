# 📥 Cara Download & Install - Sistem Informasi Cuaca BMKG

## 🎯 File Download

**File ZIP Project:** `bmkg-weather-system.zip` (28 KB)

Lokasi file: `/vercel/sandbox/bmkg-weather-system.zip`

---

## 📋 Langkah-Langkah Install

### 1️⃣ **Download & Extract**

```bash
# Download file ZIP (sesuaikan dengan cara Anda mendapatkan file)
# Kemudian extract:
unzip bmkg-weather-system.zip -d bmkg-weather-system
cd bmkg-weather-system
```

### 2️⃣ **Install Backend**

```bash
cd backend

# Install dependencies
npm install

# Setup environment
cp .env.example .env

# Edit .env jika perlu (opsional untuk email notifikasi)
nano .env
```

**Isi file `.env` (minimal):**
```env
PORT=3001
NODE_ENV=development
```

**Isi file `.env` (dengan email notifikasi):**
```env
PORT=3001
NODE_ENV=development

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=BMKG Alert <your-email@gmail.com>
ALERT_EMAILS=recipient@example.com
CHECK_INTERVAL_MINUTES=15
```

### 3️⃣ **Install Frontend**

```bash
cd ../frontend

# Install dependencies
npm install

# Setup environment
cp .env.example .env
```

**Isi file `.env`:**
```env
REACT_APP_API_URL=http://localhost:3001/api
```

### 4️⃣ **Jalankan Aplikasi**

Buka **2 terminal**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Output yang diharapkan:
```
🚀 Server running on port 3001
📧 Email notifications: Enabled
⏰ Alert check interval: 15 minutes
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Aplikasi akan otomatis terbuka di browser: `http://localhost:3000`

---

## 🔧 Troubleshooting

### ❌ Error: `npm: command not found`
**Solusi:** Install Node.js terlebih dahulu
```bash
# Ubuntu/Debian
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# macOS
brew install node

# Windows
# Download dari: https://nodejs.org/
```

### ❌ Error: `Cannot find module`
**Solusi:** Install ulang dependencies
```bash
rm -rf node_modules package-lock.json
npm install
```

### ❌ Backend tidak bisa diakses dari frontend
**Solusi:** 
1. Pastikan backend sudah running di port 3001
2. Cek file `.env` di frontend, pastikan `REACT_APP_API_URL=http://localhost:3001/api`
3. Restart frontend: `Ctrl+C` lalu `npm start` lagi

### ❌ Email tidak terkirim
**Solusi:**
1. Untuk Gmail, gunakan **App Password**, bukan password biasa
2. Aktifkan 2-Factor Authentication
3. Generate App Password di: https://myaccount.google.com/apppasswords
4. Pastikan port 587 tidak diblokir firewall

---

## 📦 Isi Project

```
bmkg-weather-system/
├── README.md                    # Dokumentasi lengkap
├── CARA_DOWNLOAD.md            # File ini
├── backend/                    # Backend API (Node.js + Express)
│   ├── src/
│   │   ├── server.ts          # Entry point
│   │   ├── routes/api.ts      # API endpoints
│   │   ├── services/          # Business logic
│   │   └── types/             # TypeScript types
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── .env                   # Buat dari .env.example
│
└── frontend/                   # Frontend (React + Tailwind)
    ├── src/
    │   ├── App.tsx            # Main component
    │   ├── components/        # React components
    │   ├── services/api.ts    # API client
    │   └── types/             # TypeScript types
    ├── public/
    ├── package.json
    ├── tailwind.config.js
    ├── .env.example
    └── .env                   # Buat dari .env.example
```

---

## ✨ Fitur Aplikasi

1. **🌧️ Prakiraan Cuaca**
   - Prakiraan 3 hari untuk seluruh Indonesia
   - Update setiap 3 jam
   - Data: suhu, kelembaban, angin, awan

2. **🌍 Monitoring Gempa Bumi**
   - Gempa terkini real-time
   - Gempa M 5.0+ (15 gempa terakhir)
   - Gempa yang dirasakan masyarakat
   - Shakemap visualisasi

3. **⚠️ Peringatan Dini Bencana**
   - Peringatan cuaca ekstrem dari BMKG
   - Auto-refresh setiap 5 menit
   - Tingkat keparahan: Extreme, Severe, Moderate, Minor

4. **📧 Notifikasi Email Otomatis**
   - Email otomatis saat ada peringatan baru
   - Pengecekan berkala setiap 15 menit
   - Filter berdasarkan wilayah

---

## 🧪 Test Aplikasi

### Test Backend (gunakan curl atau browser)

```bash
# Health check
curl http://localhost:3001/api/health

# Get semua data gempa
curl http://localhost:3001/api/earthquakes/all

# Get peringatan dini
curl http://localhost:3001/api/alerts?lang=id

# Trigger manual check peringatan
curl -X POST http://localhost:3001/api/alerts/check
```

### Test Frontend

1. Buka browser: `http://localhost:3000`
2. Tab **Peringatan Dini**: Lihat peringatan aktif dari BMKG
3. Tab **Gempa Bumi**: Pilih kategori gempa
4. Tab **Prakiraan Cuaca**: Masukkan kode wilayah (contoh: `3171010001`)

---

## 📞 Bantuan

Jika ada masalah:
1. Pastikan Node.js versi 18+ sudah terinstall: `node --version`
2. Pastikan npm sudah terinstall: `npm --version`
3. Cek log error di terminal
4. Baca file `README.md` untuk dokumentasi lengkap

---

## 📄 Lisensi

MIT License - Bebas digunakan untuk tujuan edukasi dan komersial.

**Data Source:** BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)

**Disclaimer:** Aplikasi ini untuk tujuan edukasi. Untuk informasi resmi, kunjungi https://www.bmkg.go.id/

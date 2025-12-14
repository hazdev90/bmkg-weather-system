# 🌤️ Sistem Informasi Cuaca & Peringatan Bencana BMKG Indonesia

Aplikasi web real-time untuk monitoring cuaca, gempa bumi, dan peringatan dini bencana di Indonesia menggunakan data dari BMKG (Badan Meteorologi, Klimatologi, dan Geofisika).

## ✨ Fitur Utama

### 1. 🌧️ Prakiraan Cuaca
- Prakiraan cuaca 3 hari untuk wilayah desa/kelurahan di seluruh Indonesia
- Data detail: suhu, kelembaban, kecepatan angin, tutupan awan, jarak pandang
- Update setiap 3 jam
- Visualisasi cuaca dengan emoji dan informasi lengkap

### 2. 🌍 Monitoring Gempa Bumi
- **Gempa Terkini**: Informasi gempa terbaru yang terjadi
- **Gempa M 5.0+**: Daftar 15 gempa dengan magnitudo 5.0 atau lebih
- **Gempa Dirasakan**: Gempa yang dirasakan oleh masyarakat
- Informasi lengkap: magnitudo, kedalaman, lokasi, potensi tsunami
- Shakemap untuk visualisasi intensitas gempa

### 3. ⚠️ Peringatan Dini Bencana
- Peringatan cuaca ekstrem dari BMKG
- Sistem CAP (Common Alerting Protocol)
- Informasi tingkat keparahan (Extreme, Severe, Moderate, Minor)
- Detail wilayah terdampak dan instruksi keselamatan
- Auto-refresh setiap 5 menit

### 4. 📧 Notifikasi Email Otomatis
- Pengiriman email otomatis saat ada peringatan bencana baru
- Pengecekan berkala setiap 15 menit (dapat dikonfigurasi)
- Email dengan format HTML yang informatif
- Filter berdasarkan wilayah

## 🏗️ Teknologi

### Backend
- **Node.js** + **Express.js** (TypeScript)
- **Axios** untuk HTTP requests
- **xml2js** untuk parsing XML/CAP data
- **Node-cron** untuk scheduling
- **Nodemailer** untuk email notifications

### Frontend
- **React** (TypeScript)
- **Tailwind CSS** untuk styling
- **Axios** untuk API calls
- Responsive design untuk semua ukuran layar

### Data Source
- BMKG Public APIs
  - Weather API: `https://api.bmkg.go.id/publik/prakiraan-cuaca`
  - Earthquake API: `https://data.bmkg.go.id/DataMKG/TEWS/`
  - Disaster Alerts: `https://www.bmkg.go.id/alerts/nowcast/`

## 📦 Instalasi

### Prerequisites
- Node.js 18+ dan npm
- Git

### 1. Clone Repository
```bash
git clone <repository-url>
cd <project-folder>
```

### 2. Setup Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file dengan konfigurasi Anda
nano .env
```

**Konfigurasi `.env` untuk Backend:**
```env
PORT=3001
NODE_ENV=development

# Email Configuration (opsional, untuk notifikasi)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=BMKG Alert System <your-email@gmail.com>

# Email penerima notifikasi (pisahkan dengan koma)
ALERT_EMAILS=recipient1@example.com,recipient2@example.com

# Interval pengecekan (dalam menit)
CHECK_INTERVAL_MINUTES=15
```

**Catatan untuk Gmail:**
- Gunakan App Password, bukan password akun biasa
- Aktifkan 2-Factor Authentication di akun Gmail
- Generate App Password di: https://myaccount.google.com/apppasswords

### 3. Setup Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file
nano .env
```

**Konfigurasi `.env` untuk Frontend:**
```env
REACT_APP_API_URL=http://localhost:3001/api
```

## 🚀 Menjalankan Aplikasi

### Development Mode

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Backend akan berjalan di `http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

Frontend akan berjalan di `http://localhost:3000`

### Production Mode

**Build Backend:**
```bash
cd backend
npm run build
npm start
```

**Build Frontend:**
```bash
cd frontend
npm run build

# Serve dengan static server
npx serve -s build -l 3000
```

## 📖 Penggunaan

### 1. Peringatan Dini Bencana
- Buka aplikasi, tab "Peringatan Dini" akan aktif secara default
- Lihat semua peringatan cuaca aktif dari BMKG
- Data diperbarui otomatis setiap 5 menit
- Klik "Refresh" untuk update manual

### 2. Monitoring Gempa Bumi
- Klik tab "Gempa Bumi"
- Pilih kategori: Gempa Terkini, M 5.0+, atau Dirasakan
- Lihat detail gempa termasuk shakemap (jika tersedia)
- Data diperbarui otomatis setiap 5 menit

### 3. Prakiraan Cuaca
- Klik tab "Prakiraan Cuaca"
- Masukkan kode wilayah tingkat desa/kelurahan (13 digit)
- Contoh: `3171010001` untuk Jakarta Pusat
- Lihat prakiraan 3 hari dengan interval 3 jam

**Cara Mendapatkan Kode Wilayah:**
1. Kunjungi https://data.bmkg.go.id/prakiraan-cuaca/
2. Cari wilayah Anda
3. Salin kode wilayah (13 digit)

### 4. Notifikasi Email
Jika sudah dikonfigurasi, sistem akan:
- Memeriksa peringatan baru setiap 15 menit
- Mengirim email otomatis ke alamat yang terdaftar
- Menyimpan riwayat peringatan yang sudah dikirim
- Tidak mengirim duplikat untuk peringatan yang sama

## 🔧 API Endpoints

### Health Check
```
GET /api/health
```

### Weather
```
GET /api/weather/:regionCode
```

### Earthquakes
```
GET /api/earthquakes/latest    # Gempa terkini
GET /api/earthquakes/recent    # 15 gempa M 5.0+
GET /api/earthquakes/felt      # Gempa yang dirasakan
GET /api/earthquakes/all       # Semua data gempa
```

### Disaster Alerts
```
GET /api/alerts?lang=id|en     # Peringatan dini
POST /api/alerts/check         # Trigger manual check
```

## 📁 Struktur Proyek

```
.
├── backend/
│   ├── src/
│   │   ├── services/
│   │   │   ├── bmkgService.ts          # BMKG API integration
│   │   │   ├── notificationService.ts  # Email notifications
│   │   │   └── schedulerService.ts     # Cron scheduler
│   │   ├── routes/
│   │   │   └── api.ts                  # API routes
│   │   ├── types/
│   │   │   └── bmkg.types.ts           # TypeScript types
│   │   └── server.ts                   # Express server
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── DisasterAlerts.tsx      # Peringatan dini
│   │   │   ├── EarthquakeMonitor.tsx   # Monitoring gempa
│   │   │   └── WeatherDashboard.tsx    # Prakiraan cuaca
│   │   ├── services/
│   │   │   └── api.ts                  # API client
│   │   ├── types/
│   │   │   └── bmkg.types.ts           # TypeScript types
│   │   ├── App.tsx                     # Main app
│   │   └── index.tsx                   # Entry point
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

## 🧪 Testing

### Test Backend Endpoints

```bash
# Health check
curl http://localhost:3001/api/health

# Get all earthquake data
curl http://localhost:3001/api/earthquakes/all

# Get disaster alerts
curl http://localhost:3001/api/alerts?lang=id

# Trigger manual alert check
curl -X POST http://localhost:3001/api/alerts/check
```

### Test Email Notifications

1. Pastikan konfigurasi email sudah benar di `.env`
2. Jalankan backend
3. Tunggu scheduler berjalan atau trigger manual:
```bash
curl -X POST http://localhost:3001/api/alerts/check
```

## 🐛 Troubleshooting

### Backend tidak bisa mengirim email
- Pastikan EMAIL_HOST, EMAIL_USER, dan EMAIL_PASSWORD sudah benar
- Untuk Gmail, gunakan App Password
- Cek firewall/network untuk port 587

### Frontend tidak bisa connect ke backend
- Pastikan backend sudah berjalan di port 3001
- Cek REACT_APP_API_URL di `.env` frontend
- Pastikan CORS sudah diaktifkan di backend

### Data cuaca tidak ditemukan
- Pastikan kode wilayah benar (13 digit)
- Cek koneksi internet
- Coba kode wilayah lain

### Tidak ada peringatan dini
- Ini normal jika tidak ada peringatan aktif dari BMKG
- Sistem akan menampilkan "Tidak Ada Peringatan Aktif"

## 📝 Catatan Penting

1. **Kredit Data**: Semua data berasal dari BMKG (Badan Meteorologi, Klimatologi, dan Geofisika). Wajib mencantumkan sumber data saat menggunakan aplikasi ini.

2. **Rate Limiting**: BMKG API memiliki rate limit 60 requests per menit per IP. Aplikasi ini sudah mengatur interval yang aman.

3. **Data Real-time**: Data diperbarui sesuai dengan update dari BMKG. Tidak semua data tersedia real-time.

4. **Email Notifications**: Fitur notifikasi email bersifat opsional. Aplikasi tetap berfungsi tanpa konfigurasi email.

## 🔗 Referensi

- [BMKG Data Portal](https://data.bmkg.go.id/)
- [BMKG Official Website](https://www.bmkg.go.id/)
- [BMKG GitHub](https://github.com/infoBMKG)
- [Common Alerting Protocol (CAP)](https://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2.html)

## 📄 Lisensi

MIT License

## 👨‍💻 Kontribusi

Kontribusi sangat diterima! Silakan buat issue atau pull request.

## 📧 Kontak

Untuk pertanyaan atau dukungan, silakan buat issue di repository ini.

---

**Disclaimer**: Aplikasi ini dibuat untuk tujuan edukasi dan informasi. Untuk informasi resmi dan terkini, selalu rujuk ke website resmi BMKG di https://www.bmkg.go.id/

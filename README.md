# Travel Umroh - Umrona Clone

Aplikasi pemesanan umroh berbasis mobile mirip [umrona.com](https://umrona.com), dibangun dengan **React Native (Expo)** untuk mobile app dan **Node.js/Express** untuk backend API, dengan database **MySQL**.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile | React Native, Expo SDK 52, React Navigation |
| Backend | Node.js, Express.js, JWT Auth |
| Database | MySQL / MariaDB |
| Icons | Expo Vector Icons |

## Fitur

### Mobile App (13 Screens)
- **Beranda** - Banner slider, menu grid, paket unggulan, testimoni, "Mengapa Umroh"
- **Paket Umroh** - Listing paket dengan search & filter
- **Detail Paket** - Info hotel, maskapai, fasilitas, jadwal keberangkatan
- **Booking** - Form booking multi-jemaah, input data paspor
- **Konfirmasi Booking** - Ringkasan & cara pembayaran
- **Booking Saya** - Status & daftar booking user
- **Detail Booking** - Info lengkap & data jemaah
- **Login / Register** - Autentikasi user
- **Profil** - Info akun & menu navigasi
- **Tentang Umrona** - Info perusahaan, visi, misi, kontak
- **Pusat Bantuan** - FAQ accordion
- **Kantor Perwakilan** - Daftar kantor cabang
- **Dompet** - Saldo komisi & riwayat transaksi

### Backend API (14 Tabel MySQL)
- Auth (register, login, profile)
- Packages (CRUD, featured, search)
- Bookings (create, list, detail)
- Banners, Branches, FAQs, Testimonials
- Wallet & Referral system
- Notifications

## Struktur Proyek

```
umrona/
├── backend/
│   ├── config/database.js          # Koneksi MySQL pool
│   ├── controllers/                 # 9 controllers
│   ├── database/schema.sql          # Schema database
│   ├── middleware/auth.js           # JWT middleware
│   ├── routes/                      # 9 route files
│   ├── seeds/seed.js                # Sample data
│   ├── server.js                    # Entry point
│   └── package.json
│
└── mobile/
    ├── App.js                       # Navigation setup
    ├── app.json                     # Expo config
    └── src/
        ├── context/AuthContext.js   # Auth state
        ├── screens/                 # 13 screens
        ├── services/api.js          # Axios API client
        └── theme/colors.js          # Warna tema
```

## Cara Install & Jalankan

### Prerequisites
- Node.js v18+
- MySQL / MariaDB
- Expo Go (di HP) atau Android/iOS emulator

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
```

Setup database:
```bash
mysql -u root -e "CREATE DATABASE umrona_db"
mysql -u root umrona_db < database/schema.sql
npm run seed
```

Jalankan server:
```bash
npm run dev
# Server berjalan di http://localhost:5000
```

### 2. Mobile App

```bash
cd mobile
npm install
npx expo start
```

Scan QR code dengan Expo Go (Android/iOS) atau tekan `w` untuk membuka di browser.

### Test Login

```
Email: admin@umrona.com
Password: password123
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Registrasi user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/profile` | Profil user |
| GET | `/api/packages` | List paket |
| GET | `/api/packages/featured` | Paket unggulan |
| GET | `/api/packages/:slug` | Detail paket |
| POST | `/api/bookings` | Buat booking |
| GET | `/api/bookings` | List booking user |
| GET | `/api/bookings/:id` | Detail booking |
| GET | `/api/banners` | List banner |
| GET | `/api/branches` | List kantor |
| GET | `/api/faqs` | List FAQ |
| GET | `/api/wallet` | Saldo dompet |

## Screenshots

| Home | Paket | Detail | Booking |
|------|-------|--------|---------|
| Beranda | List Paket | Detail Paket | Form Booking |

## License

MIT

# E-SIMPATI

**Sistem Informasi Manajemen Pendidikan dan Bantuan Terintegrasi**

E-SIMPATI adalah platform web yang menghubungkan donatur dengan siswa kurang mampu melalui sekolah-sekolah yang terdaftar, memungkinkan penyaluran bantuan pendidikan secara transparan dan terkelola.

## Tech Stack

| Layer | Teknologi |
|-------|-----------|
| Backend | Laravel 11 |
| Frontend | Inertia.js + React.js |
| Database | MySQL |
| Tabel Data | TanStack Table v8 |
| Styling | Tailwind CSS |
| Autentikasi | Laravel Sanctum (session) |
| OAuth | Google via Laravel Socialite |
| Background Jobs | Laravel Jobs + Scheduler |

## Fitur Utama

### Admin
- Dashboard statistik (total siswa, siswa terbantu, donatur aktif, total donasi)
- Manajemen pendaftaran sekolah (approve/reject)
- Filter pendaftaran berdasarkan status

### Sekolah
- Registrasi & menunggu approval admin
- CRUD data siswa yang membutuhkan bantuan
- Dashboard dengan status setiap siswa

### Donatur
- Daftar siswa dengan filter dinamis (kota, jenjang, jenis kebutuhan) menggunakan TanStack Table
- Detail siswa & proses donasi
- Payment gateway simulasi dengan countdown 30 menit real-time
- Auto-cancel donasi timeout (background job)
- Riwayat donasi

## Cara Install

```bash
# 1. Clone repository
git clone [repo-url]
cd e-simpati

# 2. Install PHP dependencies
composer install

# 3. Install JS dependencies
npm install

# 4. Konfigurasi environment
cp .env.example .env
php artisan key:generate
```

### 5. Konfigurasi database di .env

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=e_simpati
DB_USERNAME=root
DB_PASSWORD=your_password
```

### 6. Konfigurasi Google OAuth di .env

Buat OAuth credentials di [Google Cloud Console](https://console.cloud.google.com/):

```env
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_REDIRECT_URI=http://localhost:8000/auth/google/callback
```

### 7. Jalankan migrasi & seeder

```bash
php artisan migrate --seed
```

### 8. Jalankan aplikasi

```bash
# Terminal 1 - Laravel server
php artisan serve

# Terminal 2 - Vite dev server
npm run dev

# (Opsional) Terminal 3 - Queue worker untuk background jobs
php artisan queue:work

# (Opsional) Terminal 4 - Scheduler
php artisan schedule:work
```

Buka browser ke `http://localhost:8000`

## Akun Default

| Peran | Email | Password |
|-------|-------|----------|
| Admin | admin@simpati.com | admin123 |
| Sekolah (demo) | sdn1bandung@simpati.com | sekolah123 |
| Sekolah (demo) | smpn2jakarta@simpati.com | sekolah123 |
| Donatur (demo) | donatur1@simpati.com | donatur123 |
| Donatur (demo) | donatur2@simpati.com | donatur123 |

## Struktur Halaman

```
resources/js/
├── app.jsx                    # Entry point Inertia
├── Layouts/
│   ├── AdminLayout.jsx
│   ├── SekolahLayout.jsx
│   └── DonaturLayout.jsx
└── Pages/
    ├── Auth/
    │   ├── Login.jsx
    │   ├── RegisterDonatur.jsx
    │   └── RegisterSekolah.jsx
    ├── Admin/
    │   ├── Dashboard.jsx
    │   └── Pendaftaran.jsx
    ├── Sekolah/
    │   ├── Dashboard.jsx
    │   ├── TambahSiswa.jsx
    │   └── EditSiswa.jsx
    └── Donatur/
        ├── Dashboard.jsx       # TanStack Table + filter dinamis
        ├── DetailSiswa.jsx
        ├── PaymentGateway.jsx  # Countdown 30 menit
        └── Riwayat.jsx
```

## Business Logic

- **Race condition protection**: `DB::transaction()` + `lockForUpdate()` saat proses donasi
- **Auto-cancel**: Job `AutoCancelDonasiTimeout` berjalan setiap menit via Laravel Scheduler
- **Role-based access**: Middleware `RoleMiddleware` untuk admin/sekolah/donatur
- **Sekolah approval**: Middleware `CheckSekolahApproved` sebelum kelola data siswa

## Catatan Mingguan

### Minggu 1 — 13–17 April 2026

| Hari | Kegiatan |
|------|----------|
| Senin, 13 Apr | Instalasi PHP 8.x dan konfigurasi environment lokal |
| Selasa, 14 Apr | Instalasi Composer dan verifikasi dependensi PHP |
| Rabu, 15 Apr | Instalasi Laragon, setup virtual host dan MySQL lokal |
| Kamis, 16 Apr | Buat repository GitHub, initial commit, konfigurasi `.gitignore` |
| Jumat, 17 Apr | Push project ke GitHub, sinkronisasi branch main |

---

## Tim Pengembang

**Kelompok 489 - PPL**

| No | Nama | FR |
|----|------|----|
| 1 | Nadya Maulida Rahmadien | FR-01, FR-02 |
| 2 | Dwi Rani Amelia | FR-03, FR-03b, FR-04 |
| 3 | Muhammad Garcia Lubis | FR-05, FR-06 |
| 4 | Farhan | FR-07, FR-08 |
| 5 | Alvia Ulan Dari | FR-09, FR-10 |
| 6 | Muhammad Wildan Naufal Maula | FR-11, FR-12 |
| 7 | Fajar Maulana | FR-13, Project Manager |

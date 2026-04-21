# Struktur Project E-SIMPATI

> **Catatan:** File ini berisi struktur folder dan file project. Update file ini setiap kali ada perubahan struktur.
> 
> **Untuk AI Assistant:** Copy seluruh isi file ini ke prompt agar AI memahami struktur project dan tahu file mana yang harus diubah.

---

## Tech Stack

- **Backend:** Laravel 11 (PHP 8.2+)
- **Frontend:** React.js + Inertia.js
- **Database:** MySQL
- **Styling:** Tailwind CSS
- **Table:** TanStack Table v8
- **Auth:** Laravel Sanctum + Google OAuth (Socialite)

---

## Struktur Folder Utama

```
E-SIMPATI/
├── app/                    # Backend Laravel
├── bootstrap/              # Bootstrap Laravel
├── config/                 # Konfigurasi Laravel
├── database/               # Migrasi, Seeder, Factory
├── public/                 # Assets publik
├── resources/              # Frontend (React, Views, CSS)
├── routes/                 # Definisi routes
├── storage/                # File storage
├── tests/                  # Unit & Feature tests
├── .env                    # Environment variables
├── composer.json           # PHP dependencies
├── package.json            # JS dependencies
└── vite.config.js          # Vite configuration
```

---

## Backend (app/)

```
app/
├── Data/
│   └── KotaKabupaten.php           # Data kota/kabupaten Indonesia untuk validasi
│
├── Http/
│   ├── Controllers/
│   │   ├── Auth/
│   │   │   ├── AuthenticatedSessionController.php   # Login, Logout, Google OAuth
│   │   │   ├── PasswordResetLinkController.php      # Lupa password
│   │   │   ├── RegisterDonaturController.php        # Registrasi donatur
│   │   │   └── RegisterSekolahController.php        # Registrasi sekolah
│   │   │
│   │   ├── AdminController.php      # Dashboard admin, approve/reject sekolah
│   │   ├── AkunController.php       # Manajemen akun user
│   │   ├── Controller.php           # Base controller
│   │   ├── DonasiController.php     # Proses donasi, payment, cancel
│   │   ├── DonaturController.php    # Dashboard donatur, list siswa, riwayat
│   │   └── SekolahController.php    # CRUD siswa untuk sekolah
│   │
│   ├── Middleware/
│   │   ├── CheckSekolahApproved.php     # Cek sekolah sudah di-approve
│   │   ├── HandleInertiaRequests.php    # Inertia middleware
│   │   ├── RedirectIfAuthenticated.php  # Redirect user yang sudah login
│   │   └── RoleMiddleware.php           # Cek role user (admin/sekolah/donatur)
│   │
│   └── Requests/                    # Form request validation
│
├── Jobs/
│   └── AutoCancelDonasiTimeout.php  # Job untuk auto-cancel donasi yang timeout
│
├── Models/
│   ├── Donasi.php      # Model donasi (relasi ke User & Siswa)
│   ├── Sekolah.php     # Model sekolah (relasi ke User & Siswa)
│   ├── Siswa.php       # Model siswa (relasi ke Sekolah & Donasi)
│   └── User.php        # Model user (admin/sekolah/donatur)
│
└── Providers/
    └── AppServiceProvider.php
```

---

## Frontend (resources/js/)

```
resources/js/
├── app.jsx                 # Entry point Inertia.js
├── bootstrap.js            # Bootstrap axios
│
├── Components/
│   ├── ApplicationLogo.jsx
│   ├── Checkbox.jsx
│   ├── DangerButton.jsx
│   ├── Dropdown.jsx
│   ├── InputError.jsx
│   ├── InputLabel.jsx
│   ├── KotaAutocomplete.jsx    # Autocomplete kota/kabupaten
│   ├── Modal.jsx
│   ├── NavLink.jsx
│   ├── PrimaryButton.jsx
│   ├── ResponsiveNavLink.jsx
│   ├── SecondaryButton.jsx
│   └── TextInput.jsx
│
├── data/
│   └── kotaKabupaten.js        # Data 514 kota/kabupaten Indonesia
│
├── Layouts/
│   ├── AdminLayout.jsx         # Layout untuk halaman admin
│   ├── DonaturLayout.jsx       # Layout untuk halaman donatur
│   └── SekolahLayout.jsx       # Layout untuk halaman sekolah
│
└── Pages/
    ├── Admin/
    │   ├── Akun.jsx            # Manajemen akun (CRUD user)
    │   ├── Dashboard.jsx       # Dashboard statistik admin
    │   └── Pendaftaran.jsx     # Approve/reject pendaftaran sekolah
    │
    ├── Auth/
    │   ├── ForgotPassword.jsx      # Halaman lupa password
    │   ├── Login.jsx               # Halaman login
    │   ├── RegisterDonatur.jsx     # Registrasi donatur
    │   └── RegisterSekolah.jsx     # Registrasi sekolah
    │
    ├── Donatur/
    │   ├── Dashboard.jsx       # List siswa + filter (TanStack Table)
    │   ├── DetailSiswa.jsx     # Detail siswa + tombol donasi
    │   ├── PaymentGateway.jsx  # Simulasi payment + countdown 30 menit
    │   └── Riwayat.jsx         # Riwayat donasi donatur
    │
    └── Sekolah/
        ├── Dashboard.jsx       # List siswa milik sekolah
        ├── EditSiswa.jsx       # Edit data siswa
        └── TambahSiswa.jsx     # Tambah siswa baru
```

---

## Database (database/)

```
database/
├── migrations/
│   ├── 0001_01_01_000000_create_users_table.php
│   ├── 0001_01_01_000001_create_cache_table.php
│   ├── 0001_01_01_000002_create_jobs_table.php
│   ├── 2024_01_01_000001_create_sekolahs_table.php
│   ├── 2024_01_01_000002_create_siswas_table.php
│   └── 2024_01_01_000003_create_donasis_table.php
│
└── seeders/
    ├── AdminSeeder.php         # Seed akun admin
    ├── DatabaseSeeder.php      # Main seeder
    └── DemoSeeder.php          # Seed data demo (sekolah, siswa, donatur)
```

---

## Routes (routes/)

```
routes/
├── console.php     # Artisan commands & scheduler
└── web.php         # Web routes (semua route aplikasi)
```

### Route Groups di web.php:

| Group | Middleware | Deskripsi |
|-------|------------|-----------|
| `/` | guest | Redirect ke login |
| `/login`, `/register/*` | guest | Halaman auth |
| `/admin/*` | auth, role:admin | Halaman admin |
| `/sekolah/*` | auth, role:sekolah, sekolah-approved | Halaman sekolah |
| `/donatur/*` | auth, role:donatur | Halaman donatur |

---

## Config (config/)

```
config/
├── app.php         # Konfigurasi aplikasi
├── auth.php        # Konfigurasi autentikasi
├── database.php    # Konfigurasi database
├── services.php    # Konfigurasi Google OAuth
└── session.php     # Konfigurasi session
```

---

## Relasi Database

```
User (1) ──────── (1) Sekolah
  │                     │
  │                     │ (1:N)
  │                     ▼
  │               Siswa (N)
  │                     │
  │ (1:N)               │ (1:N)
  ▼                     ▼
Donasi (N) ◄──────────────┘

User.peran: 'admin' | 'sekolah' | 'donatur'
Sekolah.status_akun: 'pending' | 'approved' | 'rejected'
Siswa.status: 'butuh_bantuan' | 'proses_donasi' | 'terbantu'
Donasi.status: 'pending' | 'berhasil' | 'dibatalkan' | 'timeout'
```

---

## File Penting untuk Modifikasi

### Menambah Halaman Baru:
1. Buat file di `resources/js/Pages/[Role]/NamaHalaman.jsx`
2. Tambah route di `routes/web.php`
3. Buat controller method di `app/Http/Controllers/`

### Menambah Field Database:
1. Buat migration: `php artisan make:migration add_field_to_table`
2. Update Model di `app/Models/`
3. Update Seeder jika perlu di `database/seeders/`

### Menambah Validasi Form:
1. Frontend: Edit file di `resources/js/Pages/`
2. Backend: Edit controller di `app/Http/Controllers/`

### Menambah Komponen UI:
1. Buat file di `resources/js/Components/`
2. Import dan gunakan di Pages

---

## Commands Penting

```bash
# Development
php artisan serve          # Jalankan server
npm run dev                # Jalankan Vite

# Database
php artisan migrate        # Jalankan migrasi
php artisan migrate:fresh --seed  # Reset & seed ulang
php artisan db:seed        # Jalankan seeder saja

# Cache
php artisan config:clear   # Clear config cache
php artisan cache:clear    # Clear application cache
php artisan route:clear    # Clear route cache
php artisan view:clear     # Clear view cache

# Generate
php artisan make:controller NamaController
php artisan make:model NamaModel -m  # dengan migration
php artisan make:migration create_nama_table
php artisan make:seeder NamaSeeder

# Build
npm run build              # Build untuk production
```

---

## Library Tambahan

| Library | Kegunaan |
|---------|----------|
| SweetAlert2 | Alert/konfirmasi dialog yang menarik |
| TanStack Table | Tabel data dengan filter dan sorting |
| Tailwind CSS | Utility-first CSS framework |
| @iconify/react | Icon library dengan ribuan icon (mdi, heroicons, dll) |

---

**Terakhir diupdate:** 22 April 2026

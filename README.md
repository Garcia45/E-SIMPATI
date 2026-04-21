# E-SIMPATI

**Sistem Informasi Manajemen Pendidikan dan Bantuan Terintegrasi**

Platform web yang menghubungkan donatur dengan siswa kurang mampu melalui sekolah-sekolah terdaftar.

---

## Panduan Menjalankan Project dari Awal

### 1. Cek Prasyarat

Pastikan semua tools berikut sudah terinstall:

```bash
# Cek PHP (minimal 8.2)
php -v
# Output: PHP 8.2.x atau lebih tinggi

# Cek Composer
composer -V
# Output: Composer version 2.x.x

# Cek Node.js (minimal 18)
node -v
# Output: v18.x.x atau lebih tinggi

# Cek NPM
npm -v
# Output: 9.x.x atau lebih tinggi

# Cek MySQL (pastikan service berjalan)
mysql --version
# Output: mysql Ver 8.x.x
```

**Jika belum terinstall:**
- PHP & MySQL: Install [Laragon](https://laragon.org/download/) (Windows) atau [XAMPP](https://www.apachefriends.org/)
- Composer: https://getcomposer.org/download/
- Node.js: https://nodejs.org/

---

### 2. Clone & Setup Project

```bash
# Clone repository
git clone https://github.com/KELOMPOK-PPL-E/E-SIMPATI.git
cd E-SIMPATI

# Install PHP dependencies
composer install

# Install JavaScript dependencies
npm install
```

---

### 3. Konfigurasi Environment

```bash
# Copy file environment
cp .env.example .env

# Generate application key
php artisan key:generate
```

---

### 4. Setup Database

**Buat database MySQL:**

```bash
# Login ke MySQL
mysql -u root -p

# Buat database (di MySQL prompt)
CREATE DATABASE e_simpati;
EXIT;
```

**Edit file `.env`:**

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=e_simpati
DB_USERNAME=root
DB_PASSWORD=           # kosongkan jika tidak ada password
```

---

### 5. Jalankan Migrasi & Seeder

```bash
# Buat tabel dan isi data awal
php artisan migrate --seed
```

**Jika error, coba:**
```bash
# Reset dan migrasi ulang
php artisan migrate:fresh --seed
```

---

### 6. (Opsional) Setup Google OAuth

Untuk fitur login dengan Google:

1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih existing
3. Aktifkan Google+ API
4. Buat OAuth 2.0 credentials
5. Tambahkan ke `.env`:

```env
GOOGLE_CLIENT_ID=your-client-id
GOOGLE_CLIENT_SECRET=your-client-secret
GOOGLE_REDIRECT_URI=http://127.0.0.1:8000/auth/google/callback
```

---

### 7. Jalankan Aplikasi

**Buka 2 terminal:**

```bash
# Terminal 1 - Laravel Server
php artisan serve
# Output: Server running on [http://127.0.0.1:8000]

# Terminal 2 - Vite Dev Server (untuk hot reload)
npm run dev
# Output: VITE ready in xxx ms
```

**Buka browser:** http://127.0.0.1:8000

---

### 8. (Opsional) Background Jobs

Untuk fitur auto-cancel donasi timeout:

```bash
# Terminal 3 - Queue Worker
php artisan queue:work

# Terminal 4 - Scheduler (jalankan setiap menit)
php artisan schedule:work
```

---

## Akun Login Default

| Peran | Email | Password |
|-------|-------|----------|
| **Admin** | admin@simpati.com | password123 |
| Sekolah | sdn1bandung@simpati.com | sekolah123 |
| Sekolah | smpn2jakarta@simpati.com | sekolah123 |
| Donatur | donatur1@simpati.com | donatur123 |
| Donatur | donatur2@simpati.com | donatur123 |

---

## Build untuk Production

```bash
# Build assets
npm run build

# Clear cache
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear
```

---

## Troubleshooting

### Error: "SQLSTATE[HY000] [1049] Unknown database"
```bash
# Pastikan database sudah dibuat
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS e_simpati;"
```

### Error: "Vite manifest not found"
```bash
# Jalankan build atau dev server
npm run dev
# atau
npm run build
```

### Error: "Class not found"
```bash
composer dump-autoload
php artisan config:clear
```

### Error: "Mix manifest does not exist"
```bash
npm run build
```

### Port 8000 sudah digunakan
```bash
# Gunakan port lain
php artisan serve --port=8080
```

---

## Dokumentasi Tambahan

- **Struktur File:** Lihat `STRUKTUR_PROJECT.md`
- **Arsitektur:** Lihat `ARCHITECTURE.md`
- **Panduan AI:** Lihat `CLAUDE.md`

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

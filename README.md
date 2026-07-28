# Ibnu Sabrian - Developer Portfolio & Real-Time CMS

Aplikasi Web Portofolio Developer modern, interaktif, dan responsif dilengkapi dengan **Real-Time CMS Admin Panel** untuk mengelola seluruh konten portofolio secara langsung (CRUD) dengan dukungan **Mode Gelap & Terang (Dark & Light Theme Switcher)**.

---

## 🚀 Fitur Utama

- **Live Real-Time Sync**: Semua perubahan data dari Admin Panel langsung tersinkronkan secara otomatis ke tampilan web dalam hitungan detik (Auto Sync JSON Database).
- **Mode Gelap & Terang (Dark/Light Mode)**: Pengalihan tema yang mulus dengan kontras warna kartu, teks, serta elemen visual yang disesuaikan secara khusus.
- **Admin Panel CMS (Full CRUD)**:
  - **Profil Hero & ID Card**: Edit nama, role, bio, serta kelola **3 foto ID Card Hero** dengan auto-slideshow dan dukungan direct link (Google Drive, Unsplash, Dropbox, Upload dari HP/PC).
  - **Tentang (About)**: Edit tahun pengalaman, sertifikat, dan prinsip pengembangan.
  - **Tech Stack & Skills**: Tambah, ubah, dan hapus keahlian beserta kategori & persentase proficiency.
  - **Services**: Kelola layanan yang ditawarkan beserta ikon dan deskripsi.
  - **Experience**: Riwayat pengalaman kerja/pendidikan, posisi, dan periode.
  - **Projects**: Proyek terbaik beserta gambar, deskripsi, teknologi, dan link GitHub / Live Demo.
  - **Certificates**: Lisensi & Sertifikat beserta gambar pratinjau modal.
  - **Pesan Kontak**: Kotak masuk interaktif untuk membaca pesan dari pengunjung web.
  - **Social Links**: Link media sosial (GitHub, LinkedIn, Instagram, Email, WhatsApp).
- **Pengunggah & Formatter Gambar**: Pengubah otomatis URL Google Drive, Dropbox, Unsplash menjadi direct image link, serta fitur upload file gambar lokal.
- **Pesan Kontak Publik**: Form kontak langsung menyimpan pesan pengirim ke basis data.

---

## 🛠️ Teknologi yang Digunakan (Tech Stack)

- **Frontend**: React 19, TypeScript, Vite
- **Styling & Animasi**: Tailwind CSS v4, Motion (Framer Motion), Lucide React Icons
- **Backend Server**: Express.js (Node.js)
- **Database**: Local JSON File Database (`portfolio_db.json`) dengan Auto-Seed
- **Dev Tooling**: `tsx`, `esbuild`

---

## 💻 Cara Menjalankan di Lokal (Local Setup)

Ikuti langkah-langkah di bawah ini untuk menjalankan aplikasi di komputer lokal Anda:

### 1. Prasyarat System
Pastikan komputer Anda sudah terinstall:
- **Node.js** (Versi 18.x atau yang lebih baru)
- **npm** (biasanya otomatis terinstall bersama Node.js)

Cek versi Node.js dan npm:
```bash
node -v
npm -v
```

---

### 2. Install Dependensi
Buka terminal / Command Prompt di folder proyek ini, lalu jalankan:
```bash
npm install
```

---

### 3. Konfigurasi Environment (Opsional)
Salin berkas `.env.example` menjadi `.env` jika memerlukan variabel lingkungan kustom:
```bash
cp .env.example .env
```

---

### 4. Jalankan Mode Pengembang (Development Mode)
Jalankan perintah berikut untuk memulai server pengembang:
```bash
npm run dev
```

Aplikasi akan berjalan pada port **3000**:
> 🌐 **URL Lokal**: `http://localhost:3000`

---

## 🔑 Kredensial Akses Admin Panel

Untuk masuk ke **Admin Dashboard**, klik ikon gembok/admin di navigasi atas atau tombol admin, lalu gunakan kredensial berikut:

- **Username / Email**: `admin` ATAU `ibnusabrian` ATAU `admin@ibnusabrian.dev`
- **Password**: `admin123` ATAU `ibnu2026`

---

## 📦 Build & Mode Produksi (Production Build)

Jika Anda ingin membuat versi siap rilis (production) dan menjalankannya secara lokal:

1. **Kompilasi Proyek (Build)**:
   ```bash
   npm run build
   ```
   *Perintah ini akan melakukan kompilasi frontend Vite ke folder `dist` dan server backend Express menggunakan `esbuild` ke `dist/server.cjs`.*

2. **Jalankan Server Produksi**:
   ```bash
   npm start
   ```
   Aplikasi produksi akan berjalan di `http://localhost:3000`.

---

## 📁 Struktur Direktori Proyek

```text
.
├── src/
│   ├── admin/             # Komponen Admin Login & Dashboard CMS
│   ├── components/        # Komponen UI Portofolio (Hero, About, Projects, dll.)
│   ├── data/              # Initial seed data portofolio
│   ├── utils/             # Helper fungsi (Auto-format URL gambar Google Drive, dll.)
│   ├── types.ts           # Definisi interface TypeScript
│   ├── App.tsx            # Main Application Component & State Manager
│   ├── main.tsx           # React entry point
│   └── index.css          # Tailwind CSS & Custom Theme variables
├── server.ts              # Backend Express Server + Vite Middleware & API Endpoints
├── portfolio_db.json      # File Basis Data JSON (dibuat otomatis saat server berjalan)
├── package.json           # Dependensi & skrip proyek
└── README.md              # Dokumentasi petunjuk penggunaan
```

---

## ⚡ Ringkasan Perintah NPM

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan dev server pada `http://localhost:3000` dengan HMR |
| `npm run build` | Membuat bundel frontend & backend siap produksi |
| `npm start` | Menjalankan server produksi terkompilasi (`dist/server.cjs`) |
| `npm run lint` | Menjalankan validasi tipe data TypeScript (`tsc --noEmit`) |

---

Developed with ❤️ for **Ibnu Sabrian** Portfolio.

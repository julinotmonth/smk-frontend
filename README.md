# 🎓 SMK Angkasa Mojosari — Sistem Informasi Absensi

Proyek frontend **Sistem Informasi Absensi Sekolah** berbasis web menggunakan Vite + React + Tailwind CSS.

> **Proposal:** Rancang Bangun Sistem Informasi Absensi Sekolah Berbasis Web Dengan Menggunakan Metode Waterfall  
> **Studi Kasus:** SMK Angkasa Mojosari  
> **Oleh:** Muhamad Ananta Hidayatulloh — NIM 221080200060  
> **Prodi:** Informatika, Fakultas Sains dan Teknologi, Universitas Muhammadiyah Sidoarjo

---

## 🚀 Cara Menjalankan

```bash
# 1. Install dependencies
npm install

# 2. Jalankan dev server
npm run dev
# → http://localhost:3000
```

---

## 🔐 Demo Login

| Role  | Field    | Nilai          | Password   |
|-------|----------|----------------|------------|
| Admin | Username | `admin`        | `admin123` |
| Guru  | NIP      | `197001000001` | `guru123`  |

---

## 📁 Struktur Proyek

```
smk-absensi/
├── public/
│   └── logo-smk.svg
├── src/
│   ├── components/
│   │   ├── layout/       # Sidebar, Topbar, PageWrapper, ProtectedRoute
│   │   ├── shared/       # StatsCard, AttendanceStatusButton, EmptyState, Skeleton
│   │   └── ui/           # Modal, Badge, Toast
│   ├── pages/
│   │   ├── Login.jsx
│   │   ├── admin/        # Dashboard, Students, Teachers, Classes, Majors, Reports
│   │   └── guru/         # Dashboard, Attendance, Schedule, Reports, Profile
│   ├── hooks/            # useAuth
│   ├── store/            # authStore (Zustand)
│   ├── utils/            # mockData, helpers
│   └── styles/           # globals.css, tokens.css
└── ...config files
```

---

## 🛠 Tech Stack

| Library          | Versi   | Kegunaan                    |
|------------------|---------|-----------------------------|
| React            | 18      | UI Framework                |
| Vite             | 5       | Build tool                  |
| Tailwind CSS     | 3       | Styling                     |
| React Router     | 6       | Routing                     |
| Framer Motion    | 11      | Animasi                     |
| Lucide React     | 0.344   | Icon                        |
| Zustand          | 4       | State management            |
| Recharts         | 2       | Chart/grafik                |
| date-fns         | 3       | Manipulasi tanggal          |

---

## 📄 Halaman

### Admin
- `/admin/dashboard` — Ringkasan statistik + tabel siswa terbaru
- `/admin/siswa` — CRUD data siswa + filter + bulk delete
- `/admin/guru` — CRUD data guru
- `/admin/kelas` — CRUD data kelas (card grid)
- `/admin/jurusan` — CRUD data jurusan
- `/admin/laporan` — Rekap absensi + chart tren + filter + export

### Guru
- `/guru/dashboard` — Greeting + jadwal hari ini + rekap terbaru
- `/guru/absensi` — Input absensi siswa per kelas/mapel
- `/guru/jadwal` — Jadwal mengajar mingguan (grid + mobile accordion)
- `/guru/laporan` — Rekap absensi + chart tren
- `/guru/profil` — Edit profil + ubah password dengan strength indicator

---

## 🎨 Design System

Warna, spacing, shadow, dan tipografi didefinisikan di `src/styles/tokens.css` menggunakan CSS Custom Properties.

Font: **Sora** (heading) + **Plus Jakarta Sans** (body)

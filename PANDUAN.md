# 📋 PANDUAN LENGKAP PROYEK FITHOME

> Panduan pengembangan, konfigurasi, dan penggunaan untuk proyek **FitHome** — aplikasi latihan kebugaran di rumah berbasis React + Firebase.

---

## 📌 Daftar Isi

1. [Tentang Proyek](#1-tentang-proyek)
2. [Teknologi yang Digunakan](#2-teknologi-yang-digunakan)
3. [Struktur Folder](#3-struktur-folder)
4. [Cara Menjalankan Proyek](#4-cara-menjalankan-proyek)
5. [Konfigurasi Firebase](#5-konfigurasi-firebase)
6. [Sistem Autentikasi](#6-sistem-autentikasi)
7. [Halaman & Fitur Pengguna](#7-halaman--fitur-pengguna)
8. [Panel Admin](#8-panel-admin)
9. [Backend & Database (Firestore)](#9-backend--database-firestore)
10. [Firestore Security Rules](#10-firestore-security-rules)
11. [Setup Admin Pertama Kali](#11-setup-admin-pertama-kali)
12. [Cara CRUD dari Panel Admin](#12-cara-crud-dari-panel-admin)
13. [Alur Kerja Aplikasi](#13-alur-kerja-aplikasi)
14. [Komponen Penting](#14-komponen-penting)
15. [Data Statis (Fallback)](#15-data-statis-fallback)
16. [Styling & Desain](#16-styling--desain)
17. [Build & Deploy](#17-build--deploy)
18. [Troubleshooting](#18-troubleshooting)

---

## 1. Tentang Proyek

**FitHome** adalah aplikasi web latihan kebugaran mandiri yang dapat digunakan tanpa perlu membership gym. Pengguna dapat mengakses panduan gerakan, program workout terstruktur, kalkulator kesehatan, dan panduan nutrisi.

**Fitur Utama:**
- 50+ panduan gerakan calisthenics dengan instruksi lengkap
- 3 level program latihan (Pemula, Menengah, Lanjutan)
- Kalkulator BMI & estimasi kalori harian
- Panduan nutrisi dan artikel edukasi
- Sistem autentikasi pengguna (register & login)
- **Panel Admin** untuk mengelola seluruh konten website

---

## 2. Teknologi yang Digunakan

| Teknologi | Versi | Fungsi |
|---|---|---|
| **React** | 19.x | Framework UI utama |
| **React Router DOM** | 7.x | Routing halaman |
| **Firebase Auth** | 13.x | Autentikasi pengguna |
| **Firebase Firestore** | 13.x | Database backend |
| **Tailwind CSS** | 3.x | Styling & desain |
| **Lucide React** | 1.x | Library ikon |
| **Vite** | 8.x | Build tool & dev server |

---

## 3. Struktur Folder

```
Fithome/
├── public/                    # Asset publik (favicon, icons)
├── src/
│   ├── assets/                # Gambar & asset lokal
│   ├── components/            # Komponen reusable
│   │   ├── admin/             # Komponen khusus admin
│   │   │   └── DeleteConfirmModal.jsx
│   │   ├── AdminRoute.jsx     # Guard route admin
│   │   ├── BMICalculator.jsx
│   │   ├── CalorieCalculator.jsx
│   │   ├── ExerciseCard.jsx
│   │   ├── ExerciseFilters.jsx
│   │   ├── ExerciseQuickModal.jsx
│   │   ├── Footer.jsx
│   │   ├── Logo.jsx
│   │   ├── MuscleCategoryCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProgressBar.jsx
│   │   ├── ProtectedRoute.jsx # Guard route user login
│   │   ├── SectionHeading.jsx
│   │   └── WorkoutCard.jsx
│   ├── context/
│   │   └── AuthContext.jsx    # State autentikasi global (user + isAdmin)
│   ├── data/                  # Data statis (fallback)
│   │   ├── articles.js
│   │   ├── exercises.js
│   │   └── programs.js
│   ├── layouts/
│   │   ├── AdminLayout.jsx    # Layout panel admin (sidebar)
│   │   └── MainLayout.jsx     # Layout utama (navbar + footer)
│   ├── pages/
│   │   ├── admin/             # Halaman-halaman panel admin
│   │   │   ├── AdminArticles.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminExercises.jsx
│   │   │   ├── AdminPrograms.jsx
│   │   │   └── AdminUsers.jsx
│   │   ├── Calculator.jsx
│   │   ├── ExerciseDetail.jsx
│   │   ├── Exercises.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── NotFound.jsx
│   │   ├── Nutrition.jsx
│   │   ├── Profile.jsx
│   │   ├── Programs.jsx
│   │   ├── Register.jsx
│   │   └── WorkoutSession.jsx
│   ├── utils/
│   │   ├── adminService.js    # Semua fungsi CRUD ke Firestore
│   │   ├── audio.js
│   │   ├── bmi.js
│   │   ├── calories.js
│   │   ├── firebase.js        # Inisialisasi Firebase (auth + db)
│   │   └── workoutHistory.js
│   ├── App.jsx                # Root routing aplikasi
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env                       # Konfigurasi Firebase (rahasia!)
├── setup-admin.html           # Tool setup admin pertama kali
├── setup-admin.js             # Script referensi setup admin
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 4. Cara Menjalankan Proyek

### Prasyarat
- **Node.js** versi 18 ke atas
- **npm** (sudah termasuk dalam Node.js)

### Langkah-langkah

```bash
# 1. Masuk ke folder proyek
cd "c:\pemweb tugas akhir\Fithome"

# 2. Install semua dependency
npm install

# 3. Jalankan server development
npm run dev

# 4. Buka browser di http://localhost:5173
```

### Perintah Lain

```bash
# Build untuk production
npm run build

# Preview hasil build
npm run preview

# Lint kode
npm run lint
```

---

## 5. Konfigurasi Firebase

Semua konfigurasi Firebase disimpan di file **`.env`** di root proyek.

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_FIREBASE_MEASUREMENT_ID=...
```

> ⚠️ **PENTING:** File `.env` tidak boleh di-commit ke Git karena berisi kunci API rahasia!

### Cara Mendapatkan Konfigurasi Firebase
1. Buka [console.firebase.google.com](https://console.firebase.google.com)
2. Pilih project → **Project Settings**
3. Scroll ke bagian **Your apps** → pilih web app
4. Copy konfigurasi ke file `.env`

### Layanan Firebase yang Harus Diaktifkan
1. **Authentication** → Enable Email/Password provider
2. **Firestore Database** → Buat database (pilih mode Production)

---

## 6. Sistem Autentikasi

Autentikasi dikelola melalui **Firebase Authentication** dan state global di `AuthContext`.

### AuthContext (`src/context/AuthContext.jsx`)
Menyediakan dua nilai global:
- **`user`** — objek user Firebase (atau `null` jika belum login, `undefined` saat loading)
- **`isAdmin`** — boolean, `true` jika user memiliki field `isAdmin: true` di Firestore

```jsx
// Cara menggunakan di komponen mana pun:
import { useAuth } from '../context/AuthContext';

const { user, isAdmin, loading } = useAuth();
```

### Guard Routes
| Komponen | File | Fungsi |
|---|---|---|
| `ProtectedRoute` | `components/ProtectedRoute.jsx` | Redirect ke `/login` jika belum login |
| `AdminRoute` | `components/AdminRoute.jsx` | Redirect ke `/` jika bukan admin |

---

## 7. Halaman & Fitur Pengguna

| Route | Halaman | Akses |
|---|---|---|
| `/` | Beranda | Publik |
| `/login` | Halaman Login | Publik |
| `/register` | Halaman Daftar | Publik |
| `/latihan` | Daftar Latihan | Harus login |
| `/latihan/:slug` | Detail Latihan | Harus login |
| `/program` | Daftar Program | Harus login |
| `/program/:slug` | Sesi Workout | Harus login |
| `/kalkulator` | Kalkulator BMI & Kalori | Harus login |
| `/nutrisi` | Panduan Nutrisi & Artikel | Harus login |
| `/profil` | Profil Pengguna | Harus login |

---

## 8. Panel Admin

Panel admin dapat diakses di **`/admin`** dan hanya tersedia untuk pengguna dengan role admin.

### Halaman Admin

| Route | Halaman | Fungsi |
|---|---|---|
| `/admin` | Dashboard | Statistik & quick actions |
| `/admin/latihan` | Kelola Latihan | CRUD data latihan |
| `/admin/program` | Kelola Program | CRUD program workout |
| `/admin/artikel` | Kelola Artikel | CRUD artikel nutrisi |
| `/admin/pengguna` | Kelola Pengguna | Lihat user & atur role admin |

### Cara Akses Panel Admin
1. Login dengan akun yang sudah memiliki role admin
2. Tombol **"Admin"** akan muncul di navbar (desktop & mobile)
3. Klik tombol tersebut atau navigasi langsung ke `/admin`

---

## 9. Backend & Database (Firestore)

Semua fungsi backend ada di **`src/utils/adminService.js`**.

### Struktur Koleksi Firestore

```
Firestore Database
├── users/                     # Profil pengguna
│   └── {uid}/
│       ├── uid: string
│       ├── displayName: string
│       ├── email: string
│       ├── isAdmin: boolean    ← field penentu role admin
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── exercises/                 # Data latihan
│   └── {docId}/
│       ├── name: string
│       ├── nameId: string
│       ├── slug: string
│       ├── muscleGroup: string
│       ├── muscleGroupLabel: string
│       ├── difficulty: string
│       ├── difficultyLabel: string
│       ├── equipment: string
│       ├── equipmentLabel: string
│       ├── sets: number
│       ├── reps: string
│       ├── restSeconds: number
│       ├── duration: string
│       ├── image: string (URL)
│       ├── description: string
│       ├── instructions: string[]
│       ├── commonMistakes: string[]
│       ├── tips: string[]
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
├── programs/                  # Data program workout
│   └── {docId}/
│       ├── name: string
│       ├── slug: string
│       ├── subtitle: string
│       ├── description: string
│       ├── target: string
│       ├── difficulty: string
│       ├── difficultyLabel: string
│       ├── daysPerWeek: number
│       ├── sessionDuration: string
│       ├── totalWeeks: number
│       ├── image: string (URL)
│       ├── tags: string[]
│       ├── goals: string[]
│       ├── createdAt: timestamp
│       └── updatedAt: timestamp
│
└── articles/                  # Artikel edukasi nutrisi
    └── {docId}/
        ├── title: string
        ├── slug: string
        ├── category: string
        ├── categoryLabel: string
        ├── summary: string
        ├── image: string (URL)
        ├── readTime: string
        ├── content: Array<{heading, body}>
        ├── createdAt: timestamp
        └── updatedAt: timestamp
```

### Fungsi CRUD yang Tersedia (`adminService.js`)

```javascript
// EXERCISES
getExercises()              // Ambil semua latihan
getExerciseById(id)         // Ambil satu latihan
createExercise(data)        // Tambah latihan baru
updateExercise(id, data)    // Update latihan
deleteExercise(id)          // Hapus latihan

// PROGRAMS
getPrograms()               // Ambil semua program
createProgram(data)         // Tambah program baru
updateProgram(id, data)     // Update program
deleteProgram(id)           // Hapus program

// ARTICLES
getArticles()               // Ambil semua artikel
createArticle(data)         // Tambah artikel baru
updateArticle(id, data)     // Update artikel
deleteArticle(id)           // Hapus artikel

// USERS
getUsers()                  // Ambil semua user
getUserProfile(uid)         // Ambil profil user
upsertUserProfile(uid, data)// Simpan/update profil user
setAdminRole(uid, isAdmin)  // Atur role admin

// DASHBOARD
getDashboardStats()         // Statistik ringkasan
```

---

## 10. Firestore Security Rules

Pasang rules berikut di **Firebase Console → Firestore → Rules** untuk keamanan data:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // Users: bisa baca profil sendiri, admin bisa baca semua
    match /users/{userId} {
      allow read: if request.auth != null &&
                     (request.auth.uid == userId || isAdmin());
      allow create: if request.auth != null &&
                       request.auth.uid == userId;
      allow update, delete: if request.auth != null && isAdmin();
    }

    // Exercises: semua user login bisa baca, hanya admin yang tulis
    match /exercises/{docId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && isAdmin();
    }

    // Programs: semua user login bisa baca, hanya admin yang tulis
    match /programs/{docId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && isAdmin();
    }

    // Articles: semua user login bisa baca, hanya admin yang tulis
    match /articles/{docId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && isAdmin();
    }

    // Helper function: cek apakah user saat ini adalah admin
    function isAdmin() {
      return get(/databases/$(database)/documents/users/$(request.auth.uid)).data.isAdmin == true;
    }
  }
}
```

---

## 11. Setup Admin Pertama Kali

> Langkah ini **wajib** dilakukan sekali agar bisa mengakses panel admin.

### Metode A — File `setup-admin.html` (Termudah)

1. Pastikan sudah ada akun yang terdaftar di website
2. Buka file `setup-admin.html` langsung di browser (double-click)
3. Masukkan **email** dan **kata sandi** akun yang ingin dijadikan admin
4. Klik tombol **"Jadikan Admin"**
5. Tunggu pesan sukses
6. Buka website FitHome → Login → tombol **Admin** akan muncul di navbar
7. Klik tombol Admin atau buka `/admin`

### Metode B — Firebase Console (Manual)

1. Buka [console.firebase.google.com](https://console.firebase.google.com)
2. Pilih project → **Firestore Database**
3. Klik **+ Start collection** (jika belum ada) → nama: `users`
4. Tambahkan dokumen baru:
   - **Document ID**: UID user (cek di Authentication → Users)
   - Field: `isAdmin` = `boolean` = `true`
   - Field: `email` = `string` = `email@user.com`
5. Simpan → refresh website → login → akses `/admin`

### Setelah Admin Pertama Dibuat

Admin selanjutnya bisa diatur melalui **Panel Admin → Kelola Pengguna** tanpa perlu masuk ke Firebase Console lagi.

---

## 12. Cara CRUD dari Panel Admin

### Tambah Data Baru (Create)
1. Login sebagai admin
2. Buka panel admin yang sesuai (mis. `/admin/latihan`)
3. Klik tombol **"Tambah Latihan"** (atau program/artikel)
4. Isi form yang muncul
5. Klik **"Simpan"**

### Lihat & Cari Data (Read)
- Semua data ditampilkan dalam tabel
- Gunakan kolom **pencarian** untuk filter berdasarkan nama

### Edit Data (Update)
1. Temukan data di tabel
2. Klik ikon **pensil** (✏️) di kolom Aksi
3. Form akan muncul dengan data yang sudah terisi
4. Ubah yang perlu → klik **"Simpan"**

### Hapus Data (Delete)
1. Temukan data di tabel
2. Klik ikon **tempat sampah** (🗑️) di kolom Aksi
3. Modal konfirmasi akan muncul
4. Klik **"Hapus"** untuk konfirmasi

### Format Khusus Input

**Instruksi / Tips (Latihan):** Satu item per baris
```
Langkah pertama...
Langkah kedua...
Langkah ketiga...
```

**Tags / Goals (Program):** Pisahkan dengan koma
```
Pemula, 3 Hari/Minggu, Full Body, Berat Tubuh
```

**Konten Artikel:** Gunakan format heading
```
## Judul Bagian Pertama
Isi paragraf bagian pertama...

## Judul Bagian Kedua
Isi paragraf bagian kedua...
```

---

## 13. Alur Kerja Aplikasi

```
┌─────────────────────────────────────────────────────────┐
│                    PENGGUNA BARU                        │
│                                                         │
│  Buka Website → Lihat Landing Page (Publik)             │
│       ↓                                                 │
│  Klik "Daftar Gratis" → Isi Form Register               │
│       ↓                                                 │
│  Akun dibuat di Firebase Auth                           │
│  + Profil disimpan ke Firestore (users/{uid})           │
│       ↓                                                 │
│  Login → Akses semua fitur (latihan, program, dll)      │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    ADMIN                                │
│                                                         │
│  Login → AuthContext baca isAdmin dari Firestore        │
│       ↓                                                 │
│  isAdmin = true → Navbar tampilkan tombol "Admin"       │
│       ↓                                                 │
│  Klik "Admin" → Masuk ke /admin (AdminRoute guard)      │
│       ↓                                                 │
│  Dashboard → Kelola Latihan / Program / Artikel / User  │
│       ↓                                                 │
│  CRUD data → Disimpan ke Firestore                      │
└─────────────────────────────────────────────────────────┘
```

---

## 14. Komponen Penting

### `AuthContext` (`src/context/AuthContext.jsx`)
State global autentikasi. Dibaca menggunakan hook `useAuth()`.
```jsx
const { user, isAdmin, loading } = useAuth();
// user     → objek Firebase User (null jika belum login)
// isAdmin  → boolean (true jika user adalah admin)
// loading  → boolean (true saat sedang cek status login)
```

### `ProtectedRoute` (`src/components/ProtectedRoute.jsx`)
Membungkus route yang butuh login. Jika belum login, redirect ke `/login`.
```jsx
<Route path="latihan" element={
  <ProtectedRoute><Exercises /></ProtectedRoute>
} />
```

### `AdminRoute` (`src/components/AdminRoute.jsx`)
Membungkus route yang hanya untuk admin. Jika bukan admin, redirect ke `/`.
```jsx
<Route path="/admin" element={
  <AdminRoute><AdminLayout /></AdminRoute>
} />
```

### `adminService.js` (`src/utils/adminService.js`)
Semua operasi database (Firestore). Gunakan fungsi-fungsi dari file ini untuk interaksi dengan backend.

---

## 15. Data Statis (Fallback)

Folder `src/data/` berisi data hardcoded yang digunakan sebagai **konten awal** sebelum ada data di Firestore:

| File | Konten |
|---|---|
| `exercises.js` | 50+ data latihan calisthenics |
| `programs.js` | 3 program workout (Pemula, Menengah, Lanjutan) |
| `articles.js` | Artikel nutrisi & pemulihan |

> **Catatan:** Data dari Firestore akan **menggantikan** data statis ini setelah admin menambahkan konten melalui panel admin. Halaman-halaman utama (Latihan, Program, Nutrisi) perlu diupdate agar membaca dari Firestore jika diperlukan.

---

## 16. Styling & Desain

Proyek menggunakan **Tailwind CSS** dengan tema custom dark mode.

### Warna Utama
| Token | Fungsi |
|---|---|
| `bg-primary` | Background utama (gelap) |
| `bg-secondary` | Background sekunder (lebih terang) |
| `bg-card` | Background kartu/panel |
| `accent` | Warna aksen (hijau lime `#A3E635`) |
| `text-primary` | Teks utama |
| `text-secondary` | Teks sekunder (abu-abu) |
| `text-muted` | Teks redup |
| `border` | Warna border |
| `error` | Warna error (merah) |

### Class Utility Custom
| Class | Fungsi |
|---|---|
| `btn-primary` | Tombol utama (aksen) |
| `btn-secondary` | Tombol sekunder |
| `btn-ghost` | Tombol transparan |
| `card` | Container kartu dengan border |
| `input-field` | Input form yang konsisten |
| `container-main` | Container dengan padding responsif |
| `section` | Padding section standar |
| `text-glow` | Efek glow pada teks aksen |
| `shadow-glow` | Shadow dengan warna aksen |

---

## 17. Build & Deploy

### Build Production
```bash
npm run build
```
Hasil build akan ada di folder `dist/`.

### Deploy ke Firebase Hosting
```bash
# Install Firebase CLI (sekali saja)
npm install -g firebase-tools

# Login ke Firebase
firebase login

# Inisialisasi hosting (sekali saja)
firebase init hosting
# → Public directory: dist
# → Single-page app: Yes
# → Overwrite index.html: No

# Deploy
firebase deploy
```

### Deploy ke Netlify / Vercel
1. Push kode ke GitHub
2. Hubungkan repository ke Netlify/Vercel
3. Set build command: `npm run build`
4. Set output directory: `dist`
5. Tambahkan semua variabel `.env` di dashboard Netlify/Vercel

---

## 18. Troubleshooting

### ❌ Login tidak berfungsi
- Pastikan Firebase Authentication sudah diaktifkan
- Aktifkan provider **Email/Password** di Firebase Console → Authentication → Sign-in method

### ❌ Panel admin tidak muncul / tidak bisa diakses
- Pastikan sudah setup admin menggunakan `setup-admin.html`
- Cek collection `users` di Firestore — pastikan dokumen dengan UID kamu ada dan field `isAdmin = true`
- Coba logout dan login ulang agar `AuthContext` refresh

### ❌ Data tidak tersimpan ke Firestore
- Pastikan Firestore Database sudah dibuat di Firebase Console
- Cek Security Rules — sementara bisa pakai rules test mode (tapi jangan untuk production!)
- Cek console browser untuk error message

### ❌ Error "Firebase not configured"
- Pastikan file `.env` ada di root proyek
- Pastikan nama variabel diawali `VITE_` (mis. `VITE_FIREBASE_API_KEY`)
- Restart dev server setelah mengubah `.env`

### ❌ Halaman admin blank / tidak render
- Cek console browser untuk error JavaScript
- Pastikan semua import di `App.jsx` sudah benar
- Jalankan `npm run build` untuk melihat error kompilasi

### ❌ Build gagal
```bash
# Hapus cache dan install ulang
rm -rf node_modules
npm install
npm run build
```

---

## 📞 Referensi

- [Dokumentasi React](https://react.dev)
- [Dokumentasi Firebase](https://firebase.google.com/docs)
- [Dokumentasi Tailwind CSS](https://tailwindcss.com/docs)
- [Dokumentasi React Router](https://reactrouter.com)
- [Dokumentasi Vite](https://vitejs.dev)

---

*Panduan ini dibuat untuk proyek FitHome — Pemrograman Web Tugas Akhir*


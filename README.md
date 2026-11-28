# 🚗 TravelGo - Live Demo AhlanDev (Vercel Ready)

Versi **Live Demo Interaktif** dari sistem pemesanan tiket travel antar kota **TravelGo**. Versi demo ini dibangun terpisah dalam direktori `demo/` menggunakan **React 19, Vite, Tailwind CSS, React Router, dan SweetAlert2**, dengan seluruh fungsionalitas backend dan database disimulasikan secara mandiri di browser via **LocalStorage**.

---

## 🌟 Keunggulan Versi Demo

1. **Deploy Mandiri ke Vercel**: 100% Client-Side SPA, tidak memerlukan PHP, MySQL, Apache, atau runtime server khusus.
2. **100% Interaktif**: Bukan mockup atau screenshot; alur pencarian rute, pemilihan kursi visual, booking tiket, upload bukti transfer, cek tiket, cetak e-tiket/boarding pass, serta panel admin CRUD berfungsi penuh.
3. **Data Dummy Aman**: Menggunakan data simulasi dan tidak menyentuh database maupun kredensial produksi.
4. **Offline & State Persistence**: Perubahan yang Anda lakukan (booking baru, tambah jadwal, verifikasi transfer, dsb.) tersimpan otomatis di browser LocalStorage.
5. **Tombol Reset Demo**: Tersedia tombol *Reset Demo* di header untuk mengembalikan data awal kapan saja.
6. **Desain Responsif**: Diuji dan dioptimalkan untuk Desktop, Tablet, dan Mobile (Android/iOS).

---

## 📁 Struktur Direktori Demo

```
demo/
├── dist/                      # Hasil build produksi siap deploy
├── public/                    # Aset statis publik
├── src/
│   ├── components/            # Layout publik (PublicLayout) & admin (AdminLayout)
│   ├── context/               # DemoContext (State management & LocalStorage engine)
│   ├── data/                  # Dummy seed data (kota, jadwal, kursi, reservasi, rekening)
│   ├── pages/
│   │   ├── admin/             # Dashboard, Reservasi, Pembayaran, Jadwal, Layout, Kota, Settings, Profile, Login
│   │   ├── HomePage.jsx       # Beranda & form pencarian tiket dengan swap button
│   │   ├── JadwalPage.jsx     # Daftar jadwal lengkap & filter rute
│   │   ├── SearchResultsPage.jsx # Hasil pencarian jadwal travel
│   │   ├── SelectSeatPage.jsx # Pemilihan kursi kabin interaktif
│   │   ├── BookingSuccessPage.jsx # Sukses booking, rekening bank, & upload bukti bayar
│   │   ├── CekPesananPage.jsx # Lacak status tiket & batalkan pesanan
│   │   ├── CetakTiketPage.jsx # Halaman cetak / simpan PDF Boarding Pass dengan Barcode
│   │   ├── TentangKamiPage.jsx# Halaman visi, misi, & nilai keunggulan
│   │   └── KontakPage.jsx     # Formulir pesan & integrasi WhatsApp
│   ├── utils/                 # Format Rupiah, tanggal lokal Indonesia, export CSV
│   ├── App.jsx                # Router utama SPA
│   ├── index.css              # Custom styling & Tailwind directives
│   └── main.jsx               # Entry point
├── index.html                 # Template HTML utama
├── package.json               # Konfigurasi dependensi npm
├── tailwind.config.js         # Konfigurasi warna identitas TravelGo (Sky/Emerald/Amber)
├── vercel.json                # SPA routing rewrite rule untuk Vercel
└── vite.config.js             # Konfigurasi build Vite
```

---

## 🔑 Kredensial Akun Demo Admin

Untuk mencoba modul panel admin:
- **URL**: `/admin/login` (atau klik *Portal Admin* pada bar pengumuman / footer)
- **Username**: `admin`
- **Password**: `admin123`
*(Tersedia tombol **Isi Otomatis** pada form login demo)*

---

## 💻 Panduan Menjalankan Secara Lokal

1. Buka terminal dan masuk ke folder `demo`:
   ```bash
   cd demo
   ```
2. Pasang dependensi jika belum:
   ```bash
   npm install
   ```
3. Jalankan server development lokal:
   ```bash
   npm run dev
   ```
4. Buka browser pada alamat yang tertera (biasanya `http://localhost:5173`).

---

## 🚀 Panduan Deploy ke Vercel

### Metode 1: Deploy via Vercel CLI (Direkomendasikan)
1. Install Vercel CLI jika belum ada:
   ```bash
   npm i -g vercel
   ```
2. Masuk ke folder demo:
   ```bash
   cd demo
   ```
3. Jalankan perintah deploy:
   ```bash
   vercel
   ```
4. Ikuti instruksi di terminal (pilih default). Untuk deployment produksi langsung:
   ```bash
   vercel --prod
   ```

### Metode 2: Deploy via Vercel Dashboard (GitHub / Git)
1. Push repositori ini ke GitHub / GitLab.
2. Buka [Vercel Dashboard](https://vercel.com/new).
3. Import repositori Anda.
4. Pada bagian **Root Directory**, pilih folder `demo`.
5. Vercel akan otomatis mendeteksi framework **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
6. Klik **Deploy**. Website live demo akan langsung aktif dalam hitungan detik!

---

## 📋 Fitur yang Direplikasi & Disimulasikan

| Modul | Halaman Asli (PHP) | Status Demo (React + Vite) | Keterangan Interaksi |
|---|---|---|---|
| **Beranda & Pencarian** | `index.php` | `HomePage.jsx` | Filter kota/kecamatan dinamis, tombol swap asal-tujuan, kartu rute populer |
| **Jadwal Keberangkatan** | `jadwal.php` | `JadwalPage.jsx` | Filter multi-parameter (asal, tujuan, tanggal), reset filter instan |
| **Hasil Pencarian** | `search_results.php` | `SearchResultsPage.jsx` | Timeline durasi estimasi jam, rute door-to-door, indikator sisa kursi |
| **Pilih Kursi Kabin** | `select_seat.php` | `SelectSeatPage.jsx` | Denah visual kabin mobil dengan arah sopir, toggle pilih/batal kursi real-time, form pemesan |
| **Sukses Booking & Bayar** | `booking_success.php` | `BookingSuccessPage.jsx` | Salin rekening bank, upload file bukti transfer, integrasi pesan WhatsApp |
| **Cek Tiket / Pemesanan** | `cek_pesanan.php` | `CekPesananPage.jsx` | Pencarian kode booking, tombol batalkan pesanan, link cetak tiket |
| **Cetak Boarding Pass** | `cetak_tiket.php` | `CetakTiketPage.jsx` | Tampilan tiket resmi cut-out, font barcode Libre 128, mode CSS cetak PDF bersih |
| **Tentang Kami** | `tentang-kami.php` | `TentangKamiPage.jsx` | Informasi visi, misi, dan keunggulan armada |
| **Kontak & Bantuan** | `kontak.php` | `KontakPage.jsx` | Form pengiriman pesan bantuan dan redirect WhatsApp |
| **Admin Login** | `admin/login.php` | `AdminLoginPage.jsx` | Otentikasi sesi tersimpan, tombol autofill kredensial |
| **Admin Dashboard** | `admin/index.php` | `AdminDashboardPage.jsx` | KPI pendapatan, tiket sukses, pending, grafik ringkasan |
| **Admin Reservasi** | `admin/manage_reservasi.php` | `AdminReservasiPage.jsx` | Tabel CRUD, ubah status, edit alamat jemput, hapus booking, export data CSV |
| **Admin Verifikasi Bayar** | `admin/konfirmasi_pembayaran.php` | `AdminPembayaranPage.jsx` | Intip bukti upload, tombol verifikasi sukses atau tolak pembayaran |
| **Admin Jadwal** | `admin/manage_jadwal.php` | `AdminJadwalPage.jsx` | Tambah jadwal keberangkatan baru, hitung kursi otomatis per layout |
| **Admin Layout Kursi** | `admin/manage_layout.php` | `AdminLayoutPage.jsx` | Generator baris x kolom denah kabin armada, toggle status kursi |
| **Admin Kota & Area** | `admin/manage_kota.php` | `AdminKotaPage.jsx` | Master data kota dan kecamatan penjemputan |
| **Admin Pengaturan** | `admin/settings.php` | `AdminSettingsPage.jsx` | Ubah identitas, no rekening bank, dan teks banner pengumuman |
| **Admin Profil** | `admin/profile.php` | `AdminProfilePage.jsx` | Manajemen data akun administrator |

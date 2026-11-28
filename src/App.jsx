import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DemoProvider } from './context/DemoContext';

// Layouts
import PublicLayout from './components/PublicLayout';
import AdminLayout from './components/AdminLayout';

// Public Pages
import HomePage from './pages/HomePage';
import JadwalPage from './pages/JadwalPage';
import SearchResultsPage from './pages/SearchResultsPage';
import SelectSeatPage from './pages/SelectSeatPage';
import BookingSuccessPage from './pages/BookingSuccessPage';
import CekPesananPage from './pages/CekPesananPage';
import CetakTiketPage from './pages/CetakTiketPage';
import TentangKamiPage from './pages/TentangKamiPage';
import KontakPage from './pages/KontakPage';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminReservasiPage from './pages/admin/AdminReservasiPage';
import AdminPembayaranPage from './pages/admin/AdminPembayaranPage';
import AdminJadwalPage from './pages/admin/AdminJadwalPage';
import AdminLayoutPage from './pages/admin/AdminLayoutPage';
import AdminKotaPage from './pages/admin/AdminKotaPage';
import AdminSettingsPage from './pages/admin/AdminSettingsPage';
import AdminProfilePage from './pages/admin/AdminProfilePage';

export default function App() {
  return (
    <DemoProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="jadwal" element={<JadwalPage />} />
            <Route path="search" element={<SearchResultsPage />} />
            <Route path="pilih-kursi/:jadwalId" element={<SelectSeatPage />} />
            <Route path="booking-success/:code" element={<BookingSuccessPage />} />
            <Route path="cek-pesanan" element={<CekPesananPage />} />
            <Route path="tentang-kami" element={<TentangKamiPage />} />
            <Route path="kontak" element={<KontakPage />} />
          </Route>

          {/* Standalone Printable Ticket */}
          <Route path="cetak-tiket/:code" element={<CetakTiketPage />} />

          {/* Admin Login */}
          <Route path="admin/login" element={<AdminLoginPage />} />

          {/* Admin Protected Routes */}
          <Route path="admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="reservasi" element={<AdminReservasiPage />} />
            <Route path="pembayaran" element={<AdminPembayaranPage />} />
            <Route path="jadwal" element={<AdminJadwalPage />} />
            <Route path="layout" element={<AdminLayoutPage />} />
            <Route path="kota" element={<AdminKotaPage />} />
            <Route path="settings" element={<AdminSettingsPage />} />
            <Route path="profile" element={<AdminProfilePage />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </DemoProvider>
  );
}

import React, { useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { showToast } from '../utils/helpers';

const PAGE_TITLES = {
  '/admin': 'Dashboard',
  '/admin/reservasi': 'Data Reservasi',
  '/admin/pembayaran': 'Verifikasi Pembayaran',
  '/admin/jadwal': 'Jadwal Keberangkatan',
  '/admin/layout': 'Layout & Kursi',
  '/admin/kota': 'Kota & Kecamatan',
  '/admin/settings': 'Pengaturan Sistem',
  '/admin/profile': 'Profil & Keamanan',
};

export default function AdminLayout() {
  const { isAdminLoggedIn, logoutAdmin, adminProfile, settings, resetDemoData } = useDemo();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (!isAdminLoggedIn) {
    return <Navigate to="/admin/login" replace />;
  }

  const pageTitle = PAGE_TITLES[location.pathname] || 'Admin Panel';
  const navClass = ({ isActive }) => `nav-link ${isActive ? 'active' : ''}`;

  const handleLogout = () => {
    logoutAdmin();
    showToast('info', 'Anda telah keluar dari Portal Admin.');
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 antialiased flex flex-col md:flex-row">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800 flex flex-col transform ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 md:static transition-transform duration-300 ease-in-out shrink-0`}
      >
        <div className="h-20 px-6 flex items-center justify-between border-b border-slate-800/80 bg-slate-950/40">
          <Link to="/admin" className="flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/25">
              <i className="fas fa-van-shuttle text-lg"></i>
            </div>
            <div>
              <span className="text-lg font-black tracking-tight text-white">{settings.app_name}</span>
              <span className="block text-[10px] font-semibold text-sky-400 tracking-wider uppercase">
                Admin Executive
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-slate-400 hover:text-white focus:outline-none"
          >
            <i className="fas fa-times text-lg"></i>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6 custom-scrollbar">
          <div>
            <div className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Menu Utama
            </div>
            <div className="space-y-1">
              <NavLink to="/admin" end className={navClass} onClick={() => setSidebarOpen(false)}>
                <i className="fas fa-chart-pie w-5 text-center text-sky-400"></i>
                <span>Dashboard</span>
              </NavLink>
            </div>
          </div>

          <div>
            <div className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Operasional Travel
            </div>
            <div className="space-y-1">
              <NavLink to="/admin/reservasi" className={navClass} onClick={() => setSidebarOpen(false)}>
                <i className="fas fa-ticket-alt w-5 text-center text-sky-400"></i>
                <span>Data Reservasi</span>
              </NavLink>
              <NavLink to="/admin/pembayaran" className={navClass} onClick={() => setSidebarOpen(false)}>
                <i className="fas fa-receipt w-5 text-center text-emerald-400"></i>
                <span>Verifikasi Pembayaran</span>
              </NavLink>
              <NavLink to="/admin/jadwal" className={navClass} onClick={() => setSidebarOpen(false)}>
                <i className="fas fa-calendar-alt w-5 text-center text-amber-400"></i>
                <span>Jadwal Keberangkatan</span>
              </NavLink>
              <NavLink to="/admin/layout" className={navClass} onClick={() => setSidebarOpen(false)}>
                <i className="fas fa-couch w-5 text-center text-indigo-400"></i>
                <span>Layout & Kursi</span>
              </NavLink>
              <NavLink to="/admin/kota" className={navClass} onClick={() => setSidebarOpen(false)}>
                <i className="fas fa-map-marked-alt w-5 text-center text-rose-400"></i>
                <span>Kota & Kecamatan</span>
              </NavLink>
            </div>
          </div>

          <div>
            <div className="px-3 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Sistem & Konfigurasi
            </div>
            <div className="space-y-1">
              <NavLink to="/admin/settings" className={navClass} onClick={() => setSidebarOpen(false)}>
                <i className="fas fa-sliders-h w-5 text-center text-cyan-400"></i>
                <span>Pengaturan Sistem</span>
              </NavLink>
              <NavLink to="/admin/profile" className={navClass} onClick={() => setSidebarOpen(false)}>
                <i className="fas fa-user-shield w-5 text-center text-violet-400"></i>
                <span>Profil & Keamanan</span>
              </NavLink>
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            to="/"
            className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <i className="fas fa-external-link-alt"></i> Lihat Website Publik
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-2.5 px-4 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <i className="fas fa-sign-out-alt"></i> Keluar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-20 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl bg-slate-100 text-slate-600 hover:text-slate-900"
            >
              <i className="fas fa-bars text-lg"></i>
            </button>
            <div>
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">{pageTitle}</h1>
              <p className="text-xs text-slate-400 hidden sm:block">
                Portal Manajemen {settings.app_name} (Mode Simulasi Demo)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                resetDemoData();
                showToast('success', 'Data demo berhasil direset ke awal!');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-semibold transition-colors"
            >
              <i className="fas fa-rotate-left"></i> Reset Demo
            </button>
            <div className="flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="w-9 h-9 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-sm">
                {adminProfile.nama.charAt(0)}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-bold text-slate-800">{adminProfile.nama}</div>
                <div className="text-[10px] text-slate-400">@{adminProfile.username}</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { showToast } from '../utils/helpers';

export default function PublicLayout() {
  const { settings, resetDemoData } = useDemo();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const brand = settings.app_name || 'TravelGo';
  const wa = settings.company_whatsapp || '6281200001234';
  const phone = settings.company_phone || '0812-0000-1234';
  const email = settings.company_email || 'cs@travelgo-demo.id';
  const address = settings.company_address || 'Jl. Gatot Subroto No. 45, Jakarta Selatan';
  const announcementShow = settings.announcement_enabled === '1';

  const navClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
      isActive
        ? 'text-sky-600 bg-sky-50'
        : 'text-slate-600 hover:text-sky-600 hover:bg-slate-50'
    }`;

  const handleResetDemo = () => {
    resetDemoData();
    showToast('success', 'Data demo berhasil direset ke kondisi awal!');
  };

  return (
    <div className="bg-slate-50 text-slate-800 flex flex-col min-h-screen">
      {/* Top Announcement Bar */}
      {announcementShow && (
        <div className="bg-slate-900 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
            <div className="flex items-center gap-2 sm:gap-3 text-center sm:text-left">
              <span className="inline-flex items-center gap-1.5 text-amber-400 font-semibold shrink-0">
                <i className="fas fa-bullhorn text-[11px]"></i> Info Travel:
              </span>
              <span>{settings.announcement_text}</span>
            </div>
            <div className="flex items-center gap-4 text-slate-300 shrink-0">
              <a
                href={`https://wa.me/${wa}?text=${encodeURIComponent(`Halo ${brand}, saya ingin tanya tiket travel`)}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-400 flex items-center gap-1.5 transition-colors"
              >
                <i className="fab fa-whatsapp text-emerald-400"></i> CS: {phone}
              </a>
              <span className="text-slate-700 hidden sm:inline">|</span>
              <Link
                to="/admin/login"
                className="hover:text-sky-400 transition-colors hidden sm:inline-flex items-center gap-1"
              >
                <i className="fas fa-user-shield text-[11px]"></i> Portal Admin
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation Header */}
      <header className="bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Brand Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center gap-3 group" onClick={() => setMobileMenuOpen(false)}>
                <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center text-white shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
                  <i className="fas fa-van-shuttle text-xl"></i>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xl font-black tracking-tight text-slate-900 flex items-center">
                    Travel<span className="text-sky-600">Go</span>
                    <span className="ml-1.5 inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
                    <span className="ml-2 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-sky-100 text-sky-700">
                      Demo
                    </span>
                  </span>
                  <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase -mt-1">
                    Antar Kota & Shuttle
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-1">
              <NavLink to="/" end className={navClass}>
                <i className="fas fa-house-chimney text-xs mr-1.5"></i> Beranda
              </NavLink>
              <NavLink to="/jadwal" className={navClass}>
                <i className="fas fa-calendar-days text-xs mr-1.5"></i> Jadwal & Rute
              </NavLink>
              <NavLink to="/cek-pesanan" className={navClass}>
                <i className="fas fa-ticket text-xs mr-1.5 text-amber-500"></i> Cek Pesanan
              </NavLink>
              <NavLink to="/tentang-kami" className={navClass}>
                Tentang Kami
              </NavLink>
              <NavLink to="/kontak" className={navClass}>
                Kontak
              </NavLink>
            </nav>

            {/* Action CTA */}
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetDemo}
                title="Reset data simulasi ke awal"
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              >
                <i className="fas fa-rotate-left mr-1"></i> Reset Demo
              </button>
              <Link
                to={location.pathname === '/' ? '#searchSection' : '/#searchSection'}
                onClick={() => {
                  const el = document.getElementById('searchSection');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white gradient-primary hover:opacity-95 shadow-md shadow-sky-500/25 transition-all transform hover:-translate-y-0.5"
              >
                <i className="fas fa-magnifying-glass text-xs"></i> Pesan Tiket
              </Link>
            </div>

            {/* Mobile menu toggle */}
            <div className="md:hidden flex items-center">
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="p-2 rounded-lg text-slate-600 hover:text-sky-600 hover:bg-slate-100 focus:outline-none"
                aria-label="Buka Menu"
              >
                <i className={`fas ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
              </button>
            </div>
          </div>

          {/* Mobile menu dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 pt-2 border-t border-slate-100">
              <div className="space-y-1">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:text-sky-600 hover:bg-sky-50"
                >
                  <i className="fas fa-house-chimney text-xs mr-2 text-sky-600"></i> Beranda
                </Link>
                <Link
                  to="/jadwal"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:text-sky-600 hover:bg-sky-50"
                >
                  <i className="fas fa-calendar-days text-xs mr-2 text-sky-600"></i> Jadwal & Rute
                </Link>
                <Link
                  to="/cek-pesanan"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:text-sky-600 hover:bg-sky-50"
                >
                  <i className="fas fa-ticket text-xs mr-2 text-amber-500"></i> Cek Status Pesanan
                </Link>
                <Link
                  to="/tentang-kami"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:text-sky-600 hover:bg-sky-50"
                >
                  <i className="fas fa-circle-info text-xs mr-2 text-sky-600"></i> Tentang Kami
                </Link>
                <Link
                  to="/kontak"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-700 hover:text-sky-600 hover:bg-sky-50"
                >
                  <i className="fas fa-envelope text-xs mr-2 text-sky-600"></i> Kontak & Bantuan
                </Link>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between px-3">
                  <Link
                    to="/admin/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 rounded-lg text-sm font-semibold text-slate-500 hover:text-slate-800"
                  >
                    <i className="fas fa-user-shield text-xs mr-2"></i> Portal Login Admin
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      handleResetDemo();
                      setMobileMenuOpen(false);
                    }}
                    className="py-2 text-xs font-semibold text-sky-600"
                  >
                    <i className="fas fa-rotate-left mr-1"></i> Reset Demo
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer Section */}
      <footer className="bg-slate-900 text-slate-300 mt-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white shadow-md shadow-sky-600/30">
                  <i className="fas fa-van-shuttle text-lg"></i>
                </div>
                <span className="text-2xl font-black tracking-tight text-white">{brand}</span>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed">{settings.app_tagline}</p>
              <div className="flex items-center gap-3 pt-2">
                <a
                  href={`https://wa.me/${wa}`}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                >
                  <i className="fab fa-whatsapp text-sm"></i>
                </a>
                <a
                  href={`mailto:${email}`}
                  className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-sky-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors"
                >
                  <i className="fas fa-envelope text-sm"></i>
                </a>
              </div>
            </div>

            {/* Quick Navigation */}
            <div>
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-sky-500 rounded-full"></span> Navigasi
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                    <i className="fas fa-angle-right text-xs text-sky-500"></i> Beranda
                  </Link>
                </li>
                <li>
                  <Link to="/jadwal" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                    <i className="fas fa-angle-right text-xs text-sky-500"></i> Jadwal Keberangkatan
                  </Link>
                </li>
                <li>
                  <Link to="/cek-pesanan" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                    <i className="fas fa-angle-right text-xs text-amber-500"></i> Cek Tiket & Pemesanan
                  </Link>
                </li>
                <li>
                  <Link to="/tentang-kami" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                    <i className="fas fa-angle-right text-xs text-sky-500"></i> Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link to="/kontak" className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                    <i className="fas fa-angle-right text-xs text-sky-500"></i> Hubungi Bantuan
                  </Link>
                </li>
              </ul>
            </div>

            {/* Fasilitas */}
            <div>
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-sky-500 rounded-full"></span> Fasilitas Kami
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-emerald-400 text-xs"></i> Penjemputan Door-to-Door
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-emerald-400 text-xs"></i> Armada Ber-AC & Nyaman
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-emerald-400 text-xs"></i> Pemilihan Kursi Bebas
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-emerald-400 text-xs"></i> Driver Profesional & Berpengalaman
                </li>
                <li className="flex items-center gap-2">
                  <i className="fas fa-check text-emerald-400 text-xs"></i> Konfirmasi Instan via WhatsApp
                </li>
              </ul>
            </div>

            {/* Pusat Bantuan */}
            <div>
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-1.5 h-4 bg-sky-500 rounded-full"></span> Pusat Bantuan
              </h3>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-start gap-3">
                  <i className="fas fa-location-dot text-sky-400 mt-1"></i>
                  <span>{address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fab fa-whatsapp text-emerald-400"></i>
                  <a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="hover:text-emerald-400">
                    {phone} (CS)
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fas fa-envelope text-sky-400"></i>
                  <a href={`mailto:${email}`} className="hover:text-white">
                    {email}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <i className="fas fa-clock text-amber-400"></i>
                  <span>Operasional: Setiap Hari 06.00 - 22.00 WIB</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>
              &copy; {new Date().getFullYear()} <strong className="text-slate-300">{brand}</strong> (Live Demo Version). Simulasi Pemesanan Tiket Travel Antar Kota.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/tentang-kami" className="hover:text-slate-300">
                Ketentuan Layanan
              </Link>
              <Link to="/kontak" className="hover:text-slate-300">
                Kebijakan Privasi
              </Link>
              <Link to="/admin/login" className="hover:text-sky-400">
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { showToast } from '../../utils/helpers';

export default function AdminLoginPage() {
  const { isAdminLoggedIn, loginAdmin, settings } = useDemo();
  const navigate = useNavigate();

  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('admin123');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  if (isAdminLoggedIn) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = loginAdmin(username.trim(), password);
    if (ok) {
      showToast('success', 'Login berhasil! Selamat datang di Portal Admin.');
      navigate('/admin');
    } else {
      setError('Username atau password salah. Gunakan kredensial demo: admin / admin123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-slate-950 text-slate-800 relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-sky-600/20 rounded-full blur-[120px]"></div>
        <div className="absolute top-1/2 -right-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-[140px]"></div>
        <div className="absolute -bottom-32 left-1/3 w-80 h-80 bg-teal-500/15 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-800/20 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-950 p-8 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/30">
                <i className="fas fa-van-shuttle text-xl"></i>
              </div>
              <div>
                <div className="text-xl font-black tracking-tight text-white flex items-center gap-1.5">
                  {settings.app_name}
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30">
                    DEMO
                  </span>
                </div>
                <div className="text-[11px] font-medium text-slate-400">Executive Management Suite</div>
              </div>
            </div>

            <div className="space-y-3 mb-8">
              <span className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                Admin Control Center
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Kendali Penuh Operasional Travel Anda
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Kelola jadwal perjalanan, tata letak denah kursi penumpang, konfirmasi pembayaran, serta konfigurasi armada dalam satu portal terpadu.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center text-xs flex-shrink-0">
                  <i className="fas fa-couch"></i>
                </div>
                <div className="text-xs">
                  <strong className="text-white block font-semibold">Visual Layout Denah Kursi</strong>
                  <span className="text-slate-400 text-[11px]">Kelola konfigurasi kursi armada</span>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-xs flex-shrink-0">
                  <i className="fas fa-money-bill-wave"></i>
                </div>
                <div className="text-xs">
                  <strong className="text-white block font-semibold">Verifikasi Pembayaran Instan</strong>
                  <span className="text-slate-400 text-[11px]">Validasi bukti transfer bank dengan cepat</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 text-xs text-slate-400">
            <Link to="/" className="hover:text-white flex items-center gap-2 transition-colors">
              <i className="fas fa-arrow-left"></i> Kembali ke Website Utama
            </Link>
          </div>
        </div>

        {/* Right Panel: Login Form */}
        <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
          <div className="mb-6">
            <h1 className="text-2xl font-extrabold text-slate-900">Masuk ke Portal Admin</h1>
            <p className="text-sm text-slate-500 mt-1">
              Gunakan akun demo di bawah ini untuk mencoba fitur dashboard & manajemen.
            </p>
          </div>

          <div className="mb-6 p-4 rounded-2xl bg-sky-50 border border-sky-200 text-xs text-sky-900 flex items-center justify-between gap-3">
            <div>
              <div className="font-bold text-sky-800 mb-0.5">Kredensial Simulasi Demo:</div>
              <div>
                Username: <code className="font-mono font-bold bg-white px-1.5 py-0.5 rounded">admin</code> &bull; Password:{' '}
                <code className="font-mono font-bold bg-white px-1.5 py-0.5 rounded">admin123</code>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setUsername('admin');
                setPassword('admin123');
              }}
              className="px-3 py-1.5 bg-sky-600 text-white rounded-xl font-bold shrink-0"
            >
              Isi Otomatis
            </button>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold flex items-center gap-2">
              <i className="fas fa-circle-exclamation"></i> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Username
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                  <i className="fas fa-user"></i>
                </span>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none"
                  placeholder="Masukkan username"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                  <i className="fas fa-lock"></i>
                </span>
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-11 pr-11 py-3 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none"
                  placeholder="Masukkan password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600"
                >
                  <i className={`fas ${showPass ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-700 hover:to-blue-700 text-white font-bold text-sm shadow-lg shadow-sky-600/25 transition-all flex items-center justify-center gap-2"
            >
              <i className="fas fa-right-to-bracket"></i> Masuk ke Dashboard
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

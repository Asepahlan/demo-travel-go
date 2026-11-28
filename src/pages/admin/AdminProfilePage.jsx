import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { showToast } from '../../utils/helpers';

export default function AdminProfilePage() {
  const { adminProfile, updateAdminProfile } = useDemo();
  const [nama, setNama] = useState(adminProfile.nama);
  const [email, setEmail] = useState(adminProfile.email);
  const [username, setUsername] = useState(adminProfile.username);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateAdminProfile({ nama, email, username });
    showToast('success', 'Profil administrator diperbarui!');
  };

  return (
    <div className="max-w-3xl space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Profil & Keamanan Akun</h2>
        <p className="text-xs text-slate-500 mt-1">
          Kelola informasi administrator yang berhak mengakses sistem
        </p>
      </div>

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-4 pb-6 mb-6 border-b border-slate-100">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center text-2xl font-black shadow-lg shadow-sky-500/25">
            {nama.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">{nama}</h3>
            <span className="text-xs text-sky-600 font-semibold">Super Administrator Demo</span>
            <div className="text-xs text-slate-400 mt-0.5">{email}</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Username Login
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition"
            >
              Simpan Profil
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

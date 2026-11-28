import React, { useState } from 'react';
import { useDemo } from '../../context/DemoContext';
import { showToast } from '../../utils/helpers';

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useDemo();
  const [form, setForm] = useState(settings);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateSettings(form);
    showToast('success', 'Pengaturan sistem berhasil disimpan!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Pengaturan Sistem Travel</h2>
        <p className="text-xs text-slate-500 mt-1">
          Konfigurasi identitas aplikasi, kontak bantuan resmi, dan nomor rekening pembayaran
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Identitas Aplikasi */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-sky-600 flex items-center gap-2">
            <i className="fas fa-globe"></i> Identitas & Kontak Aplikasi
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Nama Travel / Brand
              </label>
              <input
                type="text"
                name="app_name"
                value={form.app_name}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Tagline Layanan
              </label>
              <input
                type="text"
                name="app_tagline"
                value={form.app_tagline}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                WhatsApp CS
              </label>
              <input
                type="text"
                name="company_whatsapp"
                value={form.company_whatsapp}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Telepon Kantor
              </label>
              <input
                type="text"
                name="company_phone"
                value={form.company_phone}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Email Dukungan
              </label>
              <input
                type="email"
                name="company_email"
                value={form.company_email}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Alamat Kantor Pusat
            </label>
            <input
              type="text"
              name="company_address"
              value={form.company_address}
              onChange={handleChange}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
            />
          </div>
        </div>

        {/* Rekening Bank */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-emerald-600 flex items-center gap-2">
            <i className="fas fa-building-columns"></i> Rekening Pembayaran Resmi
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Nomor Rekening BCA
              </label>
              <input
                type="text"
                name="bank_bca_no"
                value={form.bank_bca_no}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Atas Nama (BCA)
              </label>
              <input
                type="text"
                name="bank_bca_holder"
                value={form.bank_bca_holder}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Nomor Rekening Mandiri
              </label>
              <input
                type="text"
                name="bank_mandiri_no"
                value={form.bank_mandiri_no}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                Atas Nama (Mandiri)
              </label>
              <input
                type="text"
                name="bank_mandiri_holder"
                value={form.bank_mandiri_holder}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Pengumuman Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider text-amber-600 flex items-center gap-2">
            <i className="fas fa-bullhorn"></i> Pengumuman Topbar Website
          </h3>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
              Teks Pengumuman
            </label>
            <input
              type="text"
              name="announcement_text"
              value={form.announcement_text}
              onChange={handleChange}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-amber-500 outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="ann_enabled"
              checked={form.announcement_enabled === '1'}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  announcement_enabled: e.target.checked ? '1' : '0',
                }))
              }
              className="w-4 h-4 text-sky-600 rounded"
            />
            <label htmlFor="ann_enabled" className="text-xs font-semibold text-slate-700">
              Tampilkan bar pengumuman di bagian atas website
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-8 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-sky-600/25 transition"
          >
            <i className="fas fa-save mr-1.5"></i> Simpan Semua Perubahan
          </button>
        </div>
      </form>
    </div>
  );
}

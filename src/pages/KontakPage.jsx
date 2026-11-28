import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { useDemo } from '../context/DemoContext';

export default function KontakPage() {
  const { settings } = useDemo();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Pertanyaan Jadwal');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const waText = encodeURIComponent(
      `Halo Admin ${settings.app_name}, saya ${name} (${phone}) ingin menanyakan terkait ${subject}:\n\n${message}`
    );

    Swal.fire({
      icon: 'success',
      title: 'Terima Kasih!',
      text: 'Pesan Anda telah diterima (Simulasi). Ingin langsung terhubung via WhatsApp?',
      showCancelButton: true,
      confirmButtonText: 'Buka WhatsApp',
      cancelButtonText: 'Tutup',
      confirmButtonColor: '#0284c7',
    }).then((res) => {
      if (res.isConfirmed) {
        window.open(`https://wa.me/${settings.company_whatsapp}?text=${waText}`, '_blank');
      }
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    });
  };

  return (
    <div className="bg-white">
      <div className="relative bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold mb-4 border border-white/15">
            <i className="fas fa-headset text-emerald-400"></i> Layanan Bantuan 24/7
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Hubungi Tim Travel<span className="text-sky-400">Go</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Punya pertanyaan mengenai rute, jadwal, pemesanan rombongan, atau butuh bantuan segera? Tim kami siap melayani Anda.
          </p>
        </div>
      </div>

      <div className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl mb-5">
                <i className="fab fa-whatsapp"></i>
              </div>
              <h3 className="text-lg font-bold text-slate-900">WhatsApp Resmi</h3>
              <p className="text-slate-500 text-xs mt-1 mb-4">
                Respon cepat dalam hitungan menit untuk konsultasi & pembayaran.
              </p>
              <a
                href={`https://wa.me/${settings.company_whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 font-bold text-sm text-emerald-600 hover:text-emerald-700"
              >
                {settings.company_phone} <i className="fas fa-arrow-right text-xs"></i>
              </a>
            </div>

            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-600 flex items-center justify-center text-2xl mb-5">
                <i className="fas fa-envelope"></i>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Email Dukungan</h3>
              <p className="text-slate-500 text-xs mt-1 mb-4">
                Untuk kerjasama korporasi, invoice resmi, atau saran layanan.
              </p>
              <a
                href={`mailto:${settings.company_email}`}
                className="inline-flex items-center gap-2 font-bold text-sm text-sky-600 hover:text-sky-700"
              >
                {settings.company_email} <i className="fas fa-arrow-right text-xs"></i>
              </a>
            </div>

            <div className="rounded-3xl bg-slate-50 border border-slate-200 p-8 hover:shadow-md transition-all sm:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center text-2xl mb-5">
                <i className="fas fa-location-dot"></i>
              </div>
              <h3 className="text-lg font-bold text-slate-900">Kantor Pusat</h3>
              <p className="text-slate-500 text-xs mt-1 mb-4">{settings.company_address}</p>
              <span className="text-xs font-semibold text-slate-700">
                Buka Setiap Hari: 06.00 - 22.00 WIB
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-50 py-16 sm:py-20 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 sm:p-10">
            <div className="mb-8">
              <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">Formulir Pesan</span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                Kirim Pesan ke Customer Service
              </h2>
              <p className="text-slate-500 text-xs sm:text-sm mt-1">
                Isi data di bawah ini dan kami akan membalas via email atau WhatsApp Anda.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Nama Lengkap <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    No. WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="08xxxxxxxxxx"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Email <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@contoh.com"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Topik Pertanyaan
                  </label>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  >
                    <option value="Pertanyaan Jadwal">Pertanyaan Jadwal & Rute</option>
                    <option value="Bantuan Pembayaran">Bantuan Pembayaran / Tiket</option>
                    <option value="Carter Rombongan">Carter Armada / Rombongan</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Isi Pesan <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tuliskan detail pertanyaan atau bantuan yang Anda butuhkan..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none"
                />
              </div>

              <button
                type="submit"
                className="px-8 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
              >
                <i className="fas fa-paper-plane"></i> Kirimkan Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

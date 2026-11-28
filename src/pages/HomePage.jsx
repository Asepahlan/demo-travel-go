import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useDemo } from '../context/DemoContext';
import { getRelativeDate } from '../data/seedData';
import { formatDateId, formatRupiah } from '../utils/helpers';

export default function HomePage() {
  const { kota, kecamatan, getEnrichedJadwal, settings } = useDemo();
  const navigate = useNavigate();

  const today = getRelativeDate(0);
  const [kotaAsal, setKotaAsal] = useState('');
  const [kecAsal, setKecAsal] = useState('');
  const [kotaTujuan, setKotaTujuan] = useState('');
  const [kecTujuan, setKecTujuan] = useState('');
  const [tanggal, setTanggal] = useState(today);

  const kecAsalList = kecamatan.filter((k) => k.id_kota === Number(kotaAsal));
  const kecTujuanList = kecamatan.filter((k) => k.id_kota === Number(kotaTujuan));

  const jadwalPopuler = getEnrichedJadwal()
    .filter((j) => j.tanggal_berangkat >= today)
    .sort((a, b) => (a.tanggal_berangkat + a.waktu_berangkat).localeCompare(b.tanggal_berangkat + b.waktu_berangkat))
    .slice(0, 6);

  const handleSwap = () => {
    setKotaAsal(kotaTujuan);
    setKecAsal(kecTujuan);
    setKotaTujuan(kotaAsal);
    setKecTujuan(kecAsal);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!kotaAsal || !kotaTujuan) {
      Swal.fire({
        icon: 'warning',
        title: 'Lengkapi Pencarian',
        text: 'Silakan pilih kota asal dan kota tujuan.',
        confirmButtonColor: '#0284c7',
      });
      return;
    }
    if (kotaAsal === kotaTujuan && kecAsal && kecTujuan && kecAsal === kecTujuan) {
      Swal.fire({
        icon: 'warning',
        title: 'Lokasi Sama',
        text: 'Kecamatan asal dan tujuan tidak boleh sama.',
        confirmButtonColor: '#0284c7',
      });
      return;
    }

    const params = new URLSearchParams({
      kota_asal: kotaAsal,
      kecamatan_asal: kecAsal,
      kota_tujuan: kotaTujuan,
      kecamatan_tujuan: kecTujuan,
      tanggal_berangkat: tanggal,
    });
    navigate(`/search?${params.toString()}`);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white overflow-hidden pt-12 pb-24 lg:pt-16 lg:pb-32">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sky-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-sky-300 text-xs sm:text-sm font-semibold mb-6 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
            <span>Platform Shuttle & Travel Antar Kota Door-to-Door No. 1</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight mb-6">
            Perjalanan Antar Kota Lebih{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-teal-300 to-emerald-400">
              Mudah, Aman & Nyaman
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Pesan tiket travel eksekutif dengan sistem pemilihan kursi langsung, titik jemput fleksibel, dan konfirmasi instan dalam hitungan menit.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-2 pb-6 text-slate-200">
            <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
              <div className="text-xl sm:text-2xl font-black text-sky-400">100%</div>
              <div className="text-xs text-slate-400">Pasti Berangkat</div>
            </div>
            <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
              <div className="text-xl sm:text-2xl font-black text-emerald-400">Pilih Kursi</div>
              <div className="text-xs text-slate-400">Bebas & Real-Time</div>
            </div>
            <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
              <div className="text-xl sm:text-2xl font-black text-amber-400">Door-to-Door</div>
              <div className="text-xs text-slate-400">Jemput ke Alamat</div>
            </div>
            <div className="p-3 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
              <div className="text-xl sm:text-2xl font-black text-teal-400">24/7 CS</div>
              <div className="text-xs text-slate-400">Bantuan WhatsApp</div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Booking Card */}
      <section id="searchSection" className="relative -mt-16 sm:-mt-20 z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-xl shadow-slate-900/10 border border-slate-200/80 p-6 sm:p-8 md:p-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center text-sm">
                  <i className="fas fa-magnifying-glass"></i>
                </span>
                Cari & Pesan Tiket Perjalanan
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Tentukan rute asal, tujuan, dan tanggal keberangkatan Anda
              </p>
            </div>

            <Link
              to="/cek-pesanan"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-sky-600 hover:text-sky-800 bg-sky-50 hover:bg-sky-100 px-3.5 py-2 rounded-xl transition-colors"
            >
              <i className="fas fa-ticket text-amber-500"></i> Sudah punya tiket? Cek di sini
            </Link>
          </div>

          <form onSubmit={handleSearch} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              {/* Origin */}
              <div className="lg:col-span-5 bg-slate-50 p-5 rounded-2xl border border-slate-200 hover:border-sky-300 transition-colors">
                <div className="text-xs font-bold text-sky-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <i className="fas fa-location-dot text-sky-500"></i> Keberangkatan (Asal)
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Kota Asal <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={kotaAsal}
                      onChange={(e) => {
                        setKotaAsal(e.target.value);
                        setKecAsal('');
                      }}
                      required
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                    >
                      <option value="">-- Pilih Kota Asal --</option>
                      {kota.map((k) => (
                        <option key={k.id_kota} value={k.id_kota}>
                          {k.nama_kota}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Kecamatan Asal <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={kecAsal}
                      onChange={(e) => setKecAsal(e.target.value)}
                      disabled={!kotaAsal}
                      required
                      className="w-full px-3.5 py-2.5 bg-white disabled:bg-slate-100 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <option value="">
                        {kotaAsal ? '-- Pilih Kecamatan --' : 'Pilih Kota Terlebih Dahulu'}
                      </option>
                      {kecAsalList.map((kc) => (
                        <option key={kc.id_kecamatan} value={kc.id_kecamatan}>
                          {kc.nama_kecamatan}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Swap Button */}
              <div className="lg:col-span-2 flex justify-center py-1 lg:py-0">
                <button
                  type="button"
                  onClick={handleSwap}
                  title="Tukar Asal dan Tujuan"
                  className="w-12 h-12 rounded-2xl bg-sky-50 border border-sky-200 text-sky-600 hover:bg-sky-600 hover:text-white hover:border-sky-600 shadow-sm transition-all transform hover:rotate-180 flex items-center justify-center"
                >
                  <i className="fas fa-arrows-rotate text-base"></i>
                </button>
              </div>

              {/* Destination */}
              <div className="lg:col-span-5 bg-slate-50 p-5 rounded-2xl border border-slate-200 hover:border-sky-300 transition-colors">
                <div className="text-xs font-bold text-teal-700 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <i className="fas fa-location-crosshairs text-teal-500"></i> Kedatangan (Tujuan)
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Kota Tujuan <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={kotaTujuan}
                      onChange={(e) => {
                        setKotaTujuan(e.target.value);
                        setKecTujuan('');
                      }}
                      required
                      className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                    >
                      <option value="">-- Pilih Kota Tujuan --</option>
                      {kota.map((k) => (
                        <option key={k.id_kota} value={k.id_kota}>
                          {k.nama_kota}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Kecamatan Tujuan <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={kecTujuan}
                      onChange={(e) => setKecTujuan(e.target.value)}
                      disabled={!kotaTujuan}
                      required
                      className="w-full px-3.5 py-2.5 bg-white disabled:bg-slate-100 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 outline-none transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <option value="">
                        {kotaTujuan ? '-- Pilih Kecamatan --' : 'Pilih Kota Terlebih Dahulu'}
                      </option>
                      {kecTujuanList.map((kc) => (
                        <option key={kc.id_kecamatan} value={kc.id_kecamatan}>
                          {kc.nama_kecamatan}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end pt-2">
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <i className="fas fa-calendar-day text-sky-600"></i> Tanggal Keberangkatan{' '}
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  min={today}
                  value={tanggal}
                  onChange={(e) => setTanggal(e.target.value)}
                  className="w-full px-4 py-3.5 bg-white border border-slate-300 rounded-xl text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                />
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-sky-600 to-sky-700 hover:from-sky-700 hover:to-sky-800 shadow-lg shadow-sky-600/30 transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
                >
                  <i className="fas fa-magnifying-glass"></i> Cari Jadwal Travel
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Popular Schedules Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-sky-600 mb-1">
              Rute Terfavorit
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Jadwal Keberangkatan Siap Pesan
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Temukan rute travel terpopuler dengan harga terbaik dan kursi siap pilih.
            </p>
          </div>
          <Link
            to="/jadwal"
            className="inline-flex items-center gap-2 text-sm font-bold text-sky-600 hover:text-sky-800"
          >
            Lihat Semua Jadwal <i className="fas fa-arrow-right"></i>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jadwalPopuler.map((item) => (
            <div
              key={item.id_jadwal}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-md hover:border-sky-200 transition-all p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-4 pb-3 border-b border-slate-100">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                    <i className="fas fa-calendar-day text-sky-500"></i>
                    {formatDateId(item.tanggal_berangkat)}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    <i className="fas fa-couch text-[10px]"></i> {item.kursi_tersedia} Kursi Sisa
                  </span>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-sky-500 mt-1 ring-4 ring-sky-100"></div>
                    <div>
                      <div className="text-base font-bold text-slate-900">{item.kota_asal}</div>
                      <div className="text-xs text-slate-500">{item.kec_asal}</div>
                    </div>
                  </div>
                  <div className="ml-1.5 pl-3 border-l-2 border-dashed border-slate-200 py-1 text-[11px] text-slate-400 font-medium">
                    <i className="fas fa-clock mr-1"></i> Jam: {item.waktu_berangkat} WIB
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-teal-500 mt-1 ring-4 ring-teal-100"></div>
                    <div>
                      <div className="text-base font-bold text-slate-900">{item.kota_tujuan}</div>
                      <div className="text-xs text-slate-500">{item.kec_tujuan}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block font-medium">Mulai dari</span>
                  <span className="text-lg font-black text-sky-600">{formatRupiah(item.harga)}</span>
                </div>
                <Link
                  to={`/pilih-kursi/${item.id_jadwal}`}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5 group-hover:scale-105"
                >
                  Pilih Kursi <i className="fas fa-angle-right"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why TravelGo Section */}
      <section className="bg-slate-100/60 py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">Keunggulan Layanan</span>
            <h2 className="text-3xl font-extrabold text-slate-900 mt-1">Mengapa Memilih TravelGo?</h2>
            <p className="text-slate-600 text-sm mt-2">
              Kami mengutamakan kenyamanan, kepastian waktu, dan keamanan setiap penumpang dari penjemputan hingga titik tujuan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center text-xl mb-5">
                <i className="fas fa-house-user"></i>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Door-to-Door Service</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Driver kami menjemput langsung di depan alamat rumah atau kantor Anda dan mengantar tepat ke lokasi tujuan.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center text-xl mb-5">
                <i className="fas fa-couch"></i>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Pilih Kursi Sendiri</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Tampilan layout kursi visual interaktif memungkinkan Anda bebas memilih posisi duduk favorit tanpa biaya tambahan.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl mb-5">
                <i className="fas fa-shield-halved"></i>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">Armada Nyaman & Aman</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Mobil shuttle ber-AC, kursi reclining empuk, bagasi aman, serta driver berpengalaman dengan standar safety ketat.
              </p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl mb-5">
                <i className="fas fa-qrcode"></i>
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2">E-Tiket & Verifikasi Cepat</h3>
              <p className="text-slate-600 text-xs leading-relaxed">
                Tiket digital instan dengan kode booking resmi yang dapat diakses dan dicetak kapan saja melalui fitur Cek Pesanan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">Alur Mudah</span>
          <h2 className="text-3xl font-extrabold text-slate-900 mt-1">4 Langkah Mudah Pesan Tiket</h2>
          <p className="text-slate-600 text-sm mt-2">
            Pesan tiket perjalanan Anda secara online hanya dalam beberapa menit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              num: 1,
              color: 'bg-sky-600 shadow-sky-600/30',
              title: 'Cari Rute & Tanggal',
              desc: 'Pilih kota asal, kecamatan penjemputan, kota tujuan, dan tanggal perjalanan Anda.',
            },
            {
              num: 2,
              color: 'bg-sky-600 shadow-sky-600/30',
              title: 'Pilih Nomor Kursi',
              desc: 'Lihat denah kabin mobil secara visual dan pilih kursi yang sesuai dengan keinginan Anda.',
            },
            {
              num: 3,
              color: 'bg-sky-600 shadow-sky-600/30',
              title: 'Isi Data & Bayar',
              desc: 'Masukkan nama, nomor HP, alamat penjemputan, lalu transfer ke rekening resmi TravelGo.',
            },
            {
              num: 4,
              color: 'bg-emerald-600 shadow-emerald-600/30',
              title: 'Tiket Terbit & Jemput',
              desc: 'Dapatkan E-Tiket Anda, dan pengemudi kami akan menghubungi Anda sebelum penjemputan.',
            },
          ].map((step) => (
            <div key={step.num} className="text-center p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
              <div
                className={`w-12 h-12 rounded-full ${step.color} text-white font-extrabold text-lg flex items-center justify-center mx-auto mb-4 shadow-md`}
              >
                {step.num}
              </div>
              <h3 className="font-bold text-slate-900 mb-2 text-sm">{step.title}</h3>
              <p className="text-xs text-slate-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* WhatsApp CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-sky-700 rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl shadow-emerald-600/20">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Butuh Bantuan Pemesanan atau Rute Khusus?
            </h3>
            <p className="text-emerald-100 text-sm mt-2">
              Tim Customer Service TravelGo siap mendampingi Anda 24 jam nonstop via WhatsApp untuk konsultasi rute, carter rombongan, atau perubahan jadwal.
            </p>
          </div>
          <a
            href={`https://wa.me/${settings.company_whatsapp}?text=${encodeURIComponent('Halo Admin TravelGo, saya ingin bertanya mengenai layanan travel.')}`}
            target="_blank"
            rel="noreferrer"
            className="px-8 py-4 bg-white text-emerald-800 hover:bg-emerald-50 font-extrabold text-sm rounded-2xl shadow-lg transition-transform hover:scale-105 flex items-center gap-3 flex-shrink-0"
          >
            <i className="fab fa-whatsapp text-2xl text-emerald-600"></i> Hubungi CS WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}

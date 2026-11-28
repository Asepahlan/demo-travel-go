import React from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../../context/DemoContext';
import { formatDateId, formatRupiah } from '../../utils/helpers';

export default function AdminDashboardPage() {
  const {
    adminProfile,
    getEnrichedReservasi,
    getEnrichedJadwal,
    kota,
    kecamatan,
    layouts,
  } = useDemo();

  const reservasiList = getEnrichedReservasi();
  const jadwalList = getEnrichedJadwal();

  const pendingCount = reservasiList.filter((r) => r.status === 'pending').length;
  const paidList = reservasiList.filter((r) => ['dibayar', 'selesai'].includes(r.status));
  const cancelledCount = reservasiList.filter((r) => r.status === 'dibatalkan').length;
  const totalPendapatan = paidList.reduce((sum, r) => sum + Number(r.total_harga || 0), 0);

  const recentReservasi = reservasiList.slice(0, 5);
  const upcomingJadwal = jadwalList.slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-slate-900/10 border border-slate-800">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-400/30 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Sistem Berjalan Normal &bull; {formatDateId(new Date().toISOString().slice(0, 10))}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Selamat Datang, {adminProfile.nama}!
            </h2>
            <p className="text-slate-300 text-sm mt-1.5 max-w-xl">
              Pantau kinerja pemesanan tiket, verifikasi konfirmasi transfer bank, dan kelola operasional armada travel Anda secara terpusat.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/admin/reservasi"
              className="px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-sky-500/30 flex items-center gap-2"
            >
              <i className="fas fa-ticket-alt"></i>
              <span>Cek Reservasi</span>
            </Link>
            <Link
              to="/admin/settings"
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold transition border border-slate-700 flex items-center gap-2"
            >
              <i className="fas fa-sliders-h"></i>
              <span>Pengaturan</span>
            </Link>
          </div>
        </div>
        <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-sky-500/10 rounded-full blur-2xl pointer-events-none"></div>
      </div>

      {/* Primary KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Total Pendapatan</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">{formatRupiah(totalPendapatan)}</h3>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 mt-1">
              <i className="fas fa-arrow-up"></i> {paidList.length} transaksi sukses
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl shrink-0">
            <i className="fas fa-wallet"></i>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Tiket Terbayar</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">{paidList.length}</h3>
            <span className="text-[11px] text-gray-400 font-medium mt-1 block">Status lunas / diverifikasi</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center text-xl shrink-0">
            <i className="fas fa-check-circle"></i>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Menunggu Bayar</p>
            <h3 className="text-2xl font-black text-amber-600 mt-1">{pendingCount}</h3>
            <Link
              to="/admin/pembayaran"
              className="text-[11px] font-semibold text-amber-600 hover:underline mt-1 inline-flex items-center gap-1"
            >
              <span>Verifikasi sekarang</span> <i className="fas fa-arrow-right text-[10px]"></i>
            </Link>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl shrink-0">
            <i className="fas fa-hourglass-half"></i>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Jadwal Aktif</p>
            <h3 className="text-2xl font-black text-indigo-600 mt-1">{jadwalList.length}</h3>
            <span className="text-[11px] text-gray-400 font-medium mt-1 block">Keberangkatan mendatang</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl shrink-0">
            <i className="fas fa-bus-alt"></i>
          </div>
        </div>
      </div>

      {/* Secondary Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <Link
          to="/admin/layout"
          className="bg-white p-4 rounded-xl border border-gray-100 hover:border-sky-300 transition flex items-center gap-3 group"
        >
          <span className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition text-sm">
            <i className="fas fa-couch"></i>
          </span>
          <div>
            <span className="text-xs text-gray-400 block font-medium">Layout Armada</span>
            <span className="text-base font-bold text-gray-800">{layouts.length} Konfigurasi</span>
          </div>
        </Link>

        <Link
          to="/admin/kota"
          className="bg-white p-4 rounded-xl border border-gray-100 hover:border-sky-300 transition flex items-center gap-3 group"
        >
          <span className="p-2.5 rounded-lg bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition text-sm">
            <i className="fas fa-map-marker-alt"></i>
          </span>
          <div>
            <span className="text-xs text-gray-400 block font-medium">Kota Layanan</span>
            <span className="text-base font-bold text-gray-800">{kota.length} Kota</span>
          </div>
        </Link>

        <Link
          to="/admin/kota"
          className="bg-white p-4 rounded-xl border border-gray-100 hover:border-sky-300 transition flex items-center gap-3 group"
        >
          <span className="p-2.5 rounded-lg bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white transition text-sm">
            <i className="fas fa-map-signs"></i>
          </span>
          <div>
            <span className="text-xs text-gray-400 block font-medium">Kecamatan</span>
            <span className="text-base font-bold text-gray-800">{kecamatan.length} Area</span>
          </div>
        </Link>

        <Link
          to="/admin/reservasi"
          className="bg-white p-4 rounded-xl border border-gray-100 hover:border-sky-300 transition flex items-center gap-3 group"
        >
          <span className="p-2.5 rounded-lg bg-gray-100 text-gray-600 group-hover:bg-gray-700 group-hover:text-white transition text-sm">
            <i className="fas fa-ban"></i>
          </span>
          <div>
            <span className="text-xs text-gray-400 block font-medium">Dibatalkan</span>
            <span className="text-base font-bold text-gray-800">{cancelledCount} Booking</span>
          </div>
        </Link>
      </div>

      {/* Main Two-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Reservations */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500"></span>
              <h3 className="font-bold text-gray-900 text-base">Reservasi Tiket Terbaru</h3>
            </div>
            <Link
              to="/admin/reservasi"
              className="text-xs font-semibold text-sky-600 hover:text-sky-700 flex items-center gap-1"
            >
              <span>Lihat Semua</span> <i className="fas fa-chevron-right text-[10px]"></i>
            </Link>
          </div>

          <div className="divide-y divide-gray-100 flex-1">
            {recentReservasi.map((row) => {
              const badge =
                row.status === 'dibayar' || row.status === 'selesai'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                  : row.status === 'pending'
                  ? 'bg-amber-50 text-amber-700 border-amber-100'
                  : 'bg-gray-100 text-gray-600 border-gray-200';
              return (
                <div key={row.id_reservasi} className="px-6 py-4 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-sky-600">{row.kode_booking}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badge}`}>
                        {row.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-gray-900 mt-0.5">{row.nama_pemesan}</div>
                    <div className="text-xs text-gray-500">
                      {row.jadwal?.kota_asal} → {row.jadwal?.kota_tujuan} &bull; Kursi:{' '}
                      {row.seat_numbers.join(', ')}
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-black text-gray-900">{formatRupiah(row.total_harga)}</div>
                    <div className="text-[11px] text-gray-400">
                      {formatDateId(row.jadwal?.tanggal_berangkat)}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Schedules */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 text-base">Jadwal Terdekat</h3>
            <Link to="/admin/jadwal" className="text-xs font-semibold text-sky-600 hover:text-sky-700">
              Kelola
            </Link>
          </div>
          <div className="divide-y divide-gray-100 p-4 space-y-3">
            {upcomingJadwal.map((j) => (
              <div key={j.id_jadwal} className="pt-3 first:pt-0">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm font-bold text-gray-900">
                      {j.kota_asal} → {j.kota_tujuan}
                    </div>
                    <div className="text-xs text-gray-500 mt-0.5">
                      {formatDateId(j.tanggal_berangkat)} &bull; {j.waktu_berangkat} WIB
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700">
                    {j.kursi_tersedia} sisa
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

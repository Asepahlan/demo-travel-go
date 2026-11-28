import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useDemo } from '../context/DemoContext';
import { copyText, formatDateId, formatRupiah } from '../utils/helpers';

export default function CekPesananPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('kode') || '';
  const [query, setQuery] = useState(initialQuery);
  const [submittedQuery, setSubmittedQuery] = useState(initialQuery);

  const { getEnrichedReservasi, cancelBooking, settings } = useDemo();
  const allReservasi = getEnrichedReservasi();

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    setSubmittedQuery(trimmed);
    setSearchParams(trimmed ? { kode: trimmed } : {});
  };

  const quickFill = (code) => {
    setQuery(code);
    setSubmittedQuery(code);
    setSearchParams({ kode: code });
  };

  const booking = submittedQuery
    ? allReservasi.find(
        (r) =>
          r.kode_booking.toLowerCase() === submittedQuery.toLowerCase() ||
          r.no_hp === submittedQuery
      )
    : null;

  const isPaid =
    booking &&
    (['dibayar', 'selesai'].includes(booking.status) ||
      booking.status_pembayaran === 'diverifikasi');
  const isCancelled =
    booking &&
    (booking.status === 'dibatalkan' || booking.status_pembayaran === 'ditolak');
  const isPending = booking && !isPaid && !isCancelled;

  const handleCancel = () => {
    if (!booking) return;
    Swal.fire({
      title: 'Batalkan Pemesanan?',
      text: 'Kursi yang sudah dipilih akan dilepas kembali.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Ya, Batalkan',
      cancelButtonText: 'Tidak',
    }).then((res) => {
      if (res.isConfirmed) {
        cancelBooking(booking.kode_booking);
        Swal.fire({
          icon: 'success',
          title: 'Dibatalkan',
          text: 'Pemesanan telah dibatalkan dan kursi dilepas kembali.',
          confirmButtonColor: '#0284c7',
        });
      }
    });
  };

  return (
    <div className="bg-slate-100/70 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 text-center sm:text-left">
          <nav className="flex items-center justify-center sm:justify-start gap-2 text-xs font-semibold text-slate-500 mb-3">
            <Link to="/" className="hover:text-sky-600">
              Beranda
            </Link>
            <i className="fas fa-chevron-right text-[10px] text-slate-400"></i>
            <span className="text-sky-600">Cek Status Pemesanan</span>
          </nav>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Cek Status Pemesanan & E-Tiket
          </h1>
          <p className="text-slate-600 text-sm mt-1">
            Lacak status tiket, unggah bukti transfer, atau cetak e-tiket resmi perjalanan Anda.
          </p>
        </div>

        {/* Search Box Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <i className="fas fa-ticket"></i>
              </div>
              <input
                type="text"
                required
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Masukkan Kode Booking (contoh: TRV2026001) atau No. HP"
                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:border-sky-500 focus:bg-white outline-none transition-all uppercase placeholder:normal-case"
              />
            </div>
            <button
              type="submit"
              className="px-7 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
            >
              <i className="fas fa-magnifying-glass"></i> Cek Tiket
            </button>
          </form>

          {/* Demo Sample Codes */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-slate-600">Contoh Kode Demo:</span>
            {allReservasi.slice(0, 4).map((r) => (
              <button
                key={r.kode_booking}
                type="button"
                onClick={() => quickFill(r.kode_booking)}
                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-sky-100 hover:text-sky-700 font-mono font-semibold transition-colors"
              >
                {r.kode_booking}
              </button>
            ))}
          </div>
        </div>

        {submittedQuery && !booking && (
          <div className="bg-white rounded-2xl shadow-sm border border-rose-100 p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4 text-2xl">
              <i className="fas fa-magnifying-glass"></i>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Pemesanan Tidak Ditemukan</h3>
            <p className="text-slate-600 text-sm max-w-md mx-auto mb-6">
              Pemesanan dengan kode atau nomor <strong>{submittedQuery}</strong> tidak ditemukan. Pastikan kode yang Anda masukkan sesuai.
            </p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold rounded-xl transition-colors"
            >
              <i className="fas fa-arrow-left"></i> Kembali ke Beranda
            </Link>
          </div>
        )}

        {booking && (
          <div className="bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden mb-8">
            <div
              className={`px-6 py-5 ${
                isPaid
                  ? 'bg-emerald-600'
                  : isCancelled
                  ? 'bg-rose-600'
                  : 'bg-gradient-to-r from-sky-600 to-sky-700'
              } text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4`}
            >
              <div>
                <div className="text-xs uppercase tracking-wider text-sky-100 font-semibold mb-1">
                  Informasi Pemesanan
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl sm:text-2xl font-black font-mono tracking-wide">
                    {booking.kode_booking}
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(booking.kode_booking, 'Kode booking berhasil disalin!')}
                    className="text-xs bg-white/20 hover:bg-white/30 text-white px-2.5 py-1 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <i className="fas fa-copy"></i> Salin
                  </button>
                </div>
              </div>

              <div>
                {isPaid ? (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-white text-emerald-700 shadow-sm">
                    <i className="fas fa-circle-check"></i> Pembayaran Lunas
                  </span>
                ) : isCancelled ? (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-white text-rose-700 shadow-sm">
                    <i className="fas fa-ban"></i> Dibatalkan
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-amber-400 text-amber-950 shadow-sm animate-pulse">
                    <i className="fas fa-clock"></i> Menunggu Pembayaran
                  </span>
                )}
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600">
                    <i className="fas fa-route"></i> Rute Perjalanan
                  </div>
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="text-lg font-bold text-slate-900">{booking.jadwal?.kota_asal}</div>
                      <div className="text-xs text-slate-500">{booking.jadwal?.kec_asal}</div>
                    </div>
                    <div className="px-2 text-slate-400">
                      <i className="fas fa-arrow-right-long text-lg"></i>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-slate-900">{booking.jadwal?.kota_tujuan}</div>
                      <div className="text-xs text-slate-500">{booking.jadwal?.kec_tujuan}</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600">
                    <i className="fas fa-calendar-check"></i> Jadwal Keberangkatan
                  </div>
                  <div className="flex items-center gap-6">
                    <div>
                      <div className="text-xs text-slate-500">Tanggal</div>
                      <div className="text-base font-bold text-slate-900">
                        {formatDateId(booking.jadwal?.tanggal_berangkat)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Jam Berangkat</div>
                      <div className="text-base font-bold text-slate-900">
                        {booking.jadwal?.waktu_berangkat} WIB
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-100">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Detail Penumpang
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Nama Lengkap:</span>
                      <strong className="text-slate-900">{booking.nama_pemesan}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Nomor Telepon:</span>
                      <span className="text-slate-900 font-mono">{booking.no_hp}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Email:</span>
                      <span className="text-slate-900">{booking.email || '-'}</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-slate-200 gap-2">
                      <span className="text-slate-500 shrink-0">Titik Jemput:</span>
                      <span className="text-slate-800 text-right">{booking.alamat_jemput || '-'}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Kursi & Pembayaran
                  </div>
                  <div className="bg-slate-50 p-4 rounded-xl space-y-2 text-sm">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Nomor Kursi:</span>
                      <div className="flex flex-wrap gap-1">
                        {booking.seat_numbers.map((s) => (
                          <span key={s} className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded font-bold text-xs">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Jumlah Kursi:</span>
                      <span className="font-semibold text-slate-800">{booking.seat_numbers.length} Kursi</span>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                      <span className="text-slate-700 font-bold">Total Tagihan:</span>
                      <span className="text-xl font-black text-sky-600">{formatRupiah(booking.total_harga)}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-wrap gap-3">
                  {isPaid && (
                    <Link
                      to={`/cetak-tiket/${booking.kode_booking}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-600/20 transition-all"
                    >
                      <i className="fas fa-print"></i> Cetak E-Tiket Resmi
                    </Link>
                  )}

                  {isPending && (
                    <Link
                      to={`/booking-success/${booking.kode_booking}`}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl shadow-md shadow-sky-600/20 transition-all"
                    >
                      <i className="fas fa-upload"></i> Bayar / Upload Bukti
                    </Link>
                  )}

                  <a
                    href={`https://wa.me/${settings.company_whatsapp}?text=${encodeURIComponent(
                      `Halo Admin ${settings.app_name}, saya ingin konfirmasi tiket dengan kode booking ${booking.kode_booking} atas nama ${booking.nama_pemesan}`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold text-sm rounded-xl border border-emerald-200 transition-colors"
                  >
                    <i className="fab fa-whatsapp text-emerald-600 text-base"></i> Bantuan via WhatsApp
                  </a>
                </div>

                {isPending && settings.allow_customer_cancel === '1' && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="text-rose-600 hover:text-rose-800 text-sm font-semibold hover:underline"
                  >
                    <i className="fas fa-trash-can mr-1"></i> Batalkan Pemesanan
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

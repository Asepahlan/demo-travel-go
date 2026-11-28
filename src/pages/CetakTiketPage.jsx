import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { formatDateLongId, formatRupiah } from '../utils/helpers';

export default function CetakTiketPage() {
  const { code } = useParams();
  const { getEnrichedReservasi, settings } = useDemo();

  const tiket = getEnrichedReservasi().find(
    (r) => r.kode_booking.toUpperCase() === (code || '').toUpperCase()
  );

  if (!tiket) {
    return (
      <div className="bg-slate-100 min-h-screen p-8 flex items-center justify-center">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 text-center max-w-md">
          <h2 className="text-xl font-bold text-slate-900 mb-2">E-Tiket Tidak Ditemukan</h2>
          <p className="text-sm text-slate-500 mb-6">Kode booking {code} tidak tersedia.</p>
          <Link to="/cek-pesanan" className="px-5 py-2.5 bg-sky-600 text-white rounded-xl text-xs font-bold">
            Kembali ke Cek Pesanan
          </Link>
        </div>
      </div>
    );
  }

  const isLunas =
    ['dibayar', 'selesai'].includes(tiket.status) ||
    tiket.status_pembayaran === 'diverifikasi';
  const tanggalCetak = new Date().toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="bg-slate-100 min-h-screen p-4 sm:p-8 flex flex-col items-center justify-center">
      <div className="max-w-xl w-full">
        <div className="mb-4 flex items-center justify-between no-print">
          <Link
            to={`/cek-pesanan?kode=${tiket.kode_booking}`}
            className="text-xs font-bold text-slate-600 hover:text-sky-600 flex items-center gap-1.5 transition-colors"
          >
            <i className="fas fa-arrow-left"></i> Kembali ke Cek Pesanan
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
          >
            <i className="fas fa-print"></i> Cetak / Simpan PDF
          </button>
        </div>

        <div className="ticket-card bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden relative">
          <div className="hidden sm:block absolute -left-4 top-48 w-8 h-8 rounded-full bg-slate-100 border border-slate-200 z-10"></div>
          <div className="hidden sm:block absolute -right-4 top-48 w-8 h-8 rounded-full bg-slate-100 border border-slate-200 z-10"></div>

          {/* Ticket Header */}
          <div className="bg-slate-900 text-white p-6 sm:p-7 flex items-center justify-between border-b-2 border-dashed border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-sky-600 flex items-center justify-center text-white text-xl shadow-md">
                <i className="fas fa-van-shuttle"></i>
              </div>
              <div>
                <div className="text-xl font-black tracking-tight">
                  Travel<span className="text-sky-400">Go</span>
                </div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  Boarding Pass & E-Tiket Resmi
                </div>
              </div>
            </div>

            <div className="text-right">
              {isLunas ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <i className="fas fa-check-circle"></i> LUNAS
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  <i className="fas fa-clock"></i> PENDING
                </span>
              )}
              <div className="text-[10px] text-slate-400 font-mono mt-1">{tanggalCetak}</div>
            </div>
          </div>

          {/* Ticket Body */}
          <div className="p-6 sm:p-7 space-y-6">
            <div className="bg-sky-50 rounded-2xl p-5 border border-sky-100 flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold text-sky-600 uppercase tracking-wider">Asal</div>
                <div className="text-xl font-black text-slate-900">{tiket.jadwal?.kota_asal}</div>
                <div className="text-xs text-slate-500">{tiket.jadwal?.kec_asal}</div>
              </div>

              <div className="text-center px-4">
                <div className="text-[11px] font-semibold text-slate-400 mb-1">
                  {tiket.jadwal?.estimasi_jam ? `${tiket.jadwal.estimasi_jam} Jam` : 'Shuttle'}
                </div>
                <div className="flex items-center gap-1 text-sky-600">
                  <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                  <span className="w-12 h-0.5 bg-sky-400 border-t border-dashed"></span>
                  <i className="fas fa-van-shuttle text-xs"></i>
                </div>
              </div>

              <div className="text-right">
                <div className="text-[11px] font-bold text-sky-600 uppercase tracking-wider">Tujuan</div>
                <div className="text-xl font-black text-slate-900">{tiket.jadwal?.kota_tujuan}</div>
                <div className="text-xs text-slate-500">{tiket.jadwal?.kec_tujuan}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-6 border-b border-slate-100 text-sm">
              <div>
                <span className="text-xs text-slate-400 block font-semibold">Tanggal</span>
                <strong className="text-slate-800 text-xs sm:text-sm">
                  {formatDateLongId(tiket.jadwal?.tanggal_berangkat)}
                </strong>
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-semibold">Jam Berangkat</span>
                <strong className="text-slate-800 text-xs sm:text-sm">
                  {tiket.jadwal?.waktu_berangkat} WIB
                </strong>
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-semibold">Nomor Kursi</span>
                <strong className="text-sky-600 text-xs sm:text-sm font-mono">
                  {tiket.seat_numbers.join(', ') || '-'}
                </strong>
              </div>
              <div>
                <span className="text-xs text-slate-400 block font-semibold">Total Biaya</span>
                <strong className="text-slate-900 text-xs sm:text-sm">
                  {formatRupiah(tiket.total_harga)}
                </strong>
              </div>
            </div>

            <div className="space-y-3 pb-6 border-b border-slate-100 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Nama Penumpang:</span>
                <strong className="text-slate-900">{tiket.nama_pemesan}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">No. WhatsApp / HP:</span>
                <span className="text-slate-900 font-mono">{tiket.no_hp}</span>
              </div>
              <div className="flex justify-between items-start gap-4">
                <span className="text-slate-500 shrink-0">Titik Jemput:</span>
                <span className="text-slate-800 text-right">{tiket.alamat_jemput}</span>
              </div>
            </div>

            {/* Barcode & Footer */}
            <div className="text-center pt-2">
              <div className="barcode-font text-slate-900 select-all">
                {tiket.kode_booking.toUpperCase()}
              </div>
              <div className="font-mono font-bold text-sm tracking-widest text-slate-700 mt-1">
                {tiket.kode_booking.toUpperCase()}
              </div>
              <p className="text-[11px] text-slate-400 mt-3">
                Tunjukkan E-Tiket ini kepada pengemudi {settings.app_name} saat penjemputan.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

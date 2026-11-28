import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { getRelativeDate } from '../data/seedData';
import { formatDateId, formatRupiah } from '../utils/helpers';

export default function JadwalPage() {
  const { kota, getEnrichedJadwal } = useDemo();
  const today = getRelativeDate(0);

  const [filterAsal, setFilterAsal] = useState('');
  const [filterTujuan, setFilterTujuan] = useState('');
  const [filterTanggal, setFilterTanggal] = useState('');

  const allSchedules = getEnrichedJadwal()
    .filter((j) => j.tanggal_berangkat >= today)
    .filter((j) => (!filterAsal ? true : j.id_kota_asal === Number(filterAsal)))
    .filter((j) => (!filterTujuan ? true : j.id_kota_tujuan === Number(filterTujuan)))
    .filter((j) => (!filterTanggal ? true : j.tanggal_berangkat === filterTanggal))
    .sort((a, b) => (a.tanggal_berangkat + a.waktu_berangkat).localeCompare(b.tanggal_berangkat + b.waktu_berangkat));

  const hasFilter = Boolean(filterAsal || filterTujuan || filterTanggal);

  const resetFilters = () => {
    setFilterAsal('');
    setFilterTujuan('');
    setFilterTanggal('');
  };

  return (
    <div className="bg-slate-100/70 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">
            Jadwal Keberangkatan Terkini
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
            Pilih Jadwal & Rute Travel Anda
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Temukan jadwal perjalanan antar kota terbaik dengan armada executive, fasilitas lengkap, dan kursi siap pilih.
          </p>
        </div>

        {/* Filter Box Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Kota Asal
              </label>
              <select
                value={filterAsal}
                onChange={(e) => setFilterAsal(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 outline-none"
              >
                <option value="">Semua Kota Asal</option>
                {kota.map((k) => (
                  <option key={k.id_kota} value={k.id_kota}>
                    {k.nama_kota}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Kota Tujuan
              </label>
              <select
                value={filterTujuan}
                onChange={(e) => setFilterTujuan(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 outline-none"
              >
                <option value="">Semua Kota Tujuan</option>
                {kota.map((k) => (
                  <option key={k.id_kota} value={k.id_kota}>
                    {k.nama_kota}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Tanggal Berangkat
              </label>
              <input
                type="date"
                min={today}
                value={filterTanggal}
                onChange={(e) => setFilterTanggal(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={resetFilters}
                className="flex-1 py-2.5 px-4 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
              >
                <i className="fas fa-filter"></i> {hasFilter ? 'Reset Filter' : 'Semua Jadwal'}
              </button>
            </div>
          </div>
        </div>

        {/* Schedule List */}
        {allSchedules.length > 0 ? (
          <div className="space-y-4">
            {allSchedules.map((item) => {
              const isTersedia = item.kursi_tersedia > 0;
              return (
                <div
                  key={item.id_jadwal}
                  className="bg-white rounded-2xl border border-slate-200/90 hover:border-sky-300 shadow-sm hover:shadow-md transition-all p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex-grow space-y-4 md:space-y-0 md:flex md:items-center md:gap-8">
                    <div className="text-left md:text-center md:w-32 flex-shrink-0">
                      <div className="text-2xl font-black text-slate-900">
                        {item.waktu_berangkat}{' '}
                        <span className="text-xs font-semibold text-slate-400">WIB</span>
                      </div>
                      <div className="text-xs font-semibold text-slate-500 mt-0.5">
                        <i className="fas fa-calendar-day text-sky-500 mr-1"></i>
                        {formatDateId(item.tanggal_berangkat)}
                      </div>
                    </div>

                    <div className="flex-grow flex items-center gap-4">
                      <div>
                        <div className="text-base font-bold text-slate-900">{item.kota_asal}</div>
                        <div className="text-xs text-slate-500">{item.kec_asal}</div>
                      </div>

                      <div className="flex-grow flex items-center justify-center px-2">
                        <div className="w-full max-w-[120px] flex items-center">
                          <span className="w-2 h-2 rounded-full bg-sky-500"></span>
                          <div className="flex-grow border-t-2 border-dashed border-sky-300 mx-1"></div>
                          <i className="fas fa-van-shuttle text-xs text-sky-600"></i>
                        </div>
                      </div>

                      <div className="text-right">
                        <div className="text-base font-bold text-slate-900">{item.kota_tujuan}</div>
                        <div className="text-xs text-slate-500">{item.kec_tujuan}</div>
                      </div>
                    </div>

                    <div className="md:w-36 flex-shrink-0 text-left md:text-center">
                      {isTersedia ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                          <i className="fas fa-couch text-[10px]"></i> {item.kursi_tersedia} Kursi Tersedia
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                          <i className="fas fa-ban text-[10px]"></i> Kursi Penuh
                        </span>
                      )}
                      <div className="text-[11px] text-slate-400 mt-1">{item.nama_layout}</div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between md:flex-col md:items-end gap-3 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 flex-shrink-0">
                    <div className="text-left md:text-right">
                      <span className="text-[11px] text-slate-400 block font-semibold">Tarif Tiket</span>
                      <span className="text-xl font-black text-sky-600">{formatRupiah(item.harga)}</span>
                    </div>

                    {isTersedia ? (
                      <Link
                        to={`/pilih-kursi/${item.id_jadwal}`}
                        className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center gap-2"
                      >
                        Pilih Kursi <i className="fas fa-arrow-right"></i>
                      </Link>
                    ) : (
                      <button
                        disabled
                        className="px-6 py-2.5 bg-slate-200 text-slate-400 font-bold text-xs rounded-xl cursor-not-allowed"
                      >
                        Penuh
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-lg mx-auto">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4 text-2xl">
              <i className="fas fa-calendar-xmark"></i>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">Tidak Ada Jadwal Ditemukan</h3>
            <p className="text-slate-500 text-xs sm:text-sm mb-6">
              Maaf, tidak ada jadwal perjalanan yang cocok dengan filter pencarian Anda. Silakan coba pilih kota atau tanggal lain.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-600 text-white font-bold text-xs rounded-xl shadow-md"
            >
              <i className="fas fa-rotate-left"></i> Tampilkan Semua Jadwal
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

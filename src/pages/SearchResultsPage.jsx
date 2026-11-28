import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useDemo } from '../context/DemoContext';
import { addHoursToTime, formatDateLongId, formatRupiah } from '../utils/helpers';

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const { kota, getEnrichedJadwal } = useDemo();

  const kotaAsalId = Number(searchParams.get('kota_asal') || 0);
  const kecAsalId = Number(searchParams.get('kecamatan_asal') || 0);
  const kotaTujuanId = Number(searchParams.get('kota_tujuan') || 0);
  const kecTujuanId = Number(searchParams.get('kecamatan_tujuan') || 0);
  const tanggal = searchParams.get('tanggal_berangkat') || '';

  const kotaAsalName = kota.find((k) => k.id_kota === kotaAsalId)?.nama_kota || 'Asal';
  const kotaTujuanName = kota.find((k) => k.id_kota === kotaTujuanId)?.nama_kota || 'Tujuan';

  const results = getEnrichedJadwal()
    .filter((j) => (!kotaAsalId ? true : j.id_kota_asal === kotaAsalId))
    .filter((j) => (!kotaTujuanId ? true : j.id_kota_tujuan === kotaTujuanId))
    .filter((j) => (!tanggal ? true : j.tanggal_berangkat === tanggal))
    .filter((j) => (!kecAsalId ? true : j.id_kecamatan_asal === kecAsalId))
    .filter((j) => (!kecTujuanId ? true : j.id_kecamatan_tujuan === kecTujuanId))
    .sort((a, b) => a.waktu_berangkat.localeCompare(b.waktu_berangkat));

  // Also show same-city-pair schedules on that date if exact kecamatan had no match
  const fallbackSameCity =
    results.length === 0
      ? getEnrichedJadwal().filter(
          (j) =>
            j.id_kota_asal === kotaAsalId &&
            j.id_kota_tujuan === kotaTujuanId &&
            (!tanggal || j.tanggal_berangkat === tanggal)
        )
      : [];

  const displayList = results.length > 0 ? results : fallbackSameCity;

  return (
    <div className="bg-slate-100/70 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Search Context Header */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-2">
                <Link to="/" className="hover:text-sky-600">
                  Beranda
                </Link>
                <i className="fas fa-chevron-right text-[10px] text-slate-400"></i>
                <span className="text-sky-600">Hasil Pencarian</span>
              </nav>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {kotaAsalName} <i className="fas fa-arrow-right text-base text-sky-500 mx-2"></i>{' '}
                {kotaTujuanName}
              </h1>

              <p className="text-xs sm:text-sm text-slate-500 mt-1 flex flex-wrap items-center gap-2">
                <i className="fas fa-calendar-day text-sky-600"></i>
                Tanggal: <strong>{formatDateLongId(tanggal)}</strong>
                <span className="text-slate-300">|</span>
                <span>
                  Ditemukan <strong>{displayList.length}</strong> jadwal
                </span>
              </p>
            </div>

            <Link
              to="/"
              className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors self-start md:self-center flex items-center gap-2"
            >
              <i className="fas fa-sliders"></i> Ubah Pencarian
            </Link>
          </div>
        </div>

        {results.length === 0 && fallbackSameCity.length > 0 && (
          <div className="mb-6 p-4 bg-sky-50 border border-sky-200 text-sky-800 rounded-2xl text-xs sm:text-sm flex items-center gap-3">
            <i className="fas fa-circle-info text-sky-600 text-lg"></i>
            <span>
              Tidak ada jadwal persis di kecamatan pilihan Anda, berikut jadwal tersedia untuk rute{' '}
              <strong>
                {kotaAsalName} → {kotaTujuanName}
              </strong>
              :
            </span>
          </div>
        )}

        {displayList.length > 0 ? (
          <div className="space-y-4">
            {displayList.map((item) => {
              const isTersedia = item.kursi_tersedia > 0;
              const waktuTiba = addHoursToTime(item.waktu_berangkat, item.estimasi_jam || 3);
              return (
                <div
                  key={item.id_jadwal}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 hover:border-sky-300 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6"
                >
                  <div className="flex-grow space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-sky-50 text-sky-700 border border-sky-200 flex items-center gap-1.5">
                        <i className="fas fa-van-shuttle"></i> {item.nama_layout}
                      </span>
                      {isTersedia ? (
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <i className="fas fa-couch text-[10px]"></i> {item.kursi_tersedia} Kursi Tersedia
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <i className="fas fa-ban text-[10px]"></i> Kursi Penuh
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center pt-1">
                      <div>
                        <div className="text-2xl font-black text-slate-900">
                          {item.waktu_berangkat} <span className="text-xs font-semibold text-slate-400">WIB</span>
                        </div>
                        <div className="text-sm font-bold text-slate-800">{item.kota_asal}</div>
                        <div className="text-xs text-slate-500">{item.kec_asal}</div>
                      </div>

                      <div className="text-center px-2 py-2 sm:py-0">
                        <div className="text-[11px] font-semibold text-slate-400 mb-1">
                          <i className="fas fa-clock mr-1"></i> Estimasi {item.estimasi_jam || 3} Jam
                        </div>
                        <div className="flex items-center justify-center">
                          <span className="w-2.5 h-2.5 rounded-full bg-sky-500 ring-4 ring-sky-100"></span>
                          <div className="flex-grow max-w-[140px] border-t-2 border-dashed border-sky-300 mx-2"></div>
                          <span className="w-2.5 h-2.5 rounded-full bg-teal-500 ring-4 ring-teal-100"></span>
                        </div>
                        <div className="text-[10px] text-emerald-600 font-semibold mt-1">
                          Layanan Door-to-Door
                        </div>
                      </div>

                      <div className="sm:text-right">
                        <div className="text-2xl font-black text-slate-900">
                          {waktuTiba} <span className="text-xs font-semibold text-slate-400">WIB</span>
                        </div>
                        <div className="text-sm font-bold text-slate-800">{item.kota_tujuan}</div>
                        <div className="text-xs text-slate-500">{item.kec_tujuan}</div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:w-60 flex-shrink-0 flex items-center justify-between lg:flex-col lg:items-end gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                    <div className="lg:text-right">
                      <span className="text-[11px] text-slate-400 block font-semibold">Harga per Kursi</span>
                      <span className="text-2xl font-black text-sky-600">{formatRupiah(item.harga)}</span>
                    </div>

                    {isTersedia ? (
                      <Link
                        to={`/pilih-kursi/${item.id_jadwal}`}
                        className="px-7 py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center gap-2"
                      >
                        Pilih Kursi <i className="fas fa-arrow-right text-xs"></i>
                      </Link>
                    ) : (
                      <button
                        disabled
                        className="px-7 py-3 bg-slate-200 text-slate-400 font-bold text-sm rounded-xl cursor-not-allowed"
                      >
                        Habis
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm max-w-xl mx-auto">
            <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4 text-2xl">
              <i className="fas fa-route"></i>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Tidak Ada Jadwal di Tanggal Tersebut</h3>
            <p className="text-slate-500 text-xs sm:text-sm mb-6 leading-relaxed">
              Maaf, belum ada jadwal keberangkatan travel untuk rute <strong>{kotaAsalName}</strong> ke{' '}
              <strong>{kotaTujuanName}</strong> pada tanggal <strong>{formatDateLongId(tanggal)}</strong>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                to="/jadwal"
                className="px-6 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md transition-all"
              >
                <i className="fas fa-calendar-days mr-1.5"></i> Lihat Semua Jadwal Tersedia
              </Link>
              <Link
                to="/"
                className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-all"
              >
                <i className="fas fa-arrow-left mr-1.5"></i> Ganti Tanggal Lain
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

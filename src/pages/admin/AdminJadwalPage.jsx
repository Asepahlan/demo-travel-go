import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { useDemo } from '../../context/DemoContext';
import { formatDateId, formatRupiah, showToast } from '../../utils/helpers';
import { getRelativeDate } from '../../data/seedData';

export default function AdminJadwalPage() {
  const { getEnrichedJadwal, kota, kecamatan, layouts, addJadwal, deleteJadwal } = useDemo();
  const schedules = getEnrichedJadwal();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [kotaAsal, setKotaAsal] = useState('');
  const [kecAsal, setKecAsal] = useState('');
  const [kotaTujuan, setKotaTujuan] = useState('');
  const [kecTujuan, setKecTujuan] = useState('');
  const [layoutId, setLayoutId] = useState('');
  const [tanggal, setTanggal] = useState(getRelativeDate(1));
  const [waktu, setWaktu] = useState('08:00');
  const [harga, setHarga] = useState('150000');
  const [estimasi, setEstimasi] = useState('3');
  const [keterangan, setKeterangan] = useState('');

  const kecAsalList = kecamatan.filter((k) => k.id_kota === Number(kotaAsal));
  const kecTujuanList = kecamatan.filter((k) => k.id_kota === Number(kotaTujuan));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!kotaAsal || !kecAsal || !kotaTujuan || !kecTujuan || !layoutId) {
      showToast('warning', 'Mohon lengkapi seluruh kolom formulir');
      return;
    }

    addJadwal({
      id_kota_asal: kotaAsal,
      id_kecamatan_asal: kecAsal,
      id_kota_tujuan: kotaTujuan,
      id_kecamatan_tujuan: kecTujuan,
      id_layout_kursi: layoutId,
      tanggal_berangkat: tanggal,
      waktu_berangkat: waktu,
      harga,
      estimasi_jam: estimasi,
      keterangan,
    });

    showToast('success', 'Jadwal baru berhasil ditambahkan!');
    setIsModalOpen(false);
    // Reset form
    setKotaAsal('');
    setKecAsal('');
    setKotaTujuan('');
    setKecTujuan('');
    setLayoutId('');
    setKeterangan('');
  };

  const handleDelete = (j) => {
    Swal.fire({
      title: 'Hapus Jadwal?',
      text: `${j.kota_asal} → ${j.kota_tujuan} (${formatDateId(j.tanggal_berangkat)} jam ${j.waktu_berangkat})`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      confirmButtonText: 'Ya, Hapus',
      cancelButtonText: 'Batal',
    }).then((res) => {
      if (res.isConfirmed) {
        deleteJadwal(j.id_jadwal);
        showToast('success', 'Jadwal berhasil dihapus');
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Manajemen Jadwal Keberangkatan</h2>
          <p className="text-xs text-slate-500 mt-1">
            Atur rute travel, armada shuttle, jam keberangkatan, dan tarif tiket
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-600/20 transition flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Tambah Jadwal Baru
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Rute Perjalanan</th>
                <th className="py-3.5 px-4">Keberangkatan</th>
                <th className="py-3.5 px-4">Armada & Kursi</th>
                <th className="py-3.5 px-4">Harga Tiket</th>
                <th className="py-3.5 px-4">Keterangan</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {schedules.map((j) => (
                <tr key={j.id_jadwal} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">
                      {j.kota_asal} → {j.kota_tujuan}
                    </div>
                    <div className="text-xs text-slate-500">
                      {j.kec_asal} ke {j.kec_tujuan}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-800">
                      {formatDateId(j.tanggal_berangkat)}
                    </div>
                    <div className="text-xs text-slate-500">
                      {j.waktu_berangkat} WIB &bull; Est. {j.estimasi_jam || 3} jam
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="font-semibold text-slate-800">{j.nama_layout}</span>
                    <div className="text-xs text-emerald-600 font-bold mt-0.5">
                      {j.kursi_tersedia} kursi tersedia
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-sky-600">
                    {formatRupiah(j.harga)}
                  </td>
                  <td className="py-3.5 px-4 text-xs text-slate-500 max-w-xs truncate">
                    {j.keterangan || '-'}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleDelete(j)}
                      className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs transition"
                      title="Hapus Jadwal"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {schedules.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400 text-sm">
                    Belum ada jadwal keberangkatan yang dibuat.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Tambah Jadwal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex justify-between items-center pb-4 mb-6 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <i className="fas fa-calendar-plus text-sky-600"></i> Buat Jadwal Keberangkatan Baru
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <i className="fas fa-times text-lg"></i>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Kota Asal <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={kotaAsal}
                    onChange={(e) => {
                      setKotaAsal(e.target.value);
                      setKecAsal('');
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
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
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Kecamatan Asal <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    disabled={!kotaAsal}
                    value={kecAsal}
                    onChange={(e) => setKecAsal(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm disabled:opacity-50 focus:ring-2 focus:ring-sky-500 outline-none"
                  >
                    <option value="">-- Pilih Kecamatan --</option>
                    {kecAsalList.map((kc) => (
                      <option key={kc.id_kecamatan} value={kc.id_kecamatan}>
                        {kc.nama_kecamatan}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Kota Tujuan <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={kotaTujuan}
                    onChange={(e) => {
                      setKotaTujuan(e.target.value);
                      setKecTujuan('');
                    }}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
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
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Kecamatan Tujuan <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    disabled={!kotaTujuan}
                    value={kecTujuan}
                    onChange={(e) => setKecTujuan(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm disabled:opacity-50 focus:ring-2 focus:ring-sky-500 outline-none"
                  >
                    <option value="">-- Pilih Kecamatan --</option>
                    {kecTujuanList.map((kc) => (
                      <option key={kc.id_kecamatan} value={kc.id_kecamatan}>
                        {kc.nama_kecamatan}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Konfigurasi Armada <span className="text-rose-500">*</span>
                  </label>
                  <select
                    required
                    value={layoutId}
                    onChange={(e) => setLayoutId(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  >
                    <option value="">-- Pilih Layout --</option>
                    {layouts.map((l) => (
                      <option key={l.id_layout} value={l.id_layout}>
                        {l.nama_layout}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Tanggal Berangkat <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    value={tanggal}
                    onChange={(e) => setTanggal(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Jam Berangkat <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="time"
                    required
                    value={waktu}
                    onChange={(e) => setWaktu(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Tarif Tiket (Rp) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={10000}
                    step={5000}
                    value={harga}
                    onChange={(e) => setHarga(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Estimasi Tempuh (Jam)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={24}
                    value={estimasi}
                    onChange={(e) => setEstimasi(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Keterangan / Rute Tol
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Via Tol Cipali Non Stop..."
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-xs hover:bg-slate-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/20"
                >
                  Simpan Jadwal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

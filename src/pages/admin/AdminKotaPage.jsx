import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { useDemo } from '../../context/DemoContext';
import { showToast } from '../../utils/helpers';

export default function AdminKotaPage() {
  const { kota, kecamatan, addKota, deleteKota, addKecamatan, deleteKecamatan } = useDemo();

  const [newKotaName, setNewKotaName] = useState('');
  const [selectedKotaId, setSelectedKotaId] = useState(kota[0]?.id_kota || 1);
  const [newKecName, setNewKecName] = useState('');

  const activeKota = kota.find((k) => k.id_kota === Number(selectedKotaId)) || kota[0];
  const activeKecamatanList = kecamatan.filter((kc) => kc.id_kota === Number(activeKota?.id_kota));

  const handleAddKota = (e) => {
    e.preventDefault();
    if (!newKotaName.trim()) return;
    addKota(newKotaName.trim());
    setNewKotaName('');
    showToast('success', 'Kota baru berhasil ditambahkan!');
  };

  const handleDeleteKota = (k) => {
    if (kota.length <= 1) {
      showToast('warning', 'Minimal harus tersisa 1 kota!');
      return;
    }
    Swal.fire({
      title: `Hapus Kota ${k.nama_kota}?`,
      text: 'Semua kecamatan di kota ini akan ikut dihapus.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      confirmButtonText: 'Hapus',
    }).then((res) => {
      if (res.isConfirmed) {
        deleteKota(k.id_kota);
        setSelectedKotaId(kota.find((x) => x.id_kota !== k.id_kota)?.id_kota);
        showToast('success', 'Kota dihapus.');
      }
    });
  };

  const handleAddKecamatan = (e) => {
    e.preventDefault();
    if (!newKecName.trim()) return;
    addKecamatan(activeKota.id_kota, newKecName.trim());
    setNewKecName('');
    showToast('success', 'Kecamatan baru berhasil ditambahkan!');
  };

  const handleDeleteKecamatan = (kc) => {
    deleteKecamatan(kc.id_kecamatan);
    showToast('success', 'Kecamatan dihapus.');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">Master Data Wilayah (Kota & Kecamatan)</h2>
        <p className="text-xs text-slate-500 mt-1">
          Kelola kota layanan antar kota dan titik penjemputan door-to-door per kecamatan
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Kota List */}
        <div className="md:col-span-5 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-sm">Daftar Kota Layanan</h3>
            <span className="text-xs text-slate-400">{kota.length} Kota</span>
          </div>

          <form onSubmit={handleAddKota} className="flex gap-2">
            <input
              type="text"
              required
              placeholder="Tambah kota baru..."
              value={newKotaName}
              onChange={(e) => setNewKotaName(e.target.value)}
              className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-sky-500 outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs rounded-xl shadow transition"
            >
              Tambah
            </button>
          </form>

          <div className="space-y-2 max-h-96 overflow-y-auto custom-scrollbar">
            {kota.map((k) => {
              const isSelected = k.id_kota === activeKota?.id_kota;
              const countKec = kecamatan.filter((x) => x.id_kota === k.id_kota).length;
              return (
                <div
                  key={k.id_kota}
                  onClick={() => setSelectedKotaId(k.id_kota)}
                  className={`p-3 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    isSelected
                      ? 'bg-sky-50 border-sky-300 text-sky-900 font-bold'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <i className="fas fa-city text-xs text-sky-500"></i>
                    <span className="text-sm">{k.nama_kota}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 font-semibold text-slate-500">
                      {countKec} kec
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteKota(k);
                    }}
                    title="Hapus kota"
                    className="text-slate-400 hover:text-rose-600 p-1 text-xs"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Kecamatan List */}
        <div className="md:col-span-7 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex justify-between items-center pb-3 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">
                Kecamatan di Kota {activeKota?.nama_kota}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">Titik operasional penjemputan shuttle</p>
            </div>
            <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
              {activeKecamatanList.length} Kecamatan
            </span>
          </div>

          <form onSubmit={handleAddKecamatan} className="flex gap-2">
            <input
              type="text"
              required
              placeholder={`Tambah kecamatan di ${activeKota?.nama_kota}...`}
              value={newKecName}
              onChange={(e) => setNewKecName(e.target.value)}
              className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-sky-500 outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow transition"
            >
              Tambah
            </button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-96 overflow-y-auto custom-scrollbar">
            {activeKecamatanList.map((kc) => (
              <div
                key={kc.id_kecamatan}
                className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
              >
                <span className="font-semibold text-slate-800">{kc.nama_kecamatan}</span>
                <button
                  onClick={() => handleDeleteKecamatan(kc)}
                  className="text-slate-400 hover:text-rose-600 p-1"
                  title="Hapus"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            ))}
            {activeKecamatanList.length === 0 && (
              <div className="col-span-2 py-6 text-center text-slate-400 text-xs">
                Belum ada kecamatan yang ditambahkan di kota ini.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

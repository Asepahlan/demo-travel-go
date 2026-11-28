import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { useDemo } from '../../context/DemoContext';
import { showToast } from '../../utils/helpers';

export default function AdminLayoutPage() {
  const { layouts, kursi, addLayout, deleteLayout, toggleKursiStatus, addKursi, deleteKursi } =
    useDemo();

  const [activeLayoutId, setActiveLayoutId] = useState(layouts[0]?.id_layout || 1);
  const [isModalLayoutOpen, setIsModalLayoutOpen] = useState(false);
  const [namaLayout, setNamaLayout] = useState('');
  const [baris, setBaris] = useState(4);
  const [kolom, setKolom] = useState(2);
  const [keterangan, setKeterangan] = useState('');

  // Single seat addition
  const [newSeatNumber, setNewSeatNumber] = useState('');

  const activeLayout = layouts.find((l) => l.id_layout === Number(activeLayoutId)) || layouts[0];
  const layoutSeats = kursi.filter((s) => s.id_layout === Number(activeLayout?.id_layout));

  const handleAddLayout = (e) => {
    e.preventDefault();
    if (!namaLayout) return;
    addLayout({
      nama_layout: namaLayout,
      jumlah_baris: Number(baris),
      jumlah_kolom: Number(kolom),
      keterangan,
    });
    showToast('success', 'Layout kursi baru berhasil dibuat!');
    setIsModalLayoutOpen(false);
    setNamaLayout('');
  };

  const handleDeleteLayout = (l) => {
    if (layouts.length <= 1) {
      showToast('warning', 'Minimal harus ada 1 layout kursi!');
      return;
    }
    Swal.fire({
      title: `Hapus Layout ${l.nama_layout}?`,
      text: 'Semua kursi di layout ini akan ikut dihapus.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      confirmButtonText: 'Hapus',
    }).then((res) => {
      if (res.isConfirmed) {
        deleteLayout(l.id_layout);
        setActiveLayoutId(layouts.find((x) => x.id_layout !== l.id_layout)?.id_layout);
        showToast('success', 'Layout dihapus.');
      }
    });
  };

  const handleAddSingleSeat = (e) => {
    e.preventDefault();
    if (!newSeatNumber.trim()) return;
    addKursi(activeLayout.id_layout, newSeatNumber.trim().toUpperCase());
    setNewSeatNumber('');
    showToast('success', 'Kursi berhasil ditambahkan!');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Manajemen Layout & Denah Kursi</h2>
          <p className="text-xs text-slate-500 mt-1">
            Konfigurasi template denah kursi kendaraan armada travel
          </p>
        </div>
        <button
          onClick={() => setIsModalLayoutOpen(true)}
          className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md shadow-indigo-600/20 transition flex items-center gap-2"
        >
          <i className="fas fa-plus"></i> Tambah Template Layout
        </button>
      </div>

      {/* Tabs Layout Selector */}
      <div className="flex flex-wrap gap-2">
        {layouts.map((l) => (
          <button
            key={l.id_layout}
            onClick={() => setActiveLayoutId(l.id_layout)}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center gap-2 ${
              l.id_layout === activeLayout?.id_layout
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            <i className="fas fa-couch"></i>
            <span>{l.nama_layout}</span>
            <span className="text-[10px] opacity-75">
              ({kursi.filter((s) => s.id_layout === l.id_layout).length} kursi)
            </span>
          </button>
        ))}
      </div>

      {/* Active Layout Detail & Interactive Seat Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Seat Map Cabin */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
          <div className="flex justify-between items-center pb-4 mb-6 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-base">{activeLayout?.nama_layout}</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Klik kursi untuk mengubah status (Tersedia / Nonaktif Maintenance)
              </p>
            </div>
            <button
              onClick={() => handleDeleteLayout(activeLayout)}
              className="text-xs text-rose-600 hover:text-rose-800 font-semibold"
            >
              <i className="fas fa-trash mr-1"></i> Hapus Layout
            </button>
          </div>

          <div className="max-w-xs mx-auto bg-slate-50 rounded-3xl p-6 border-2 border-dashed border-slate-200">
            <div className="flex justify-between items-center pb-4 mb-6 border-b-2 border-slate-200 text-xs text-slate-400 font-bold uppercase">
              <span>Depan Kendaraan</span>
              <div className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center">
                <i className="fas fa-dharmachakra"></i>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 justify-items-center">
              {layoutSeats.map((seat) => {
                const isTersedia = seat.status === 'tersedia';
                return (
                  <div key={seat.id_kursi} className="relative group">
                    <button
                      type="button"
                      onClick={() => toggleKursiStatus(seat.id_kursi)}
                      title={`Klik untuk ${isTersedia ? 'nonaktifkan' : 'aktifkan'}`}
                      className={`w-14 h-16 rounded-2xl flex flex-col items-center justify-center font-bold text-xs transition border-2 shadow-sm ${
                        isTersedia
                          ? 'bg-white border-emerald-500 text-slate-800 hover:border-sky-500'
                          : 'bg-slate-200 border-slate-300 text-slate-400'
                      }`}
                    >
                      <i
                        className={`fas fa-chair text-xs mb-1 ${
                          isTersedia ? 'text-emerald-500' : 'text-slate-400'
                        }`}
                      ></i>
                      <span>{seat.nomor_kursi}</span>
                    </button>
                    <button
                      onClick={() => deleteKursi(seat.id_kursi)}
                      title="Hapus kursi ini"
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-500 text-white rounded-full text-[10px] hidden group-hover:flex items-center justify-center shadow"
                    >
                      &times;
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="text-center pt-6 mt-6 border-t-2 border-slate-200 text-slate-400 text-xs uppercase font-semibold">
              Bagasi Belakang
            </div>
          </div>
        </div>

        {/* Right: Quick Settings & Add Seats */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
            <h3 className="font-bold text-slate-900 text-base mb-4 flex items-center gap-2">
              <i className="fas fa-plus-circle text-indigo-600"></i> Tambah Kursi ke Layout Ini
            </h3>
            <form onSubmit={handleAddSingleSeat} className="flex gap-2">
              <input
                type="text"
                required
                placeholder="Nomor kursi (misal: 5A, B4)"
                value={newSeatNumber}
                onChange={(e) => setNewSeatNumber(e.target.value)}
                className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm uppercase focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition"
              >
                Tambah
              </button>
            </form>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200 text-sm space-y-3">
            <h4 className="font-bold text-slate-900">Petunjuk Konfigurasi</h4>
            <p className="text-xs text-slate-500 leading-relaxed">
              &bull; <strong>Status Hijau</strong>: Kursi aktif dan dapat dipilih oleh pelanggan saat memesan tiket.
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              &bull; <strong>Status Abu-abu</strong>: Kursi nonaktif (misalnya untuk ruang bagasi ekstra atau maintenance armada).
            </p>
            <p className="text-xs text-slate-500 leading-relaxed">
              &bull; Layout ini dapat dikaitkan ke jadwal keberangkatan manapun di menu <em>Jadwal Keberangkatan</em>.
            </p>
          </div>
        </div>
      </div>

      {/* Modal Buat Template Layout */}
      {isModalLayoutOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
            <div className="flex justify-between items-center pb-4 mb-5 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">Buat Template Layout Kursi</h3>
              <button
                onClick={() => setIsModalLayoutOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <form onSubmit={handleAddLayout} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Nama Template Layout <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Isuzu Elf 14 Seat..."
                  value={namaLayout}
                  onChange={(e) => setNamaLayout(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Jumlah Baris
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={10}
                    value={baris}
                    onChange={(e) => setBaris(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Kursi per Baris
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={4}
                    value={kolom}
                    onChange={(e) => setKolom(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Keterangan (Opsional)
                </label>
                <input
                  type="text"
                  placeholder="Keterangan tipe armada..."
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalLayoutOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-semibold text-slate-600"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs"
                >
                  Buat Layout Otomatis
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

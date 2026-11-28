import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { useDemo } from '../../context/DemoContext';
import { exportToCsv, formatDateId, formatRupiah, showToast } from '../../utils/helpers';

export default function AdminReservasiPage() {
  const {
    getEnrichedReservasi,
    updateReservasiStatus,
    updateReservasiAlamat,
    deleteReservasi,
  } = useDemo();

  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');

  const all = getEnrichedReservasi().filter((r) => {
    const matchStatus = statusFilter === 'all' || r.status === statusFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      r.kode_booking.toLowerCase().includes(q) ||
      r.nama_pemesan.toLowerCase().includes(q) ||
      r.no_hp.includes(q);
    return matchStatus && matchSearch;
  });

  const handleEditAlamat = (r) => {
    Swal.fire({
      title: `Edit Alamat Jemput (${r.kode_booking})`,
      input: 'textarea',
      inputValue: r.alamat_jemput,
      showCancelButton: true,
      confirmButtonText: 'Simpan',
      cancelButtonText: 'Batal',
      confirmButtonColor: '#0284c7',
    }).then((res) => {
      if (res.isConfirmed && res.value) {
        updateReservasiAlamat(r.id_reservasi, res.value);
        showToast('success', 'Alamat penjemputan diperbarui!');
      }
    });
  };

  const handleDelete = (r) => {
    Swal.fire({
      title: `Hapus Reservasi ${r.kode_booking}?`,
      text: 'Kursi yang dipesan akan dikembalikan ke status tersedia.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      confirmButtonText: 'Hapus',
      cancelButtonText: 'Batal',
    }).then((res) => {
      if (res.isConfirmed) {
        deleteReservasi(r.id_reservasi);
        showToast('success', 'Reservasi dihapus.');
      }
    });
  };

  const handleExport = () => {
    exportToCsv(
      'reservasi-travelgo-demo.csv',
      all.map((r) => ({
        KodeBooking: r.kode_booking,
        Nama: r.nama_pemesan,
        NoHP: r.no_hp,
        Rute: `${r.jadwal?.kota_asal || ''} - ${r.jadwal?.kota_tujuan || ''}`,
        Tanggal: r.jadwal?.tanggal_berangkat || '',
        Kursi: r.seat_numbers.join(', '),
        TotalHarga: r.total_harga,
        Status: r.status,
      }))
    );
    showToast('success', 'File CSV berhasil diunduh!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row gap-3 flex-1">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari kode booking, nama, atau No. HP..."
            className="px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none flex-1"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 outline-none"
          >
            <option value="all">Semua Status</option>
            <option value="pending">Pending</option>
            <option value="dibayar">Dibayar</option>
            <option value="selesai">Selesai</option>
            <option value="dibatalkan">Dibatalkan</option>
          </select>
        </div>

        <button
          type="button"
          onClick={handleExport}
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center gap-2 shrink-0"
        >
          <i className="fas fa-file-csv"></i> Export CSV
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Kode Booking</th>
                <th className="py-3.5 px-4">Penumpang</th>
                <th className="py-3.5 px-4">Rute & Jadwal</th>
                <th className="py-3.5 px-4">Kursi</th>
                <th className="py-3.5 px-4">Total</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {all.map((r) => (
                <tr key={r.id_reservasi} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-4 font-mono font-bold text-sky-600 text-xs">
                    {r.kode_booking}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-bold text-slate-900">{r.nama_pemesan}</div>
                    <div className="text-xs text-slate-500">{r.no_hp}</div>
                    <div className="text-[11px] text-slate-400 max-w-[200px] truncate">
                      {r.alamat_jemput}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="font-semibold text-slate-800">
                      {r.jadwal?.kota_asal} → {r.jadwal?.kota_tujuan}
                    </div>
                    <div className="text-xs text-slate-500">
                      {formatDateId(r.jadwal?.tanggal_berangkat)} &bull; {r.jadwal?.waktu_berangkat}
                    </div>
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex flex-wrap gap-1">
                      {r.seat_numbers.map((s) => (
                        <span
                          key={s}
                          className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded text-xs font-bold"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-bold text-slate-900">
                    {formatRupiah(r.total_harga)}
                  </td>
                  <td className="py-3.5 px-4">
                    <select
                      value={r.status}
                      onChange={(e) => {
                        updateReservasiStatus(r.id_reservasi, e.target.value);
                        showToast('success', `Status ${r.kode_booking} diubah ke ${e.target.value}`);
                      }}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-bold bg-white"
                    >
                      <option value="pending">Pending</option>
                      <option value="dibayar">Dibayar</option>
                      <option value="selesai">Selesai</option>
                      <option value="dibatalkan">Dibatalkan</option>
                    </select>
                  </td>
                  <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleEditAlamat(r)}
                      title="Edit Alamat Jemput"
                      className="p-2 rounded-lg bg-sky-50 text-sky-600 hover:bg-sky-100 text-xs"
                    >
                      <i className="fas fa-pen"></i>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(r)}
                      title="Hapus Reservasi"
                      className="p-2 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100 text-xs"
                    >
                      <i className="fas fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
              {all.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-400 text-sm">
                    Tidak ada data reservasi yang cocok.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

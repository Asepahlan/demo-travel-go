import React from 'react';
import Swal from 'sweetalert2';
import { useDemo } from '../../context/DemoContext';
import { formatRupiah, showToast } from '../../utils/helpers';

export default function AdminPembayaranPage() {
  const { konfirmasi, verifyPayment, rejectPayment } = useDemo();

  const handleVerify = (item) => {
    Swal.fire({
      title: `Verifikasi Pembayaran ${item.kode_booking}?`,
      text: `Nominal ${formatRupiah(item.jumlah_dibayar)} dari ${item.nama_pengirim} (${item.bank_tujuan}).`,
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#10b981',
      confirmButtonText: 'Ya, Verifikasi Lunas',
      cancelButtonText: 'Batal',
    }).then((res) => {
      if (res.isConfirmed) {
        verifyPayment(item.id);
        showToast('success', `Pembayaran ${item.kode_booking} berhasil diverifikasi!`);
      }
    });
  };

  const handleReject = (item) => {
    Swal.fire({
      title: `Tolak Pembayaran ${item.kode_booking}?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e11d48',
      confirmButtonText: 'Ya, Tolak',
      cancelButtonText: 'Batal',
    }).then((res) => {
      if (res.isConfirmed) {
        rejectPayment(item.id);
        showToast('info', `Pembayaran ${item.kode_booking} ditolak.`);
      }
    });
  };

  const handleViewProof = (item) => {
    Swal.fire({
      title: `Bukti Transfer ${item.kode_booking}`,
      html: item.bukti_preview
        ? `<img src="${item.bukti_preview}" alt="Bukti Transfer" class="max-h-80 mx-auto rounded-xl border" />`
        : `<div class="p-6 bg-slate-100 rounded-xl text-sm text-slate-600"><i class="fas fa-image text-3xl mb-2 block text-slate-400"></i>File Simulasi: <strong>${item.bukti_nama}</strong><br/>Bank: ${item.bank_tujuan} &bull; ${formatRupiah(item.jumlah_dibayar)}</div>`,
      confirmButtonColor: '#0284c7',
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-900">Daftar Konfirmasi Pembayaran Masuk</h2>
          <span className="text-xs text-slate-500">{konfirmasi.length} total konfirmasi</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Kode Booking</th>
                <th className="py-3.5 px-4">Pengirim & Bank</th>
                <th className="py-3.5 px-4">Nominal</th>
                <th className="py-3.5 px-4">Bukti</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {konfirmasi.map((item) => {
                const badge =
                  item.status === 'diverifikasi'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : item.status === 'ditolak'
                    ? 'bg-rose-50 text-rose-700 border-rose-200'
                    : 'bg-amber-50 text-amber-700 border-amber-200';
                return (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-mono font-bold text-sky-600 text-xs">
                      {item.kode_booking}
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-slate-900">{item.nama_pengirim}</div>
                      <div className="text-xs text-slate-500">
                        Bank {item.bank_tujuan} &bull; {item.tanggal_transfer?.replace('T', ' ')}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-900">
                      {formatRupiah(item.jumlah_dibayar)}
                    </td>
                    <td className="py-3.5 px-4">
                      <button
                        type="button"
                        onClick={() => handleViewProof(item)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
                      >
                        <i className="fas fa-eye mr-1"></i> Lihat Bukti
                      </button>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${badge}`}>
                        {item.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right space-x-2 whitespace-nowrap">
                      {item.status === 'menunggu' ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleVerify(item)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                          >
                            <i className="fas fa-check mr-1"></i> Verifikasi
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReject(item)}
                            className="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold"
                          >
                            <i className="fas fa-times mr-1"></i> Tolak
                          </button>
                        </>
                      ) : (
                        <span className="text-xs text-slate-400 italic">Selesai diproses</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useDemo } from '../context/DemoContext';
import { copyText, formatDateId, formatRupiah } from '../utils/helpers';

export default function BookingSuccessPage() {
  const { code } = useParams();
  const { getEnrichedReservasi, konfirmasi, settings, submitPaymentProof } = useDemo();

  const booking = getEnrichedReservasi().find(
    (r) => r.kode_booking.toUpperCase() === (code || '').toUpperCase()
  );

  const [bankTujuan, setBankTujuan] = useState('BCA');
  const [namaPengirim, setNamaPengirim] = useState('');
  const [tanggalTransfer, setTanggalTransfer] = useState(() => new Date().toISOString().slice(0, 16));
  const [catatan, setCatatan] = useState('');
  const [fileName, setFileName] = useState('');
  const [filePreview, setFilePreview] = useState(null);

  if (!booking) {
    return (
      <div className="bg-slate-100/70 min-h-screen py-16 px-4 text-center">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Kode Booking Tidak Ditemukan</h2>
          <p className="text-sm text-slate-500 mb-6">
            Pemesanan dengan kode <strong>{code}</strong> tidak ditemukan dalam simulasi.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 text-white font-bold text-xs rounded-xl"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  const buktiTerkirim = konfirmasi.find((k) => k.kode_booking === booking.kode_booking);
  const isPaid =
    ['dibayar', 'selesai'].includes(booking.status) ||
    booking.status_pembayaran === 'diverifikasi';
  const hasUploaded = Boolean(buktiTerkirim);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setFilePreview(reader.result);
    reader.readAsDataURL(file);
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    submitPaymentProof({
      kode_booking: booking.kode_booking,
      bank_tujuan: bankTujuan,
      nama_pengirim: namaPengirim,
      jumlah_dibayar: booking.total_harga,
      tanggal_transfer: tanggalTransfer,
      bukti_nama: fileName || 'bukti_transfer_demo.png',
      bukti_preview: filePreview,
      catatan,
    });

    Swal.fire({
      icon: 'success',
      title: 'Berhasil Terkirim!',
      text: 'Bukti pembayaran Anda berhasil dikirim (Simulasi). Anda dapat memverifikasinya di Portal Admin!',
      confirmButtonColor: '#0284c7',
    });
  };

  const waText = encodeURIComponent(
    `Halo Admin ${settings.app_name}, saya telah memesan tiket:\nKode Booking: ${booking.kode_booking}\nNama: ${booking.nama_pemesan}\nRute: ${booking.jadwal?.kota_asal} ke ${booking.jadwal?.kota_tujuan}\nTotal: ${formatRupiah(booking.total_harga)}`
  );

  return (
    <div className="bg-slate-100/70 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div
            className={`w-20 h-20 rounded-full ${
              isPaid ? 'bg-emerald-100 text-emerald-600' : 'bg-sky-100 text-sky-600'
            } flex items-center justify-center mx-auto mb-4 text-3xl shadow-md`}
          >
            <i className={`fas ${isPaid ? 'fa-circle-check' : 'fa-envelope-circle-check'}`}></i>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            {isPaid ? 'Pembayaran Berhasil Diverifikasi!' : 'Pemesanan Berhasil Dibuat!'}
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto mt-2">
            {isPaid
              ? 'E-Tiket Anda telah aktif dan dapat dicetak atau ditunjukkan ke pengemudi saat penjemputan.'
              : 'Kode booking Anda telah diterbitkan. Silakan selesaikan pembayaran untuk mengamankan kursi Anda.'}
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-md border border-slate-200 overflow-hidden mb-8">
          <div
            className={`px-6 sm:px-8 py-5 ${
              isPaid ? 'bg-emerald-600' : 'bg-gradient-to-r from-sky-600 to-sky-700'
            } text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
          >
            <div>
              <span className="text-xs uppercase tracking-wider text-sky-100 font-semibold block mb-1">
                Kode Booking Resmi
              </span>
              <div className="flex items-center gap-3">
                <span className="text-2xl sm:text-3xl font-black font-mono tracking-wider">
                  {booking.kode_booking}
                </span>
                <button
                  type="button"
                  onClick={() => copyText(booking.kode_booking, 'Kode booking berhasil disalin!')}
                  className="text-xs px-2.5 py-1 bg-white/20 hover:bg-white/30 rounded-lg transition-colors flex items-center gap-1"
                >
                  <i className="fas fa-copy"></i> Salin
                </button>
              </div>
            </div>

            <div>
              {isPaid ? (
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-white text-emerald-700 shadow-sm">
                  <i className="fas fa-check-circle"></i> LUNAS (Siap Berangkat)
                </span>
              ) : hasUploaded ? (
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-amber-400 text-amber-950 shadow-sm">
                  <i className="fas fa-hourglass-half"></i> Menunggu Verifikasi Admin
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
              <div className="bg-slate-50 p-5 rounded-2xl">
                <div className="text-xs font-bold text-sky-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <i className="fas fa-route"></i> Detail Rute Perjalanan
                </div>
                <div className="text-base font-bold text-slate-900">
                  {booking.jadwal?.kota_asal} → {booking.jadwal?.kota_tujuan}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {booking.jadwal?.kec_asal} ke {booking.jadwal?.kec_tujuan}
                </div>
                <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600">
                  <strong>Titik Jemput:</strong> {booking.alamat_jemput}
                </div>
              </div>

              <div className="bg-slate-50 p-5 rounded-2xl">
                <div className="text-xs font-bold text-teal-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <i className="fas fa-calendar-day"></i> Jadwal & Kursi
                </div>
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="text-slate-500">Tanggal:</span>
                  <strong className="text-slate-900">{formatDateId(booking.jadwal?.tanggal_berangkat)}</strong>
                </div>
                <div className="flex justify-between items-center text-sm mb-2">
                  <span className="text-slate-500">Jam Keberangkatan:</span>
                  <strong className="text-slate-900">{booking.jadwal?.waktu_berangkat} WIB</strong>
                </div>
                <div className="flex justify-between items-center text-sm pt-2 border-t border-slate-200">
                  <span className="text-slate-500">Nomor Kursi:</span>
                  <div className="flex flex-wrap gap-1">
                    {booking.seat_numbers.map((s) => (
                      <span key={s} className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded font-bold text-xs">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center pb-6 border-b border-slate-100">
              <div className="space-y-1 text-sm text-slate-600">
                <div>
                  <strong>Nama Pemesan:</strong> {booking.nama_pemesan}
                </div>
                <div>
                  <strong>No. WhatsApp / HP:</strong> {booking.no_hp}
                </div>
                <div>
                  <strong>Email:</strong> {booking.email || '-'}
                </div>
              </div>

              <div className="bg-sky-50 p-5 rounded-2xl border border-sky-100 flex justify-between items-center">
                <div>
                  <span className="text-xs text-slate-500 block font-semibold">Total Tagihan</span>
                  <span className="text-2xl font-black text-sky-600">{formatRupiah(booking.total_harga)}</span>
                </div>
                <span className="text-xs text-emerald-700 bg-emerald-100 font-bold px-3 py-1 rounded-full">
                  {booking.seat_numbers.length} Penumpang
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                <Link
                  to={`/cetak-tiket/${booking.kode_booking}`}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm rounded-xl shadow-md shadow-indigo-600/20 transition-all"
                >
                  <i className="fas fa-print"></i> Cetak / Simpan E-Tiket
                </Link>

                <a
                  href={`https://wa.me/${settings.company_whatsapp}?text=${waText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl shadow-md shadow-emerald-600/20 transition-all"
                >
                  <i className="fab fa-whatsapp text-lg"></i> Konfirmasi via WhatsApp
                </a>
              </div>

              <Link
                to={`/cek-pesanan?kode=${booking.kode_booking}`}
                className="text-xs text-slate-500 hover:text-sky-600 font-semibold flex items-center gap-1"
              >
                <i className="fas fa-magnifying-glass"></i> Buka di Halaman Cek Pesanan
              </Link>
            </div>

            {!isPaid && (
              <div className="mt-8 bg-slate-50 rounded-3xl p-6 sm:p-8 border border-slate-200 space-y-6">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <i className="fas fa-building-columns text-sky-600"></i> Rekening Pembayaran Resmi{' '}
                    {settings.app_name}
                  </h3>
                  <p className="text-slate-600 text-xs mt-1">
                    Silakan lakukan transfer sebesar <strong>{formatRupiah(booking.total_harga)}</strong> ke salah satu rekening berikut:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-2xl border border-slate-200 flex justify-between items-center shadow-sm">
                    <div>
                      <div className="font-bold text-sm text-slate-900">BCA (Bank Central Asia)</div>
                      <div className="text-xs text-slate-500">a.n. {settings.bank_bca_holder}</div>
                      <div className="font-mono font-bold text-base text-sky-600 mt-1">{settings.bank_bca_no}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(settings.bank_bca_no.replace(/[^0-9]/g, ''), 'No Rekening BCA disalin!')}
                      className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                    >
                      <i className="fas fa-copy mr-1"></i> Salin
                    </button>
                  </div>

                  <div className="bg-white p-4 rounded-2xl border border-slate-200 flex justify-between items-center shadow-sm">
                    <div>
                      <div className="font-bold text-sm text-slate-900">Bank Mandiri</div>
                      <div className="text-xs text-slate-500">a.n. {settings.bank_mandiri_holder}</div>
                      <div className="font-mono font-bold text-base text-sky-600 mt-1">{settings.bank_mandiri_no}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(settings.bank_mandiri_no.replace(/[^0-9]/g, ''), 'No Rekening Mandiri disalin!')}
                      className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors"
                    >
                      <i className="fas fa-copy mr-1"></i> Salin
                    </button>
                  </div>
                </div>

                {hasUploaded ? (
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs sm:text-sm text-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <i className="fas fa-circle-check text-emerald-600 text-xl"></i>
                      <div>
                        <strong>Bukti Transfer Sudah Dikirim</strong> ({buktiTerkirim.bank_tujuan} - a.n.{' '}
                        {buktiTerkirim.nama_pengirim}). Menunggu verifikasi admin.
                      </div>
                    </div>
                    <Link
                      to="/admin/pembayaran"
                      className="px-3.5 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl shrink-0 text-center"
                    >
                      Verifikasi di Portal Admin →
                    </Link>
                  </div>
                ) : (
                  <div className="pt-4 border-t border-slate-200">
                    <h4 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-2">
                      <i className="fas fa-cloud-arrow-up text-sky-600"></i> Form Upload Bukti Transfer
                    </h4>
                    <p className="text-xs text-slate-500 mb-4">
                      Sudah transfer? Unggah foto/screenshot bukti transfer Anda di bawah ini untuk proses verifikasi admin.
                    </p>

                    <form onSubmit={handleUploadSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Bank Tujuan <span className="text-rose-500">*</span>
                          </label>
                          <select
                            value={bankTujuan}
                            onChange={(e) => setBankTujuan(e.target.value)}
                            className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                          >
                            <option value="BCA">BCA</option>
                            <option value="Mandiri">Mandiri</option>
                            <option value="BRI">BRI</option>
                            <option value="BNI">BNI</option>
                            <option value="BSI">BSI / Lainnya</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Nama Pemilik Rekening Pengirim <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="text"
                            required
                            value={namaPengirim}
                            onChange={(e) => setNamaPengirim(e.target.value)}
                            placeholder="Nama sesuai rekening bank..."
                            className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Waktu Transfer <span className="text-rose-500">*</span>
                          </label>
                          <input
                            type="datetime-local"
                            required
                            value={tanggalTransfer}
                            onChange={(e) => setTanggalTransfer(e.target.value)}
                            className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Pilih File Bukti Transfer (JPG, PNG)
                          </label>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/jpg"
                            onChange={handleFileChange}
                            className="w-full p-2 bg-white border border-slate-300 rounded-xl text-xs file:mr-3 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-sky-50 file:text-sky-700 hover:file:bg-sky-100"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Catatan Tambahan (Opsional)
                        </label>
                        <input
                          type="text"
                          value={catatan}
                          onChange={(e) => setCatatan(e.target.value)}
                          placeholder="Contoh: Transfer dari rekening pribadi..."
                          className="w-full p-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 outline-none"
                        />
                      </div>

                      <button
                        type="submit"
                        className="px-7 py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm rounded-xl shadow-md shadow-sky-600/20 transition-all flex items-center justify-center gap-2"
                      >
                        <i className="fas fa-cloud-arrow-up"></i> Kirim Bukti Transfer
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

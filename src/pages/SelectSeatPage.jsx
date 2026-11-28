import React, { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useDemo } from '../context/DemoContext';
import { formatDateId, formatRupiah } from '../utils/helpers';

export default function SelectSeatPage() {
  const { jadwalId } = useParams();
  const navigate = useNavigate();
  const { getEnrichedJadwal, kursi, layouts, getBookedSeatIds, createBooking } = useDemo();

  const jadwal = getEnrichedJadwal().find((j) => j.id_jadwal === Number(jadwalId));
  const [selectedSeatIds, setSelectedSeatIds] = useState([]);
  const [namaPemesan, setNamaPemesan] = useState('');
  const [noHp, setNoHp] = useState('');
  const [email, setEmail] = useState('');
  const [alamatJemput, setAlamatJemput] = useState('');
  const [catatan, setCatatan] = useState('');

  if (!jadwal) {
    return (
      <div className="bg-slate-100/70 min-h-screen py-16 px-4 text-center">
        <div className="max-w-md mx-auto bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4 text-2xl">
            <i className="fas fa-calendar-xmark"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Jadwal Tidak Ditemukan</h2>
          <p className="text-sm text-slate-500 mb-6">
            Jadwal perjalanan yang Anda pilih tidak tersedia atau telah dihapus.
          </p>
          <Link
            to="/jadwal"
            className="inline-flex items-center gap-2 px-6 py-3 bg-sky-600 text-white font-bold text-xs rounded-xl"
          >
            <i className="fas fa-arrow-left"></i> Lihat Semua Jadwal
          </Link>
        </div>
      </div>
    );
  }

  const layout = layouts.find((l) => l.id_layout === Number(jadwal.id_layout_kursi)) || layouts[0];
  const layoutSeats = kursi.filter((s) => s.id_layout === Number(layout?.id_layout || 1));
  const bookedSeatIds = getBookedSeatIds(jadwal.id_jadwal);

  const toggleSeat = (seatId) => {
    setSelectedSeatIds((prev) =>
      prev.includes(seatId) ? prev.filter((id) => id !== seatId) : [...prev, seatId]
    );
  };

  const selectedSeatNumbers = layoutSeats
    .filter((s) => selectedSeatIds.includes(s.id_kursi))
    .map((s) => s.nomor_kursi);

  const totalHarga = selectedSeatIds.length * Number(jadwal.harga);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (selectedSeatIds.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Pilih Kursi',
        text: 'Silakan pilih minimal 1 kursi terlebih dahulu.',
        confirmButtonColor: '#0284c7',
      });
      return;
    }

    const kodeBooking = createBooking({
      jadwalId: jadwal.id_jadwal,
      seatIds: selectedSeatIds,
      namaPemesan,
      noHp,
      email,
      alamatJemput,
      catatan,
      hargaPerKursi: jadwal.harga,
    });

    Swal.fire({
      icon: 'success',
      title: 'Pemesanan Berhasil!',
      text: `Kode Booking Anda: ${kodeBooking}`,
      confirmButtonColor: '#0284c7',
      timer: 1800,
      showConfirmButton: false,
    }).then(() => {
      navigate(`/booking-success/${kodeBooking}`);
    });
  };

  const gridColsClass =
    (layout?.jumlah_kolom || 3) >= 4
      ? 'grid-cols-4'
      : (layout?.jumlah_kolom || 3) === 3
      ? 'grid-cols-3'
      : 'grid-cols-2 max-w-xs mx-auto';

  return (
    <div className="bg-slate-100/70 min-h-screen py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb & Steps */}
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-3">
            <Link to="/" className="hover:text-sky-600">
              Beranda
            </Link>
            <i className="fas fa-chevron-right text-[10px] text-slate-400"></i>
            <Link to="/jadwal" className="hover:text-sky-600">
              Jadwal
            </Link>
            <i className="fas fa-chevron-right text-[10px] text-slate-400"></i>
            <span className="text-sky-600 font-bold">Pilih Kursi & Penumpang</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Pilih Kursi Perjalanan
              </h1>
              <p className="text-slate-600 text-sm mt-0.5">
                Tentukan kursi favorit Anda dan lengkapi data pemesan untuk konfirmasi tiket.
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                <i className="fas fa-check text-[10px]"></i>
              </span>
              <span className="text-slate-400">Cari</span>
              <span className="w-4 h-0.5 bg-sky-500"></span>
              <span className="w-7 h-7 rounded-full bg-sky-600 text-white flex items-center justify-center">
                2
              </span>
              <span className="text-sky-600 font-bold">Kursi</span>
              <span className="w-4 h-0.5 bg-slate-300"></span>
              <span className="w-7 h-7 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center">
                3
              </span>
              <span className="text-slate-400">Bayar</span>
            </div>
          </div>
        </div>

        {/* Travel Summary Ribbon */}
        <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200 mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center text-lg flex-shrink-0">
              <i className="fas fa-route"></i>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Rute Perjalanan</div>
              <div className="text-sm font-bold text-slate-900">
                {jadwal.kota_asal} → {jadwal.kota_tujuan}
              </div>
              <div className="text-[11px] text-slate-500">
                {jadwal.kec_asal} ke {jadwal.kec_tujuan}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center text-lg flex-shrink-0">
              <i className="fas fa-calendar-day"></i>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Tanggal Keberangkatan
              </div>
              <div className="text-sm font-bold text-slate-900">{formatDateId(jadwal.tanggal_berangkat)}</div>
              <div className="text-[11px] text-slate-500">Pukul {jadwal.waktu_berangkat} WIB</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-lg flex-shrink-0">
              <i className="fas fa-tag"></i>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Tarif per Kursi</div>
              <div className="text-sm font-black text-sky-600">{formatRupiah(jadwal.harga)}</div>
              <div className="text-[11px] text-emerald-600 font-semibold">Termasuk Asuransi & PPN</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-lg flex-shrink-0">
              <i className="fas fa-van-shuttle"></i>
            </div>
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Tipe Armada</div>
              <div className="text-sm font-bold text-slate-900">{jadwal.nama_layout}</div>
              <div className="text-[11px] text-slate-500">AC, Reclining, Bagasi</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Seat Map Layout */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-6 border-b border-slate-100 gap-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <i className="fas fa-couch text-sky-600"></i> Denah Tempat Duduk
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">Klik kursi yang berwarna hijau untuk memilih</p>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold">
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-md bg-white border-2 border-emerald-500"></span>
                  <span className="text-slate-600">Tersedia</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-md bg-sky-600 border border-sky-600"></span>
                  <span className="text-slate-600">Dipilih</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-md bg-slate-300 border border-slate-300"></span>
                  <span className="text-slate-400">Terisi</span>
                </div>
              </div>
            </div>

            {/* Cabin Representation */}
            <div className="max-w-md mx-auto bg-slate-50 rounded-3xl p-6 border-2 border-dashed border-slate-200">
              <div className="flex items-center justify-between pb-6 mb-6 border-b-2 border-slate-200 px-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <i className="fas fa-arrow-up"></i> Arah Depan Mobil
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 text-white flex flex-col items-center justify-center shadow-sm">
                    <i className="fas fa-dharmachakra text-sm"></i>
                    <span className="text-[9px] font-bold uppercase mt-0.5">Sopir</span>
                  </div>
                </div>
              </div>

              <div className={`grid ${gridColsClass} gap-3 sm:gap-4 justify-items-center`}>
                {layoutSeats.map((seat) => {
                  const isBooked =
                    bookedSeatIds.includes(seat.id_kursi) || seat.status !== 'tersedia';
                  const isSelected = selectedSeatIds.includes(seat.id_kursi);

                  return (
                    <button
                      key={seat.id_kursi}
                      type="button"
                      disabled={isBooked}
                      onClick={() => toggleSeat(seat.id_kursi)}
                      className={`w-14 h-16 rounded-2xl flex flex-col items-center justify-center font-bold text-sm transition-all duration-200 ${
                        isBooked
                          ? 'bg-slate-200 text-slate-400 border border-slate-300 cursor-not-allowed'
                          : isSelected
                          ? 'bg-sky-600 text-white border-2 border-sky-700 shadow-lg shadow-sky-600/30 scale-105'
                          : 'bg-white text-slate-700 border-2 border-emerald-500 hover:border-sky-600 hover:bg-sky-50 shadow-sm cursor-pointer hover:scale-105'
                      }`}
                    >
                      <i
                        className={`fas fa-chair text-xs mb-1 ${
                          isBooked ? 'text-slate-400' : isSelected ? 'text-white' : 'text-emerald-600'
                        }`}
                      ></i>
                      <span className="text-xs sm:text-sm font-extrabold">{seat.nomor_kursi}</span>
                    </button>
                  );
                })}
              </div>

              <div className="text-center pt-6 mt-6 border-t-2 border-slate-200 text-slate-400 text-xs font-semibold uppercase tracking-wider">
                Bagian Belakang (Bagasi)
              </div>
            </div>
          </div>

          {/* Right: Passenger Form & Price Summary */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
              <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <i className="fas fa-receipt text-sky-600"></i> Ringkasan Kursi & Tarif
              </h3>

              <div className="space-y-3 pb-5 border-b border-slate-100 text-sm">
                <div className="flex justify-between items-center">
                  <span className="text-slate-500">Kursi Dipilih:</span>
                  <div className="flex flex-wrap gap-1 font-bold text-sky-600">
                    {selectedSeatNumbers.length > 0 ? (
                      selectedSeatNumbers.map((num) => (
                        <span key={num} className="px-2 py-0.5 bg-sky-100 text-sky-800 rounded text-xs">
                          {num}
                        </span>
                      ))
                    ) : (
                      <span className="text-slate-400 font-normal text-xs italic">
                        Belum ada kursi dipilih
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Jumlah Kursi:</span>
                  <span className="font-bold text-slate-800">{selectedSeatIds.length} Penumpang</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Harga per Kursi:</span>
                  <span className="font-medium text-slate-800">{formatRupiah(jadwal.harga)}</span>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 block font-semibold">Total Pembayaran</span>
                  <span className="text-2xl font-black text-sky-600">{formatRupiah(totalHarga)}</span>
                </div>
                <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  Tanpa Biaya Admin
                </span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
              <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <i className="fas fa-user-pen text-sky-600"></i> Data Diri & Penjemputan
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Lengkap Pemesan <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    minLength={3}
                    value={namaPemesan}
                    onChange={(e) => setNamaPemesan(e.target.value)}
                    placeholder="Nama sesuai KTP / Identitas"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none transition-all"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      No. WhatsApp / HP <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      minLength={10}
                      maxLength={14}
                      value={noHp}
                      onChange={(e) => setNoHp(e.target.value)}
                      placeholder="0812xxxxxxxx"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Aktif <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@anda.com"
                      className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Alamat Penjemputan Lengkap (Door-to-Door) <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    minLength={10}
                    value={alamatJemput}
                    onChange={(e) => setAlamatJemput(e.target.value)}
                    placeholder="Nama jalan, nomor rumah, RT/RW, patokan lokasi penjemputan..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-sky-500 focus:bg-white outline-none transition-all"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">
                    Driver kami akan menjemput langsung ke alamat ini.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Catatan Tambahan (Opsional)
                  </label>
                  <input
                    type="text"
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                    placeholder="Contoh: Titik jemput depan minimarket..."
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs focus:ring-2 focus:ring-sky-500 outline-none"
                  />
                </div>

                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={selectedSeatIds.length === 0}
                    className="w-full py-4 px-6 rounded-2xl font-bold text-sm text-white bg-sky-600 hover:bg-sky-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-sky-600/25 transition-all flex items-center justify-center gap-2"
                  >
                    {selectedSeatIds.length === 0 ? (
                      <>
                        <i className="fas fa-lock text-xs mr-1"></i> Pilih Kursi Terlebih Dahulu
                      </>
                    ) : (
                      <>
                        <i className="fas fa-check-circle"></i> Konfirmasi & Pesan Tiket ({formatRupiah(totalHarga)})
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

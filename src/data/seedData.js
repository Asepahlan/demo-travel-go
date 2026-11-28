// Helper to format date as YYYY-MM-DD offset from today
export function getRelativeDate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export const INITIAL_SETTINGS = {
  app_name: 'TravelGo',
  app_tagline: 'Executive Door-to-Door Travel & Shuttle Antarkota',
  company_phone: '0812-0000-1234',
  company_whatsapp: '6281200001234',
  company_email: 'cs@travelgo-demo.id',
  company_address: 'Jl. Gatot Subroto No. 45, Jakarta Selatan 12950',
  bank_bca_no: '8830-1928-11',
  bank_bca_holder: 'PT TRAVELGO INDONESIA (DEMO)',
  bank_mandiri_no: '137-00-1928374-1',
  bank_mandiri_holder: 'PT TRAVELGO INDONESIA (DEMO)',
  bank_bri_no: '0123-01-001234-53-1',
  bank_bri_holder: 'PT TRAVELGO INDONESIA (DEMO)',
  bank_bni_no: '0987-6543-21',
  bank_bni_holder: 'PT TRAVELGO INDONESIA (DEMO)',
  default_ticket_price: '150000',
  payment_deadline_hours: '2',
  allow_customer_cancel: '1',
  announcement_text: 'Promo Spesial Demo: Diskon rute Jakarta - Bandung & Jakarta - Semarang setiap akhir pekan!',
  announcement_enabled: '1',
};

export const INITIAL_KOTA = [
  { id_kota: 1, nama_kota: 'Jakarta' },
  { id_kota: 2, nama_kota: 'Bandung' },
  { id_kota: 3, nama_kota: 'Yogyakarta' },
  { id_kota: 4, nama_kota: 'Surabaya' },
  { id_kota: 5, nama_kota: 'Semarang' },
];

export const INITIAL_KECAMATAN = [
  { id_kecamatan: 1, id_kota: 1, nama_kecamatan: 'Jakarta Pusat' },
  { id_kecamatan: 2, id_kota: 1, nama_kecamatan: 'Jakarta Selatan' },
  { id_kecamatan: 3, id_kota: 1, nama_kecamatan: 'Jakarta Barat' },
  { id_kecamatan: 4, id_kota: 1, nama_kecamatan: 'Jakarta Utara' },
  { id_kecamatan: 5, id_kota: 1, nama_kecamatan: 'Jakarta Timur' },
  { id_kecamatan: 6, id_kota: 2, nama_kecamatan: 'Bandung Kulon' },
  { id_kecamatan: 7, id_kota: 2, nama_kecamatan: 'Bandung Kidul' },
  { id_kecamatan: 8, id_kota: 2, nama_kecamatan: 'Bandung Wetan' },
  { id_kecamatan: 9, id_kota: 2, nama_kecamatan: 'Buahbatu' },
  { id_kecamatan: 10, id_kota: 2, nama_kecamatan: 'Cibeunying' },
  { id_kecamatan: 11, id_kota: 3, nama_kecamatan: 'Sleman' },
  { id_kecamatan: 12, id_kota: 3, nama_kecamatan: 'Gondokusuman' },
  { id_kecamatan: 13, id_kota: 3, nama_kecamatan: 'Umbulharjo' },
  { id_kecamatan: 14, id_kota: 4, nama_kecamatan: 'Gubeng' },
  { id_kecamatan: 15, id_kota: 4, nama_kecamatan: 'Wonokromo' },
  { id_kecamatan: 16, id_kota: 4, nama_kecamatan: 'Tegalsari' },
  { id_kecamatan: 17, id_kota: 5, nama_kecamatan: 'Semarang Tengah' },
  { id_kecamatan: 18, id_kota: 5, nama_kecamatan: 'Banyumanik' },
  { id_kecamatan: 19, id_kota: 5, nama_kecamatan: 'Tembalang' },
];

export const INITIAL_LAYOUTS = [
  {
    id_layout: 1,
    nama_layout: 'Hiace Executive 10 Seat',
    jumlah_baris: 4,
    jumlah_kolom: 3,
    keterangan: 'Toyota Hiace Premio konfigurasi captain seat 10 penumpang',
  },
  {
    id_layout: 2,
    nama_layout: 'Shuttle VIP 8 Seat',
    jumlah_baris: 4,
    jumlah_kolom: 2,
    keterangan: 'Shuttle VIP kabin lega 2-2 tanpa kursi tengah',
  },
  {
    id_layout: 3,
    nama_layout: 'Bus Medium 16 Seat',
    jumlah_baris: 4,
    jumlah_kolom: 4,
    keterangan: 'Minibus medium eksekutif untuk rute jarak menengah',
  },
];

export const INITIAL_KURSI = [
  // Layout 1 (10 seats)
  { id_kursi: 101, id_layout: 1, nomor_kursi: '1A', baris: 1, kolom: 1, status: 'tersedia' },
  { id_kursi: 102, id_layout: 1, nomor_kursi: '1B', baris: 1, kolom: 2, status: 'tersedia' },
  { id_kursi: 103, id_layout: 1, nomor_kursi: '2A', baris: 2, kolom: 1, status: 'tersedia' },
  { id_kursi: 104, id_layout: 1, nomor_kursi: '2B', baris: 2, kolom: 2, status: 'tersedia' },
  { id_kursi: 105, id_layout: 1, nomor_kursi: '2C', baris: 2, kolom: 3, status: 'tersedia' },
  { id_kursi: 106, id_layout: 1, nomor_kursi: '3A', baris: 3, kolom: 1, status: 'tersedia' },
  { id_kursi: 107, id_layout: 1, nomor_kursi: '3B', baris: 3, kolom: 2, status: 'tersedia' },
  { id_kursi: 108, id_layout: 1, nomor_kursi: '3C', baris: 3, kolom: 3, status: 'tersedia' },
  { id_kursi: 109, id_layout: 1, nomor_kursi: '4A', baris: 4, kolom: 1, status: 'tersedia' },
  { id_kursi: 110, id_layout: 1, nomor_kursi: '4B', baris: 4, kolom: 2, status: 'tersedia' },

  // Layout 2 (8 seats)
  { id_kursi: 201, id_layout: 2, nomor_kursi: 'A1', baris: 1, kolom: 1, status: 'tersedia' },
  { id_kursi: 202, id_layout: 2, nomor_kursi: 'A2', baris: 1, kolom: 2, status: 'tersedia' },
  { id_kursi: 203, id_layout: 2, nomor_kursi: 'B1', baris: 2, kolom: 1, status: 'tersedia' },
  { id_kursi: 204, id_layout: 2, nomor_kursi: 'B2', baris: 2, kolom: 2, status: 'tersedia' },
  { id_kursi: 205, id_layout: 2, nomor_kursi: 'C1', baris: 3, kolom: 1, status: 'tersedia' },
  { id_kursi: 206, id_layout: 2, nomor_kursi: 'C2', baris: 3, kolom: 2, status: 'tersedia' },
  { id_kursi: 207, id_layout: 2, nomor_kursi: 'D1', baris: 4, kolom: 1, status: 'tersedia' },
  { id_kursi: 208, id_layout: 2, nomor_kursi: 'D2', baris: 4, kolom: 2, status: 'tersedia' },

  // Layout 3 (16 seats)
  { id_kursi: 301, id_layout: 3, nomor_kursi: '1A', baris: 1, kolom: 1, status: 'tersedia' },
  { id_kursi: 302, id_layout: 3, nomor_kursi: '1B', baris: 1, kolom: 2, status: 'tersedia' },
  { id_kursi: 303, id_layout: 3, nomor_kursi: '1C', baris: 1, kolom: 3, status: 'tersedia' },
  { id_kursi: 304, id_layout: 3, nomor_kursi: '1D', baris: 1, kolom: 4, status: 'tersedia' },
  { id_kursi: 305, id_layout: 3, nomor_kursi: '2A', baris: 2, kolom: 1, status: 'tersedia' },
  { id_kursi: 306, id_layout: 3, nomor_kursi: '2B', baris: 2, kolom: 2, status: 'tersedia' },
  { id_kursi: 307, id_layout: 3, nomor_kursi: '2C', baris: 2, kolom: 3, status: 'tersedia' },
  { id_kursi: 308, id_layout: 3, nomor_kursi: '2D', baris: 2, kolom: 4, status: 'tersedia' },
  { id_kursi: 309, id_layout: 3, nomor_kursi: '3A', baris: 3, kolom: 1, status: 'tersedia' },
  { id_kursi: 310, id_layout: 3, nomor_kursi: '3B', baris: 3, kolom: 2, status: 'tersedia' },
  { id_kursi: 311, id_layout: 3, nomor_kursi: '3C', baris: 3, kolom: 3, status: 'tersedia' },
  { id_kursi: 312, id_layout: 3, nomor_kursi: '3D', baris: 3, kolom: 4, status: 'tersedia' },
  { id_kursi: 313, id_layout: 3, nomor_kursi: '4A', baris: 4, kolom: 1, status: 'tersedia' },
  { id_kursi: 314, id_layout: 3, nomor_kursi: '4B', baris: 4, kolom: 2, status: 'tersedia' },
  { id_kursi: 315, id_layout: 3, nomor_kursi: '4C', baris: 4, kolom: 3, status: 'tersedia' },
  { id_kursi: 316, id_layout: 3, nomor_kursi: '4D', baris: 4, kolom: 4, status: 'tersedia' },
];

export function createInitialJadwal() {
  return [
    {
      id_jadwal: 1,
      id_kota_asal: 1,
      id_kecamatan_asal: 2,
      id_kota_tujuan: 2,
      id_kecamatan_tujuan: 8,
      id_layout_kursi: 1,
      tanggal_berangkat: getRelativeDate(0),
      waktu_berangkat: '08:00',
      harga: 135000,
      estimasi_jam: 3,
      keterangan: 'Tol Cipularang Express',
    },
    {
      id_jadwal: 2,
      id_kota_asal: 1,
      id_kecamatan_asal: 1,
      id_kota_tujuan: 2,
      id_kecamatan_tujuan: 9,
      id_layout_kursi: 2,
      tanggal_berangkat: getRelativeDate(0),
      waktu_berangkat: '14:00',
      harga: 150000,
      estimasi_jam: 3,
      keterangan: 'VIP Door-to-Door',
    },
    {
      id_jadwal: 3,
      id_kota_asal: 2,
      id_kecamatan_asal: 7,
      id_kota_tujuan: 1,
      id_kecamatan_tujuan: 3,
      id_layout_kursi: 1,
      tanggal_berangkat: getRelativeDate(0),
      waktu_berangkat: '16:30',
      harga: 135000,
      estimasi_jam: 3,
      keterangan: 'Berangkat sore tepat waktu',
    },
    {
      id_jadwal: 4,
      id_kota_asal: 1,
      id_kecamatan_asal: 5,
      id_kota_tujuan: 5,
      id_kecamatan_tujuan: 17,
      id_layout_kursi: 3,
      tanggal_berangkat: getRelativeDate(1),
      waktu_berangkat: '07:30',
      harga: 280000,
      estimasi_jam: 6,
      keterangan: 'Trans Jawa Full Tol',
    },
    {
      id_jadwal: 5,
      id_kota_asal: 2,
      id_kecamatan_asal: 8,
      id_kota_tujuan: 3,
      id_kecamatan_tujuan: 11,
      id_layout_kursi: 1,
      tanggal_berangkat: getRelativeDate(1),
      waktu_berangkat: '19:00',
      harga: 265000,
      estimasi_jam: 7,
      keterangan: 'Eksekutif Malam',
    },
    {
      id_jadwal: 6,
      id_kota_asal: 3,
      id_kecamatan_asal: 12,
      id_kota_tujuan: 4,
      id_kecamatan_tujuan: 14,
      id_layout_kursi: 2,
      tanggal_berangkat: getRelativeDate(2),
      waktu_berangkat: '09:00',
      harga: 220000,
      estimasi_jam: 5,
      keterangan: 'Via Tol Solo - Ngawi',
    },
  ];
}

export function createInitialReservasi() {
  const today = getRelativeDate(0);
  return [
    {
      id_reservasi: 1,
      kode_booking: 'TRV2026001',
      id_jadwal: 1,
      nama_pemesan: 'Raka Pratama (Demo)',
      no_hp: '081211112222',
      email: 'raka.demo@example.com',
      alamat_jemput: 'Jl. Kemang Raya No. 12, Jakarta Selatan',
      catatan: 'Jemput depan gerbang utama',
      status: 'dibayar',
      status_pembayaran: 'diverifikasi',
      seat_ids: [101, 102],
      total_harga: 270000,
      metode_pembayaran: 'Transfer Bank BCA',
      created_at: `${today}T07:15:00`,
    },
    {
      id_reservasi: 2,
      kode_booking: 'TRV2026002',
      id_jadwal: 2,
      nama_pemesan: 'Nadia Kusuma (Demo)',
      no_hp: '081322223333',
      email: 'nadia.demo@example.com',
      alamat_jemput: 'Jl. Thamrin No. 88, Jakarta Pusat',
      catatan: '',
      status: 'pending',
      status_pembayaran: 'menunggu',
      seat_ids: [201],
      total_harga: 150000,
      metode_pembayaran: 'Transfer Bank Mandiri',
      created_at: `${today}T09:30:00`,
    },
    {
      id_reservasi: 3,
      kode_booking: 'TRV2026003',
      id_jadwal: 4,
      nama_pemesan: 'Dimas Wijaya (Demo)',
      no_hp: '085733334444',
      email: 'dimas.demo@example.com',
      alamat_jemput: 'Jl. Raya Kalimalang No. 25, Jakarta Timur',
      catatan: 'Bawa 1 koper kabin',
      status: 'dibayar',
      status_pembayaran: 'diverifikasi',
      seat_ids: [301, 302],
      total_harga: 560000,
      metode_pembayaran: 'Transfer Bank BCA',
      created_at: `${today}T10:10:00`,
    },
    {
      id_reservasi: 4,
      kode_booking: 'TRV2026004',
      id_jadwal: 3,
      nama_pemesan: 'Siti Aminah (Demo)',
      no_hp: '087844445555',
      email: 'siti.demo@example.com',
      alamat_jemput: 'Jl. Terusan Buahbatu No. 19, Bandung',
      catatan: '',
      status: 'dibatalkan',
      status_pembayaran: 'ditolak',
      seat_ids: [103],
      total_harga: 135000,
      metode_pembayaran: 'Transfer Bank BRI',
      created_at: `${today}T08:00:00`,
    },
  ];
}

export function createInitialKonfirmasi() {
  const today = getRelativeDate(0);
  return [
    {
      id: 1,
      kode_booking: 'TRV2026001',
      bank_tujuan: 'BCA',
      nama_pengirim: 'Raka Pratama',
      jumlah_dibayar: 270000,
      tanggal_transfer: `${today}T07:25`,
      bukti_nama: 'bukti_transfer_trv2026001.png',
      bukti_preview: null,
      catatan: 'Transfer via m-BCA',
      status: 'diverifikasi',
      created_at: `${today}T07:26:00`,
    },
    {
      id: 2,
      kode_booking: 'TRV2026002',
      bank_tujuan: 'Mandiri',
      nama_pengirim: 'Nadia Kusuma',
      jumlah_dibayar: 150000,
      tanggal_transfer: `${today}T09:40`,
      bukti_nama: 'bukti_transfer_trv2026002.png',
      bukti_preview: null,
      catatan: 'Mohon segera diverifikasi',
      status: 'menunggu',
      created_at: `${today}T09:42:00`,
    },
  ];
}

export const INITIAL_ADMIN = {
  username: 'admin',
  nama: 'Administrator Demo',
  email: 'admin@travelgo-demo.id',
};

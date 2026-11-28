import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_SETTINGS,
  INITIAL_KOTA,
  INITIAL_KECAMATAN,
  INITIAL_LAYOUTS,
  INITIAL_KURSI,
  INITIAL_ADMIN,
  createInitialJadwal,
  createInitialReservasi,
  createInitialKonfirmasi,
} from '../data/seedData';

const STORAGE_KEY = 'travelgo_demo_state_v1';
const ADMIN_AUTH_KEY = 'travelgo_demo_admin_auth_v1';

const DemoContext = createContext(null);

function loadInitialState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch {
    // ignore corrupted storage
  }
  return {
    settings: INITIAL_SETTINGS,
    kota: INITIAL_KOTA,
    kecamatan: INITIAL_KECAMATAN,
    layouts: INITIAL_LAYOUTS,
    kursi: INITIAL_KURSI,
    jadwal: createInitialJadwal(),
    reservasi: createInitialReservasi(),
    konfirmasi: createInitialKonfirmasi(),
    adminProfile: INITIAL_ADMIN,
  };
}

export function DemoProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'true';
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    localStorage.setItem(ADMIN_AUTH_KEY, isAdminLoggedIn ? 'true' : 'false');
  }, [isAdminLoggedIn]);

  const resetDemoData = useCallback(() => {
    const fresh = {
      settings: INITIAL_SETTINGS,
      kota: INITIAL_KOTA,
      kecamatan: INITIAL_KECAMATAN,
      layouts: INITIAL_LAYOUTS,
      kursi: INITIAL_KURSI,
      jadwal: createInitialJadwal(),
      reservasi: createInitialReservasi(),
      konfirmasi: createInitialKonfirmasi(),
      adminProfile: INITIAL_ADMIN,
    };
    setState(fresh);
  }, []);

  // Selectors
  const getBookedSeatIds = useCallback(
    (jadwalId) => {
      const id = Number(jadwalId);
      const booked = new Set();
      state.reservasi.forEach((r) => {
        if (
          Number(r.id_jadwal) === id &&
          ['dibayar', 'pending', 'selesai'].includes(r.status)
        ) {
          (r.seat_ids || []).forEach((sid) => booked.add(Number(sid)));
        }
      });
      return Array.from(booked);
    },
    [state.reservasi]
  );

  const getEnrichedJadwal = useCallback(() => {
    return state.jadwal.map((j) => {
      const kotaAsal = state.kota.find((k) => k.id_kota === Number(j.id_kota_asal));
      const kotaTujuan = state.kota.find((k) => k.id_kota === Number(j.id_kota_tujuan));
      const kecAsal = state.kecamatan.find((k) => k.id_kecamatan === Number(j.id_kecamatan_asal));
      const kecTujuan = state.kecamatan.find((k) => k.id_kecamatan === Number(j.id_kecamatan_tujuan));
      const layout = state.layouts.find((l) => l.id_layout === Number(j.id_layout_kursi));
      const layoutSeats = state.kursi.filter(
        (s) => s.id_layout === Number(j.id_layout_kursi) && s.status === 'tersedia'
      );
      const bookedIds = getBookedSeatIds(j.id_jadwal);
      const availableCount = Math.max(
        0,
        layoutSeats.filter((s) => !bookedIds.includes(Number(s.id_kursi))).length
      );

      return {
        ...j,
        kota_asal: kotaAsal?.nama_kota || 'Kota Asal',
        kota_tujuan: kotaTujuan?.nama_kota || 'Kota Tujuan',
        kec_asal: kecAsal?.nama_kecamatan || '-',
        kec_tujuan: kecTujuan?.nama_kecamatan || '-',
        nama_layout: layout?.nama_layout || 'Shuttle Eksekutif',
        kursi_tersedia: availableCount,
        total_kursi: layoutSeats.length,
      };
    });
  }, [state.jadwal, state.kota, state.kecamatan, state.layouts, state.kursi, getBookedSeatIds]);

  const getEnrichedReservasi = useCallback(() => {
    const enrichedJadwal = getEnrichedJadwal();
    return state.reservasi.map((r) => {
      const j = enrichedJadwal.find((item) => item.id_jadwal === Number(r.id_jadwal));
      const seatNumbers = (r.seat_ids || [])
        .map((sid) => state.kursi.find((k) => k.id_kursi === Number(sid))?.nomor_kursi)
        .filter(Boolean);

      return {
        ...r,
        jadwal: j || null,
        seat_numbers: seatNumbers,
      };
    });
  }, [state.reservasi, state.kursi, getEnrichedJadwal]);

  // Public Booking Actions
  const createBooking = useCallback((payload) => {
    const {
      jadwalId,
      seatIds,
      namaPemesan,
      noHp,
      email,
      alamatJemput,
      catatan,
      hargaPerKursi,
    } = payload;

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const kodeBooking = `TRV${new Date().getFullYear().toString().slice(-2)}${randomSuffix}`;
    const newId = Date.now();
    const totalHarga = seatIds.length * Number(hargaPerKursi);

    const newReservasi = {
      id_reservasi: newId,
      kode_booking: kodeBooking,
      id_jadwal: Number(jadwalId),
      nama_pemesan: namaPemesan,
      no_hp: noHp,
      email,
      alamat_jemput: alamatJemput,
      catatan: catatan || '',
      status: 'pending',
      status_pembayaran: 'menunggu',
      seat_ids: seatIds.map(Number),
      total_harga: totalHarga,
      metode_pembayaran: 'Transfer Bank',
      created_at: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      reservasi: [newReservasi, ...prev.reservasi],
    }));

    return kodeBooking;
  }, []);

  const cancelBooking = useCallback((kodeBooking) => {
    setState((prev) => ({
      ...prev,
      reservasi: prev.reservasi.map((r) =>
        r.kode_booking === kodeBooking
          ? { ...r, status: 'dibatalkan', status_pembayaran: 'ditolak' }
          : r
      ),
    }));
  }, []);

  const submitPaymentProof = useCallback((payload) => {
    const newKonfirmasi = {
      id: Date.now(),
      kode_booking: payload.kode_booking,
      bank_tujuan: payload.bank_tujuan,
      nama_pengirim: payload.nama_pengirim,
      jumlah_dibayar: Number(payload.jumlah_dibayar),
      tanggal_transfer: payload.tanggal_transfer,
      bukti_nama: payload.bukti_nama || 'bukti_transfer_demo.png',
      bukti_preview: payload.bukti_preview || null,
      catatan: payload.catatan || '',
      status: 'menunggu',
      created_at: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      konfirmasi: [newKonfirmasi, ...prev.konfirmasi],
      reservasi: prev.reservasi.map((r) =>
        r.kode_booking === payload.kode_booking
          ? { ...r, metode_pembayaran: `Transfer Bank ${payload.bank_tujuan}` }
          : r
      ),
    }));
  }, []);

  // Admin Auth
  const loginAdmin = useCallback((username, password) => {
    if (
      (username === 'admin' && password === 'admin123') ||
      (username === state.adminProfile.username && password === 'admin123')
    ) {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  }, [state.adminProfile.username]);

  const logoutAdmin = useCallback(() => {
    setIsAdminLoggedIn(false);
  }, []);

  // Admin Operations
  const verifyPayment = useCallback((konfirmasiId) => {
    setState((prev) => {
      const target = prev.konfirmasi.find((k) => k.id === konfirmasiId);
      return {
        ...prev,
        konfirmasi: prev.konfirmasi.map((k) =>
          k.id === konfirmasiId ? { ...k, status: 'diverifikasi' } : k
        ),
        reservasi: target
          ? prev.reservasi.map((r) =>
              r.kode_booking === target.kode_booking
                ? { ...r, status: 'dibayar', status_pembayaran: 'diverifikasi' }
                : r
            )
          : prev.reservasi,
      };
    });
  }, []);

  const rejectPayment = useCallback((konfirmasiId) => {
    setState((prev) => {
      const target = prev.konfirmasi.find((k) => k.id === konfirmasiId);
      return {
        ...prev,
        konfirmasi: prev.konfirmasi.map((k) =>
          k.id === konfirmasiId ? { ...k, status: 'ditolak' } : k
        ),
        reservasi: target
          ? prev.reservasi.map((r) =>
              r.kode_booking === target.kode_booking
                ? { ...r, status: 'dibatalkan', status_pembayaran: 'ditolak' }
                : r
            )
          : prev.reservasi,
      };
    });
  }, []);

  const updateReservasiStatus = useCallback((idReservasi, newStatus) => {
    const payStatus =
      newStatus === 'dibayar' || newStatus === 'selesai'
        ? 'diverifikasi'
        : newStatus === 'dibatalkan'
        ? 'ditolak'
        : 'menunggu';
    setState((prev) => ({
      ...prev,
      reservasi: prev.reservasi.map((r) =>
        r.id_reservasi === idReservasi
          ? { ...r, status: newStatus, status_pembayaran: payStatus }
          : r
      ),
    }));
  }, []);

  const updateReservasiAlamat = useCallback((idReservasi, newAlamat) => {
    setState((prev) => ({
      ...prev,
      reservasi: prev.reservasi.map((r) =>
        r.id_reservasi === idReservasi ? { ...r, alamat_jemput: newAlamat } : r
      ),
    }));
  }, []);

  const deleteReservasi = useCallback((idReservasi) => {
    setState((prev) => ({
      ...prev,
      reservasi: prev.reservasi.filter((r) => r.id_reservasi !== idReservasi),
    }));
  }, []);

  const addJadwal = useCallback((jadwalData) => {
    setState((prev) => ({
      ...prev,
      jadwal: [
        ...prev.jadwal,
        {
          ...jadwalData,
          id_jadwal: Date.now(),
          harga: Number(jadwalData.harga),
          estimasi_jam: Number(jadwalData.estimasi_jam || 3),
          id_kota_asal: Number(jadwalData.id_kota_asal),
          id_kecamatan_asal: Number(jadwalData.id_kecamatan_asal),
          id_kota_tujuan: Number(jadwalData.id_kota_tujuan),
          id_kecamatan_tujuan: Number(jadwalData.id_kecamatan_tujuan),
          id_layout_kursi: Number(jadwalData.id_layout_kursi),
        },
      ],
    }));
  }, []);

  const deleteJadwal = useCallback((idJadwal) => {
    setState((prev) => ({
      ...prev,
      jadwal: prev.jadwal.filter((j) => j.id_jadwal !== idJadwal),
    }));
  }, []);

  const addKota = useCallback((namaKota) => {
    setState((prev) => ({
      ...prev,
      kota: [...prev.kota, { id_kota: Date.now(), nama_kota: namaKota }],
    }));
  }, []);

  const deleteKota = useCallback((idKota) => {
    setState((prev) => ({
      ...prev,
      kota: prev.kota.filter((k) => k.id_kota !== idKota),
      kecamatan: prev.kecamatan.filter((kc) => kc.id_kota !== idKota),
    }));
  }, []);

  const addKecamatan = useCallback((idKota, namaKecamatan) => {
    setState((prev) => ({
      ...prev,
      kecamatan: [
        ...prev.kecamatan,
        {
          id_kecamatan: Date.now(),
          id_kota: Number(idKota),
          nama_kecamatan: namaKecamatan,
        },
      ],
    }));
  }, []);

  const deleteKecamatan = useCallback((idKecamatan) => {
    setState((prev) => ({
      ...prev,
      kecamatan: prev.kecamatan.filter((kc) => kc.id_kecamatan !== idKecamatan),
    }));
  }, []);

  const addLayout = useCallback((layoutData) => {
    const newLayoutId = Date.now();
    const rows = Number(layoutData.jumlah_baris) || 4;
    const cols = Number(layoutData.jumlah_kolom) || 2;
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
    const generatedSeats = [];
    let idx = 1;
    for (let r = 1; r <= rows; r++) {
      for (let c = 1; c <= cols; c++) {
        generatedSeats.push({
          id_kursi: newLayoutId + idx++,
          id_layout: newLayoutId,
          nomor_kursi: `${r}${letters[c - 1] || c}`,
          baris: r,
          kolom: c,
          status: 'tersedia',
        });
      }
    }

    setState((prev) => ({
      ...prev,
      layouts: [
        ...prev.layouts,
        {
          id_layout: newLayoutId,
          nama_layout: layoutData.nama_layout,
          jumlah_baris: rows,
          jumlah_kolom: cols,
          keterangan: layoutData.keterangan || '',
        },
      ],
      kursi: [...prev.kursi, ...generatedSeats],
    }));
  }, []);

  const deleteLayout = useCallback((idLayout) => {
    setState((prev) => ({
      ...prev,
      layouts: prev.layouts.filter((l) => l.id_layout !== idLayout),
      kursi: prev.kursi.filter((k) => k.id_layout !== idLayout),
    }));
  }, []);

  const toggleKursiStatus = useCallback((idKursi) => {
    setState((prev) => ({
      ...prev,
      kursi: prev.kursi.map((k) =>
        k.id_kursi === idKursi
          ? { ...k, status: k.status === 'tersedia' ? 'tidak_tersedia' : 'tersedia' }
          : k
      ),
    }));
  }, []);

  const addKursi = useCallback((idLayout, nomorKursi) => {
    setState((prev) => ({
      ...prev,
      kursi: [
        ...prev.kursi,
        {
          id_kursi: Date.now(),
          id_layout: Number(idLayout),
          nomor_kursi: nomorKursi,
          baris: 1,
          kolom: 1,
          status: 'tersedia',
        },
      ],
    }));
  }, []);

  const deleteKursi = useCallback((idKursi) => {
    setState((prev) => ({
      ...prev,
      kursi: prev.kursi.filter((k) => k.id_kursi !== idKursi),
    }));
  }, []);

  const updateSettings = useCallback((newSettings) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...newSettings },
    }));
  }, []);

  const updateAdminProfile = useCallback((profile) => {
    setState((prev) => ({
      ...prev,
      adminProfile: { ...prev.adminProfile, ...profile },
    }));
  }, []);

  return (
    <DemoContext.Provider
      value={{
        ...state,
        isAdminLoggedIn,
        resetDemoData,
        getBookedSeatIds,
        getEnrichedJadwal,
        getEnrichedReservasi,
        createBooking,
        cancelBooking,
        submitPaymentProof,
        loginAdmin,
        logoutAdmin,
        verifyPayment,
        rejectPayment,
        updateReservasiStatus,
        updateReservasiAlamat,
        deleteReservasi,
        addJadwal,
        deleteJadwal,
        addKota,
        deleteKota,
        addKecamatan,
        deleteKecamatan,
        addLayout,
        deleteLayout,
        toggleKursiStatus,
        addKursi,
        deleteKursi,
        updateSettings,
        updateAdminProfile,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
}

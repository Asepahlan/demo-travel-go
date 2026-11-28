import React from 'react';

export default function TentangKamiPage() {
  return (
    <div className="bg-white">
      <div className="relative bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-sky-300 text-xs font-semibold mb-4 border border-white/15">
            <i className="fas fa-heart text-rose-400"></i> Mengenal Kami Lebih Dekat
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Tentang Travel<span className="text-sky-400">Go</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Pelopor solusi transportasi shuttle dan travel antar kota terpercaya dengan komitmen kenyamanan penjemputan door-to-door dan ketepatan waktu.
          </p>
        </div>
      </div>

      <div className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div className="space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-wider text-sky-600">
                Visi & Misi Perusahaan
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                Menghadirkan Pengalaman Perjalanan Antar Kota yang Lebih Bermakna & Nyaman
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed">
                TravelGo lahir dari kebutuhan masyarakat akan transportasi darat yang fleksibel, tidak perlu antre di terminal, dan mampu menjemput langsung di titik yang diinginkan. Dengan armada terawat dan kru yang terlatih, kami berkomitmen menjadi partner perjalanan terbaik Anda.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center flex-shrink-0 text-sm">
                    <i className="fas fa-check"></i>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Armada Modern & Selalu Terawat</h4>
                    <p className="text-xs text-slate-500">
                      Pemeriksaan berkala sebelum keberangkatan untuk menjamin performa dan kenyamanan kabin ber-AC.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0 text-sm">
                    <i className="fas fa-check"></i>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Sopir Profesional & Bersertifikat</h4>
                    <p className="text-xs text-slate-500">
                      Pengemudi yang menguasai rute jalan, ramah, dan mengutamakan keselamatan penumpang.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 text-sm">
                    <i className="fas fa-check"></i>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Transparansi Harga & Layanan</h4>
                    <p className="text-xs text-slate-500">
                      Harga tiket jujur tanpa biaya tersembunyi, sudah termasuk asuransi dan penjemputan resmi.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-200 space-y-6">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <i className="fas fa-star text-amber-500"></i> Nilai Utama Kami
              </h3>

              <div className="space-y-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <i className="fas fa-bolt text-sky-500"></i> Ketepatan Waktu
                  </h4>
                  <p className="text-slate-500 text-xs mt-1">
                    Kami menghargai waktu Anda dengan menjaga jadwal keberangkatan dan penjemputan sesuai estimasi.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <i className="fas fa-shield-halved text-teal-500"></i> Keselamatan Utama
                  </h4>
                  <p className="text-slate-500 text-xs mt-1">
                    Standar SOP berkendara defensif demi ketenangan seluruh penumpang dan barang bawaan Anda.
                  </p>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
                  <h4 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <i className="fas fa-headset text-emerald-500"></i> Pelayanan Sepenuh Hati
                  </h4>
                  <p className="text-slate-500 text-xs mt-1">
                    Dukungan tim Customer Service responsif siap menjawab setiap pertanyaan Anda 24/7.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

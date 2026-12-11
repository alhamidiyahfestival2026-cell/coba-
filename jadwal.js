// Jadwal pertandingan Sabtu, 12 Desember 2026 (satu-satunya sumber data jadwal).
// Dipakai oleh form pendaftaran (/) dan halaman admin (/admin).
// Kalau jadwal berubah, cukup edit file ini.
var JADWAL = [
  // ===== Sesi 1 =====
  { sesi: 1, lap: "SGH", mulai: "09.00", selesai: "09.20", a: "SMPN 5 Depok B", b: "SMPIT AL-HAMIDIYAH A" },
  { sesi: 1, lap: "WTC", mulai: "09.00", selesai: "09.20", a: "SMAN 6 Depok A", b: "MA Ar-Ridha" },
  { sesi: 1, lap: "SGH", mulai: "09.30", selesai: "09.50", a: "SMPN 1 Depok B", b: "SMPIF Al-Fikri Depok" },
  { sesi: 1, lap: "WTC", mulai: "09.30", selesai: "09.50", a: "MA Hidayatullah", b: "MAN 24 Jakarta A" },
  { sesi: 1, lap: "SGH", mulai: "10.00", selesai: "10.20", a: "PP Cendikia Amanah", b: "PP Nidzomul Karim" },
  { sesi: 1, lap: "WTC", mulai: "10.00", selesai: "10.20", a: "SMAI Dian Didaktika", b: "SMAN 5 Depok" },
  { sesi: 1, lap: "SGH", mulai: "10.30", selesai: "10.50", a: "SMPN 30 Depok B", b: "SMPN 5 Depok A" },
  { sesi: 1, lap: "WTC", mulai: "10.30", selesai: "10.50", a: "SMK Prisma A", b: "SMK Yadika 12" },
  { sesi: 1, lap: "SGH", mulai: "11.00", selesai: "11.20", a: "SMPIT Al-Haraki", b: "SMP Al-Hayyu Khazanah" },
  { sesi: 1, lap: "WTC", mulai: "11.00", selesai: "11.20", a: "SMK Setia Negara B", b: "SMAN 9 Depok" },
  { sesi: 1, lap: "SGH", mulai: "11.30", selesai: "11.50", a: "SMPN 258 Jakarta", b: "SMP DianDidaktika" },
  { sesi: 1, lap: "WTC", mulai: "11.30", selesai: "11.50", a: "MA Islamiyah", b: "SMK Citra Negara" },

  // ===== ISHOMA =====

  // ===== Sesi 2 =====
  { sesi: 2, lap: "SGH", mulai: "13.00", selesai: "13.20", a: "SMPIT AL-HAMIDIYAH A", b: "PP Nidzomul Karim" },
  { sesi: 2, lap: "WTC", mulai: "13.00", selesai: "13.20", a: "SMAN 6 Depok B", b: "SMAI Dian Didaktika" },
  { sesi: 2, lap: "SGH", mulai: "13.30", selesai: "13.50", a: "SMPN 5 Depok B", b: "PP Cendikia Amanah" },
  { sesi: 2, lap: "WTC", mulai: "13.30", selesai: "13.50", a: "SMK Prisma B", b: "MA Ar-Ridha" },
  { sesi: 2, lap: "SGH", mulai: "14.00", selesai: "14.20", a: "MTs Al-Hamidiyah", b: "SMP Al-Hayyu Khazanah" },
  { sesi: 2, lap: "WTC", mulai: "14.00", selesai: "14.20", a: "SMAN 5 Depok", b: "MA Al Amanah" },
  { sesi: 2, lap: "SGH", mulai: "14.30", selesai: "14.50", a: "SMPI Al-Istiqomah", b: "SMP Prisma" },
  { sesi: 2, lap: "WTC", mulai: "14.30", selesai: "14.50", a: "MAN 24 Jakarta B", b: "SMK Setia Negara A" },

  // ===== ISHOMA =====

  // ===== Sesi 3 =====
  { sesi: 3, lap: "SGH", mulai: "15.30", selesai: "15.50", a: "SMPN 30 Depok B", b: "SMPN 258 Jakarta" },
  { sesi: 3, lap: "WTC", mulai: "15.30", selesai: "15.50", a: "SMA Al-Wildan 8 Islamic", b: "SMA Bintara" },
  { sesi: 3, lap: "WTC", mulai: "16.00", selesai: "16.20", a: "SMK Setia Negara B", b: "MA Islamiyah" },
  { sesi: 3, lap: "SGH", mulai: "16.00", selesai: "16.50", eval: "Eval Futsal Harian, Persiapan Day 2" },
  { sesi: 3, lap: "WTC", mulai: "16.30", selesai: "16.50", eval: "Eval Futsal Harian, Persiapan Day 2" }
];

// "09.00–09.20"
function jamTeks(m) { return m.mulai + "–" + m.selesai; }

// Daftar nama tim di satu lapangan, urut sesuai kemunculan di jadwal
function daftarTim(lap) {
  var hasil = [];
  JADWAL.forEach(function (m) {
    if (m.eval || m.lap !== lap) return;
    [m.a, m.b].forEach(function (t) { if (hasil.indexOf(t) < 0) hasil.push(t); });
  });
  return hasil;
}

// Semua pertandingan satu tim: [{mulai, selesai, lap, lawan}]
function jadwalTim(nama) {
  return JADWAL
    .filter(function (m) { return !m.eval && (m.a === nama || m.b === nama); })
    .map(function (m) {
      return { mulai: m.mulai, selesai: m.selesai, lap: m.lap, lawan: m.a === nama ? m.b : m.a };
    })
    .sort(function (x, y) { return x.mulai.localeCompare(y.mulai); });
}

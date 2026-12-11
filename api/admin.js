// API halaman admin: cek PIN, ambil data pemain, catat hasil pertandingan.
const crypto = require("crypto");
const { sb, configured } = require("../lib/supabase");

function samaPersis(a, b) {
  const ha = crypto.createHash("sha256").update(String(a)).digest();
  const hb = crypto.createHash("sha256").update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

const ambil = () =>
  sb("/pemain?select=tim,nomor,nama,status,gol,kuning,merah&order=tim.asc,nomor.asc");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Method not allowed" });
  if (!process.env.ADMIN_PIN || !configured()) {
    return res.status(200).json({ ok: false, error: "ADMIN_PIN / database belum diatur di Vercel." });
  }

  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};

  if (!b.pin || !samaPersis(b.pin, process.env.ADMIN_PIN)) {
    return res.status(200).json({ ok: false, error: "PIN salah." });
  }

  try {
    if (b.aksi === "ambil") {
      return res.status(200).json({ ok: true, pemain: await ambil() });
    }

    if (b.aksi === "catat") {
      const tim = String(b.tim || "").trim();
      const laga = String(b.laga || "").trim().slice(0, 80);
      const catatan = Array.isArray(b.catatan) ? b.catatan : [];
      if (!tim || !catatan.length) return res.status(200).json({ ok: false, error: "Data hasil tidak lengkap." });

      const bersih = catatan.map(c => ({
        nomor: Number(c.nomor),
        gol: Number(c.gol) || 0,
        kuning: Number(c.kuning) || 0,
        merah: Number(c.merah) || 0
      }));
      if (bersih.some(c => ![c.nomor, c.gol, c.kuning, c.merah].every(Number.isInteger))) {
        return res.status(200).json({ ok: false, error: "Angka harus bilangan bulat." });
      }

      await sb("/rpc/catat_hasil", { method: "POST", body: { p_tim: tim, p_laga: laga, p_catatan: bersih } });
      return res.status(200).json({ ok: true, pemain: await ambil() });
    }

    return res.status(200).json({ ok: false, error: "Aksi tidak dikenal." });
  } catch (err) {
    const m = String(err.message);
    return res.status(200).json({
      ok: false,
      error: m.includes("check constraint") ? "Koreksi membuat total jadi minus." : m
    });
  }
};

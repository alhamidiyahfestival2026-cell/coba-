# Startup Futsal Ahafest 2026

Struktur (harus di ROOT repo GitHub):
- index.html          -> form pendaftaran tim (pilih tim dari jadwal Sabtu)
- admin/index.html    -> halaman admin (/admin)
- api/submit.js       -> simpan pendaftaran ke Supabase
- api/admin.js        -> login PIN, ambil data, catat hasil
- lib/supabase.js     -> helper koneksi database
- database.sql        -> jalankan sekali di Supabase SQL Editor

Environment Variables di Vercel:
- SUPABASE_URL         = Project URL Supabase
- SUPABASE_SECRET_KEY  = Secret key (atau service_role) Supabase
- ADMIN_PIN            = PIN panitia

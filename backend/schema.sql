-- Jalankan sekali di database online (SQL Editor di Neon / Supabase).
-- Kolomnya disusun dari query INSERT di contactController.js dan batas
-- panjang yang divalidasi (nama 100, email 150, pesan 1000).
-- Kalau tabel lokalmu punya kolom tambahan, samakan di sini.

CREATE TABLE IF NOT EXISTS contact_messages (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(150) NOT NULL,
  message    TEXT         NOT NULL,
  created_at TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
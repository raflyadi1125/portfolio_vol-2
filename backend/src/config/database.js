require("dotenv").config();

const { Pool } = require("pg");

const isProduction = process.env.NODE_ENV === "production";

// SSL wajib untuk database online (Neon, Supabase, Railway, dll.).
// Di komputer sendiri (localhost) biasanya tanpa SSL.
// Bisa dipaksa dengan DB_SSL=true atau DB_SSL=false.
const useSsl =
  process.env.DB_SSL !== undefined
    ? process.env.DB_SSL === "true"
    : isProduction;

// Database online biasanya memberi satu alamat lengkap (DATABASE_URL).
// Kalau tidak ada, pakai variabel terpisah seperti sebelumnya.
const connection = process.env.DATABASE_URL
  ? { connectionString: process.env.DATABASE_URL }
  : {
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT,
    };

const pool = new Pool({
  ...connection,
  ssl: useSsl ? { rejectUnauthorized: false } : false,
  // Di Vercel (serverless) setiap instance cukup memegang 1 koneksi,
  // supaya koneksi ke database tidak menumpuk dan habis.
  max: process.env.VERCEL ? 1 : 10,
  idleTimeoutMillis: 10000,
  connectionTimeoutMillis: 10000,
});

// Tanpa handler ini, error pada koneksi yang sedang menganggur
// bisa menghentikan seluruh proses.
pool.on("error", (error) => {
  console.error("Unexpected database error:", error.message);
});

module.exports = pool;
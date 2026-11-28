const express = require("express");
const pool = require("../config/database");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.status(200).json({
      status: "ok",
      database: "connected",
    });
  } catch (error) {
    // Penyebab gagalnya hanya dicatat di log (Vercel > Logs),
    // pengunjung tetap menerima pesan umum tanpa detail internal.
    console.error("Health check gagal:", error.message);

    res.status(503).json({
      status: "error",
      database: "disconnected",
    });
  }
});

module.exports = router;
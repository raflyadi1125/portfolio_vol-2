const errorHandler = (err, req, res, next) => {
  // Jika respons sudah terkirim sebagian, serahkan ke penanganan bawaan Express
  if (res.headersSent) {
    return next(err);
  }

  console.error("Error:", err.message);

  // Kesalahan dari pengunjung (JSON rusak = 400, body terlalu besar = 413, dst.)
  // membawa status 4xx. Jangan dijadikan 500, karena itu bukan salah server.
  const status = err.status || err.statusCode;
  const isClientError = Number.isInteger(status) && status >= 400 && status < 500;

  if (isClientError) {
    return res.status(status).json({
      message:
        status === 413
          ? "Data yang dikirim terlalu besar"
          : "Request tidak valid",
    });
  }

  // Kesalahan server (misalnya database): pesan aslinya hanya masuk log,
  // pengunjung menerima pesan umum supaya detail internal tidak bocor.
  res.status(500).json({
    message: "Terjadi kesalahan pada server",
  });
};

module.exports = errorHandler;
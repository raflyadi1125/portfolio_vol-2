const pool = require("../config/database");

const sendContactMessage = async (req, res, next) => {
  const { name, email, message } = req.body ?? {};

  // Pastikan ketiganya berupa teks, supaya input aneh (angka, objek)
  // ditolak dengan 400 dan tidak membuat server error 500.
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !email.trim() ||
    !message.trim()
  ) {
    return res.status(400).json({
      message: "Name, email, dan message wajib diisi",
    });
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim().toLowerCase();
  const cleanMessage = message.trim();

  if (cleanName.length > 100) {
    return res.status(400).json({
      message: "Nama maksimal 100 karakter",
    });
  }

  if (cleanEmail.length > 150) {
    return res.status(400).json({
      message: "Email maksimal 150 karakter",
    });
  }

  if (cleanMessage.length > 1000) {
    return res.status(400).json({
      message: "Pesan maksimal 1000 karakter",
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(cleanEmail)) {
    return res.status(400).json({
      message: "Format email tidak valid",
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO contact_messages (name, email, message)
       VALUES ($1, $2, $3)
       RETURNING id`,
      [cleanName, cleanEmail, cleanMessage],
    );

    // Hanya id yang dicatat. Nama, email, dan isi pesan sengaja tidak
    // dicetak ke log, karena itu data pribadi pengirim.
    console.log("Pesan kontak tersimpan, id:", result.rows[0].id);

    res.status(201).json({
      message: "Pesan berhasil dikirim",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  sendContactMessage,
};
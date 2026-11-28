require("dotenv").config()

const express = require("express")
const cors = require("cors")
const rateLimit = require("express-rate-limit")
const helmet = require("helmet")

const app = express()

// Vercel berada di belakang proxy. Tanpa ini, rate limit tidak bisa
// membaca IP pengunjung yang sebenarnya dan memunculkan error validasi.
app.set("trust proxy", 1)

app.use(helmet())

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    message: "Terlalu banyak request. Silakan coba lagi nanti.",
  },
})

// CLIENT_URL boleh lebih dari satu, pisahkan dengan koma.
// Contoh: https://portfolio-adimr.vercel.app,http://localhost:5173
// Garis miring di akhir alamat otomatis dibuang.
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean)

app.use(
  cors({
    origin: allowedOrigins,
  }),
)

app.use(express.json())

app.get("/", (req, res) => {
  res.json({ message: "Portfolio API berjalan" })
})

const healthRoutes = require("./routes/healthRoutes")
app.use("/api/health", healthRoutes);

const contactRoutes = require("./routes/contactRoutes")
app.use("/api/contact", contactLimiter, contactRoutes)

const notFound = require("./middleware/notFound")
app.use(notFound)

const errorHandler = require("./middleware/errorHandle")
app.use(errorHandler)

module.exports = app
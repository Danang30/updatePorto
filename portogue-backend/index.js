const express = require('express');
const cors = require('cors');
const { testConnection } = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const projectRoutes = require('./routes/projectRoutes');
const profileRoutes = require('./routes/profileRoutes');
const messageRoutes = require('./routes/messageRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');

const app = express();

// 1. PORT wajib diaktifkan kembali
const PORT = process.env.PORT || 3111;

// 2. Hapus parameter "extended" dari CORS
app.use(cors({ origin: 'https://portogue.my.id' }));

// 3. Tambahkan urlencoded jika butuh menerima data dari form-data
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true })); 

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'portogue-backend' });
});

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/contact', messageRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.use((req, res) => {
  res.status(404).json({ message: 'Endpoint tidak ditemukan.' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ 
    message: 'Terjadi kesalahan server.', 
    detail: process.env.NODE_ENV === 'production' ? undefined : err.message 
  });
});

// 4. Pisahkan Logika Lokal vs Vercel
// Vercel otomatis mengatur NODE_ENV menjadi 'production' atau kita bisa mengecek variabel VERCEL
if (process.env.NODE_ENV !== 'production') {
  // Hanya jalankan testConnection & app.listen saat di komputer lokal
  testConnection()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server lokal berjalan di http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Server gagal berjalan karena koneksi MySQL gagal:', err.message);
      process.exit(1);
    });
}

// Ekspor untuk dibaca oleh Vercel
module.exports = app;
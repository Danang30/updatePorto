# Setup Database Portogue

1. Buat database dan tabel:

```bash
mysql -u root -p < database/schema.sql
```

2. Jalankan backend:

```bash
npm install
npm run dev
```

3. Login admin awal:

- Username: `admin`
- Password: `admin123`

Ganti `PASSWORD_SECRET` dan `TOKEN_SECRET` di `.env` sebelum digunakan untuk produksi. Ya, rahasia yang masih bernama “secret” itu bukan rahasia, itu cuma undangan masalah dengan font monospace.

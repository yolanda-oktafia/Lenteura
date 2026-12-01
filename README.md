# Lenteura

Lenteura merupakan prototype web responsif untuk demo integrasi Pertamina BioDrop. Aplikasi ini menggunakan in-memory mock store, sehingga data akan kembali ke seed awal ketika backend dimulai ulang.

## Requirements

- Node.js
- npm

## Menjalankan Aplikasi

Aplikasi membutuhkan backend dan frontend yang berjalan secara bersamaan pada dua terminal terpisah.

### 1. Menjalankan Backend

Buka terminal pada folder project, kemudian:

```bash
cd backend
npm install
npm run dev
```

Backend tersedia di:

- REST API: http://localhost:4000/api
- Health Check: http://localhost:4000/api/health

### 2. Menjalankan Frontend

Buka terminal baru pada folder project, kemudian:

```bash
cd frontend
npm install
npm run dev
```

Frontend tersedia di:

http://localhost:5173

## Akun Demo

**Penyetor**

- Email: `user@setorminyak.id`
- Password: `demo123`

**Administrator**

- Email: `admin@setorminyak.id`
- Password: `demo123`

## Fitur Prototype

- Registrasi dan login menggunakan mock token
- Dashboard ringkasan saldo dan transaksi
- Penarikan saldo dengan minimum Rp10.000
- Jadwal jemput minyak dengan minimum 10 liter
- Riwayat transaksi
- Panel administrator
- Telemetry perangkat
- Alert kapasitas
- Penugasan petugas
- Perubahan status penjemputan
- Polling status perangkat setiap 10 detik

## Reset Data Demo

Data prototype tersimpan di memori backend dan tidak menggunakan persistensi database. Untuk mengembalikan data ke seed awal:

1. Buka terminal backend.
2. Tekan `Ctrl + C` untuk menghentikan backend.
3. Jalankan kembali:

```bash
npm run dev
```

4. Reload halaman aplikasi di browser.
5. Login kembali menggunakan akun demo.

Data demo akan kembali ke seed awal setelah backend direstart. Token sesi sebelumnya juga tidak berlaku.

## Feedback & Bug Report

Project ini masih dalam tahap development dan belum merupakan versi production.

Silakan mencoba aplikasi dan memberikan feedback terkait:

- Tampilan UI/UX
- Kemudahan navigasi
- Bug atau error
- Fitur yang membingungkan
- Saran pengembangan

Jika menemukan bug, sertakan:

1. Halaman atau fitur yang mengalami masalah
2. Langkah untuk mereproduksi masalah
3. Screenshot jika memungkinkan
4. Hasil yang diharapkan
5. Hasil aktual yang terjadi

Terima kasih telah membantu mencoba dan memberikan feedback untuk Lenteura!

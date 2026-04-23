const express = require('express');
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.static('public'));
// --- KONSEP DATABASE RELASIONAL ---
// Tabel 1: Master Data Siswa
const dbSiswa = [
    { id_siswa: 1, nama: "Budi Santoso" },
    { id_siswa: 2, nama: "Siti Aminah" },
    { id_siswa: 3, nama: "Andi Wijaya" }
];
// Tabel 2: Data Transaksi (Hanya menyimpan id_siswa, bukan namanya)
let dbTransaksi = [
    // Contoh: Siswa ID 1 bayar 10000
    { id_transaksi: 1, id_siswa: 1, nominal: 10000, jenis: "pemasukan" }
];
app.listen(PORT, () => {
    console.log(`Server Kas Database jalan di http://localhost:${PORT}`);
});

// 1. API GET: Mengambil daftar siswa (Untuk Dropdown Frontend)
app.get('/api/siswa', (req, res) => {
    res.json(dbSiswa);
});
// 2. API GET: Mengambil riwayat & menghitung saldo (JOIN Data)
app.get('/api/transaksi', (req, res) => {
    let totalSaldo = 0;
    // Gabungkan (JOIN) id_siswa dengan nama aslinya
    const riwayatLengkap = dbTransaksi.map(trx => {
        // Cari nama siswa berdasarkan id_siswa
        const siswa = dbSiswa.find(s => s.id_siswa === trx.id_siswa);
        const namaSiswa = siswa ? siswa.nama : "Anonim";
        // Hitung saldo
        if (trx.jenis === "pemasukan") totalSaldo += trx.nominal;
        else totalSaldo -= trx.nominal;
        // Kembalikan data gabungan
        return {
            id_transaksi: trx.id_transaksi,
            nama_siswa: namaSiswa, // Nama sudah digabungkan!
            nominal: trx.nominal,
            jenis: trx.jenis
        };
    });
    res.json({ saldo_akhir: totalSaldo, riwayat: riwayatLengkap });
});
// 3. API POST: Menyimpan Transaksi Baru
app.post('/api/transaksi', (req, res) => {
    const transaksiBaru = {
        id_transaksi: Date.now(),
        id_siswa: parseInt(req.body.id_siswa), // Menyimpan ID-nya saja!
        nominal: parseInt(req.body.nominal),
        jenis: req.body.jenis
    };
    dbTransaksi.push(transaksiBaru);
    res.json({ pesan: "Berhasil disimpan!" });
});

// 1. Fungsi mengambil data Siswa untuk Dropdown
async function muatDaftarSiswa() {
    const response = await fetch('/api/siswa');
    const dataSiswa = await response.json();
    const dropdown = document.getElementById('pilih-siswa');
    dataSiswa.forEach(siswa => {
        const option = document.createElement('option');
        option.value = siswa.id_siswa; // Value-nya adalah ID
        option.innerText = siswa.nama; // Teks-nya adalah Nama
        dropdown.appendChild(option);
    });
}
// 2. Fungsi mengambil Riwayat Transaksi
async function muatRiwayat() {
    const response = await fetch('/api/transaksi');
    const data = await response.json();
    document.getElementById('angka-saldo').innerText = data.saldo_akhir;
    const ul = document.getElementById('daftar-riwayat');
    ul.innerHTML = '';
    data.riwayat.forEach(item => {
        const li = document.createElement('li');
        const tanda = item.jenis === "pemasukan" ? "+" : "-";
        li.innerHTML = `
<b>${item.nama_siswa}</b> : ${tanda} Rp ${item.nominal}
`;
        ul.appendChild(li);
    });
}

async function kirimTransaksi() {
    const idSiswa = document.getElementById('pilih-siswa').value;
    const nominal = document.getElementById('input-nominal').value;
    const jenis = document.getElementById('input-jenis').value;
    if (!idSiswa || !nominal) {
        return alert("Pilih siswa dan masukkan nominal terlebih dahulu!");
    }
    // Kirim data ke Backend
    await fetch('/api/transaksi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            id_siswa: idSiswa,
            nominal: nominal,
            jenis: jenis
        })
    });
    // Kosongkan form input
    document.getElementById('pilih-siswa').value = "";
    document.getElementById('input-nominal').value = "";
    // Refresh tabel riwayat
    muatRiwayat();
}

// Jalankan saat web pertama kali dibuka
muatDaftarSiswa();
muatRiwayat();

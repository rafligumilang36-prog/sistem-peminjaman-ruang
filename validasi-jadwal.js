
function cekJadwal(jadwalLama, jadwalBaru) {
    // Memastikan waktu mulai lebih kecil dari waktu selesai
    if (
        jadwalLama.mulai >= jadwalLama.selesai ||
        jadwalBaru.mulai >= jadwalBaru.selesai
    ) {
        return "Waktu peminjaman tidak valid!";
    }

    // Memeriksa apakah jadwal saling bertabrakan
    if (
        jadwalBaru.mulai < jadwalLama.selesai &&
        jadwalBaru.selesai > jadwalLama.mulai
    ) {
        return "Jadwal bentrok!";
    }

    return "Jadwal tersedia.";
}

// Contoh jadwal peminjaman sebelumnya
const jadwalLama = {
    mulai: 9,
    selesai: 11
};

// Contoh jadwal peminjaman baru
const jadwalBaru = {
    mulai: 11,
    selesai: 13
};

// Menampilkan hasil validasi
console.log(cekJadwal(jadwalLama, jadwalBaru));

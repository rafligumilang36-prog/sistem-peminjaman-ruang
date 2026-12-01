
function buatNotifikasi(status) {
    switch (status) {
        case "diajukan":
            return "Pengajuan peminjaman berhasil dikirim.";

        case "disetujui":
            return "Peminjaman ruang telah disetujui.";

        case "ditolak":
            return "Maaf, pengajuan peminjaman ditolak.";

        default:
            return "Status peminjaman tidak dikenal.";
    }
}

// Contoh pengujian notifikasi
console.log(buatNotifikasi("diajukan"));
console.log(buatNotifikasi("disetujui"));
console.log(buatNotifikasi("ditolak"));

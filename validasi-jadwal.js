
function cekJadwal(jadwalLama, jadwalBaru) {
    if (
        jadwalBaru.mulai < jadwalLama.selesai &&
        jadwalBaru.selesai > jadwalLama.mulai
    ) {
        return "Jadwal bentrok!";
    }

    return "Jadwal tersedia.";
}

const jadwalLama = {
    mulai: 9,
    selesai: 11
};

const jadwalBaru = {
    mulai: 10,
    selesai: 12
};

console.log(cekJadwal(jadwalLama, jadwalBaru));

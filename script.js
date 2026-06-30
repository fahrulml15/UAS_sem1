function tampilkanSapa() {
  var jamSapaEl = document.getElementById("jam-sapa");
  var tanggalEl = document.getElementById("tanggal");
  if (!jamSapaEl || !tanggalEl) return;

  var sekarang = new Date();
  var jam = sekarang.getHours();
  var sapa = "";

  if (jam >= 5 && jam < 12) {
    sapa = "Selamat pagi";
  } else if (jam >= 12 && jam < 15) {
    sapa = "Selamat siang";
  } else if (jam >= 15 && jam < 18) {
    sapa = "Selamat sore";
  } else {
    sapa = "Selamat malam";
  }

  var namaHari = [
    "Minggu",
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat",
    "Sabtu",
  ];
  var namaBulan = [
    "Januari",
    "Februari",
    "Maret",
    "April",
    "Mei",
    "Juni",
    "Juli",
    "Agustus",
    "September",
    "Oktober",
    "November",
    "Desember",
  ];

  var hari = namaHari[sekarang.getDay()];
  var tanggal = sekarang.getDate();
  var bulan = namaBulan[sekarang.getMonth()];
  var tahun = sekarang.getFullYear();

  jamSapaEl.innerHTML = sapa + ", Selamat Datang di Toko Online Fahrul!";
  tanggalEl.innerHTML = hari + ", " + tanggal + " " + bulan + " " + tahun;
}

// Validasi form kontak sebelum dikirim
function kirimForm() {
  var namaEl = document.getElementById("nama");
  var emailEl = document.getElementById("email");
  var subjekEl = document.getElementById("subjek");
  var pesanEl = document.getElementById("pesan");

  if (!namaEl || !emailEl || !subjekEl || !pesanEl) return true;

  var nama = namaEl.value.trim();
  var email = emailEl.value.trim();
  var subjek = subjekEl.value;
  var pesan = pesanEl.value.trim();

  if (nama === "") {
    alert("Nama tidak boleh kosong!");
    namaEl.focus();
    return false;
  }
  if (email === "") {
    alert("Email tidak boleh kosong!");
    emailEl.focus();
    return false;
  }
  if (subjek === "") {
    alert("Silakan pilih subjek pesan!");
    subjekEl.focus();
    return false;
  }
  if (pesan === "") {
    alert("Pesan tidak boleh kosong!");
    pesanEl.focus();
    return false;
  }

  alert(
    "Terima kasih, " +
      nama +
      "!\nPesan Anda telah berhasil dikirim.\nKami akan menghubungi Anda segera.",
  );
  return false;
}

document.addEventListener("DOMContentLoaded", function () {
  tampilkanSapa();

  var items = document.querySelectorAll(".gallery-item img");
  if (items.length > 0) {
    for (var i = 0; i < items.length; i++) {
      items[i].addEventListener("click", function () {
        var ket = this.nextElementSibling
          ? this.nextElementSibling.innerHTML
          : "Gambar";
        alert("Anda memilih: " + ket);
      });
    }
  }
});

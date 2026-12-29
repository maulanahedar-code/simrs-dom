const formPasien = document.getElementById("formPasien");
const tabelPasien = document.getElementById("tabelPasien");
const totalPasien = document.getElementById("totalPasien");
const pasienTerdaftar = document.getElementById("pasienTerdaftar");
const pesanKosong = document.getElementById("pesanKosong");
const searchPasien = document.getElementById("searchPasien");

// Array menyimpan data sementara selama halaman dibuka
let dataPasien = [];

formPasien.addEventListener("submit", function(event) {
  event.preventDefault(); // Mencegah reload halaman

  const pasienBaru = {
    noRM: document.getElementById("noRM").value.trim(),
    nama: document.getElementById("nama").value.trim(),
    tanggalLahir: document.getElementById("tanggalLahir").value,
    jenisKelamin: document.getElementById("jenisKelamin").value,
    alamat: document.getElementById("alamat").value.trim(),
    poli: document.getElementById("poli").value
  };

  // Validasi nomor RM unik
  const sudahAda = dataPasien.some(p =>
    p.noRM.toLowerCase() === pasienBaru.noRM.toLowerCase()
  );
  if (sudahAda) {
    alert("Nomor rekam medis sudah terdaftar. Gunakan nomor lain.");
    return;
  }

  dataPasien.push(pasienBaru);
  tampilkanPasien();
  formPasien.reset();
  alert("Data dummy berhasil ditambahkan!");
});

function tampilkanPasien() {
  tabelPasien.innerHTML = "";
  const keyword = searchPasien.value.toLowerCase();

  const hasil = dataPasien.filter(p =>
    p.nama.toLowerCase().includes(keyword) ||
    p.noRM.toLowerCase().includes(keyword)
  );

  hasil.forEach((pasien, index) => {
    const baris = document.createElement("tr");

    // Membuat sel tabel menggunakan DOM
    [index + 1, pasien.noRM, pasien.nama, pasien.tanggalLahir,
      pasien.jenisKelamin, pasien.poli].forEach(nilai => {
      const td = document.createElement("td");
      td.textContent = nilai;
      baris.appendChild(td);
    });

    const tdAksi = document.createElement("td");
    const tombol = document.createElement("button");
    tombol.textContent = "Hapus";
    tombol.className = "delete-btn";
    tombol.addEventListener("click", () => hapusPasien(pasien.noRM));
    tdAksi.appendChild(tombol);
    baris.appendChild(tdAksi);

    tabelPasien.appendChild(baris);
  });

  totalPasien.textContent = dataPasien.length;
  pasienTerdaftar.textContent = dataPasien.length;
  pesanKosong.style.display = hasil.length ? "none" : "block";
}

function hapusPasien(noRM) {
  if (!confirm("Yakin ingin menghapus data pasien ini?")) return;
  dataPasien = dataPasien.filter(p => p.noRM !== noRM);
  tampilkanPasien();
}

searchPasien.addEventListener("input", tampilkanPasien);
tampilkanPasien();

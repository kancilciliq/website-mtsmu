/* ============================================================
   KONFIGURASI WEBSITE — ubah hanya di file ini
   ============================================================ */

const SITE_CONFIG = {
  // Ganti dengan URL aplikasi presensi Anda.
  // Contoh: "https://presensi.mts.musidomulyo.cloud"
  presensiUrl: "https://absen.mts-musidomulyo.cloud",
  presensiSiswaUrl: "https://absen.mts-musidomulyo.cloud", // opsional; jika kosong memakai presensiUrl
  presensiGuruUrl: "https://absen.mts-musidomulyo.cloud",  // opsional; jika kosong memakai presensiUrl

  // Kontak & media sosial
  whatsapp: "6280000000000",
  email: "mts.miftahululumsidomulyo1994@gmail.com",
  alamat: "Musidomulyo, Kabupaten Anda, Provinsi Anda",
  mapsUrl: "",

  // Statistik tampilan (ganti dengan data madrasah)
  statistik: {
    siswa: "150+",
    guru: "28",
    ekskul: "4",
    akreditasi: "B"
  }
};

/* Terapkan tautan presensi ke semua elemen [data-presensi] */
document.addEventListener("DOMContentLoaded", () => {
  const url = (jenis) => {
    if (jenis === "siswa" && SITE_CONFIG.presensiSiswaUrl) return SITE_CONFIG.presensiSiswaUrl;
    if (jenis === "guru" && SITE_CONFIG.presensiGuruUrl) return SITE_CONFIG.presensiGuruUrl;
    return SITE_CONFIG.presensiUrl;
  };

  document.querySelectorAll("[data-presensi]").forEach((el) => {
    const jenis = el.dataset.presensi;
    el.setAttribute("href", url(jenis));
  });

  /* Statistik */
  document.querySelectorAll("[data-stat]").forEach((el) => {
    const nilai = SITE_CONFIG.statistik[el.dataset.stat];
    if (nilai) el.textContent = nilai;
  });

  /* Tahun berjalan di footer */
  const tahun = document.querySelector("[data-tahun]");
  if (tahun) tahun.textContent = new Date().getFullYear();
});

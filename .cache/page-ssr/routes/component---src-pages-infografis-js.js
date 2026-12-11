"use strict";
exports.id = "component---src-pages-infografis-js";
exports.ids = ["component---src-pages-infografis-js"];
exports.modules = {

/***/ "./src/pages/infografis.js?export=default":
/*!************************************************!*\
  !*** ./src/pages/infografis.js?export=default ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ InfografisPage)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var gatsby__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! gatsby */ "./.cache/gatsby-browser-entry.js");


function InfografisPage() {
  const pdfUrl = "/infografis.pdf";
  const ringkasanProgram = {
    lembaga: "Universitas Matana • SDGs 4 (Pendidikan Berkualitas)",
    tema: "Senyum Mereka, Bahagia Kita",
    judul: "Berbagi Kasih, Menebar Kebahagiaan",
    subjudul: "Program Edukasi Kreatif Bersama Panti Asuhan sebagai Upaya Mengatasi Keterbatasan Akses Pembelajaran Anak dan Mendukung Pencapaian SDGs 4 (Pendidikan Berkualitas)"
  };
  const latarBelakang = ["Setiap anak berhak tumbuh, belajar, dan mendapat dukungan layak sesuai Konvensi Hak Anak PBB (1989), namun banyak anak tinggal di lembaga pengasuhan alternatif akibat keterbatasan ekonomi keluarga.", "Di Indonesia tercatat lebih dari 191.696 anak tinggal di panti asuhan (Kemensos, 2021), termasuk sekitar 72 panti asuhan terdaftar di Tangerang dengan keterbatasan pengasuh untuk pendampingan personal."];
  const tujuanProgram = ["Memberikan dukungan emosional & kedekatan.", "Menyediakan pembelajaran aktif & menyenangkan.", "Mengembangkan pengetahuan dasar & life skill.", "Meningkatkan kepercayaan diri, kreativitas, dan kerja sama anak.", "Mendukung pencapaian SDGs 4 (Pendidikan Berkualitas)."];
  const konsepMetode = ["Teori Konstruktivisme", "Learning by doing", "Komunikasi dua arah (kakak pendamping)", "Kegiatan bermain, berdiskusi, praktik langsung, dan refleksi menyenangkan"];
  const aktivitasFunLearning = [{
    bidang: "Matematika",
    detail: "Melatih cara menghitung penambahan dalam bentuk uang dengan metode pembelian atau belanja sesuai budget yang ditentukan."
  }, {
    bidang: "Bahasa Inggris",
    detail: "Mengenal basic English: Greeting, Introduction, kata Noun, Adjective, Verb, serta vocabulary baru."
  }, {
    bidang: "IPA",
    detail: "Mencocokkan gambar & memberi pengetahuan dasar tentang Rantai Makanan, Simbiosis, Organ Pernafasan, dan Bagian-Bagian Tumbuhan."
  }];
  const rangkaianProgram = [{
    tahap: "Pra-Kegiatan",
    items: ["Koordinasi & perizinan", "Survei & observasi", "Penyusunan materi & rencana kegiatan", "Persiapan alat & bahan", "Koordinasi konsumsi & logistik"]
  }, {
    tahap: "Pelaksanaan",
    items: ["Perkenalan & Ice Breaking", "Belajar & Aktivitas Edukatif", "Fun Learning (Matematika, Bahasa Inggris, IPA)", "Simulasi Belanja & Hitung Uang", "Creative Time: Pohon Harapan", "Sesi berbagi", "Penutupan & foto bersama"]
  }, {
    tahap: "Pasca-Kegiatan",
    items: ["Evaluasi kegiatan", "Dokumentasi & publikasi", "Laporan pertanggungjawaban", "Menyusun konten seputar panti untuk keberlanjutan"]
  }];
  const rincianAnggaran = [{
    item: "Kesekretariatan (Print 45 Lembar)",
    biaya: "Rp0"
  }, {
    item: "Konsumsi",
    biaya: "Rp560.000"
  }, {
    item: "Perlengkapan",
    biaya: "Rp157.500"
  }, {
    item: "Total Estimasi Biaya",
    biaya: "Rp717.500"
  }, {
    item: "Sisa Estimasi (dari iuran 7 orang: Rp805.000)",
    biaya: "Rp115.000"
  }];
  const hasilDiharapkan = ["Anak lebih percaya diri, aktif, dan berani berekspresi.", "Pemahaman dasar akademik & life skill meningkat.", "Hubungan emosional positif antara kakak pendamping & anak.", "Kreativitas, kerja sama, dan rasa ingin tahu berkembang.", "Terciptanya pengalaman belajar yang menyenangkan & bermakna."];
  const keberlanjutanProgram = ["Membuat konten seputar kegiatan & profil panti asuhan (lokasi, kegiatan, kebutuhan, cerita inspiratif).", "Mempublikasikan konten di media sosial & platform digital agar kelompok/mahasiswa lain dapat memilih panti yang sama.", "Membuka peluang bantuan & kolaborasi yang lebih besar melalui informasi lokasi dan kondisi panti."];
  const anggotaInfografis = [{
    no: 1,
    nama: "Juan Matthew Ciputra",
    nim: "20266122004"
  }, {
    no: 2,
    nama: "Nelsen Aprilian Chandra",
    nim: "20266122005"
  }, {
    no: 3,
    nama: "Nessa Seluna",
    nim: "20266122006"
  }, {
    no: 4,
    nama: "Samuel",
    nim: "20266122008"
  }, {
    no: 5,
    nama: "Sheril Parisya Irawan",
    nim: "20266122012"
  }, {
    no: 6,
    nama: "Stella Juliana",
    nim: "20266122016"
  }, {
    no: 7,
    nama: "Veronica Benga Kosa",
    nim: "20266122017"
  }];
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("main", {
    className: "info-main"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("style", null, `
        .info-main {
          min-height: 100vh;
          background-color: #121212;
          color: #F3F4F6;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          padding: 2.5rem 1.25rem 4.5rem;
        }
        .info-container {
          max-width: 980px;
          margin: 0 auto;
        }
        .info-back-wrap {
          margin-bottom: 1.5rem;
        }
        .info-back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          color: #D1D5DB;
          text-decoration: none;
          font-size: 0.9rem;
          padding: 0.45rem 0.85rem;
          border-radius: 8px;
          border: 1px solid #2A2A2A;
          background-color: #1A1A1A;
        }
        .info-card {
          background-color: #1A1A1A;
          border: 1px solid #2E2E2E;
          border-radius: 18px;
          padding: 1.85rem;
          margin-bottom: 2rem;
          box-shadow: 7px 7px 0px #090909;
        }
        .info-card--last {
          margin-bottom: 0;
        }
        .info-badge {
          display: inline-block;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #E9D5FF;
          background-color: rgba(139, 92, 246, 0.16);
          border: 1px solid rgba(196, 181, 253, 0.25);
          padding: 0.28rem 0.65rem;
          border-radius: 999px;
          margin-bottom: 0.7rem;
        }
        .info-header {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 0.6rem;
        }
        .info-title {
          margin: 0;
          font-size: clamp(1.3rem, 3vw, 1.8rem);
          font-weight: 700;
          color: #FFFFFF;
        }
        .info-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.55rem;
        }
        .info-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.44rem 0.88rem;
          border-radius: 999px;
          background-color: #3B263E;
          border: 1px solid #5B3A61;
          color: #F5D0FE;
          font-size: 0.82rem;
          font-weight: 600;
          text-decoration: none;
        }
        .info-btn--secondary {
          background-color: #242424;
          border-color: #3A3A3A;
          color: #E5E7EB;
        }
        .info-subtitle {
          margin: 0 0 1.35rem 0;
          font-size: 0.92rem;
          color: #B3B3B3;
          line-height: 1.55;
        }
        .info-viewer {
          width: 100%;
          height: 82vh;
          min-height: 540px;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid #2E2E2E;
          background-color: #0D0D0D;
        }
        .info-viewer iframe,
        .info-viewer object {
          width: 100%;
          height: 100%;
          border: 0;
          display: block;
        }
        .info-fallback {
          padding: 1.5rem;
          text-align: center;
          color: #D1D5DB;
          font-size: 0.9rem;
        }
        .info-fallback a {
          color: #E9D5FF;
          font-weight: 600;
          text-decoration: underline;
        }
        .info-section-title {
          margin: 0 0 0.9rem 0;
          font-size: 1.2rem;
          font-weight: 700;
          color: #FFFFFF;
        }
        .info-grid-2 {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .info-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 1rem;
        }
        .info-subcard {
          background-color: #151515;
          border: 1px solid #2C2C2C;
          border-radius: 12px;
          padding: 1rem 1.1rem;
        }
        .info-subcard-title {
          margin: 0 0 0.45rem 0;
          font-size: 0.98rem;
          font-weight: 700;
          color: #E9D5FF;
        }
        .info-list {
          margin: 0;
          padding-left: 1.15rem;
          color: #D1D5DB;
          font-size: 0.88rem;
          line-height: 1.55;
        }
        .info-list li {
          margin-bottom: 0.35rem;
        }
        .info-table-wrap {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
        .info-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          min-width: 420px;
        }
        .info-table th {
          padding: 0.75rem 0.85rem;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #E9D5FF;
          background-color: #261E2B;
          border-bottom: 1px solid #3A3240;
        }
        .info-table td {
          padding: 0.75rem 0.85rem;
          font-size: 0.88rem;
          color: #D1D5DB;
          border-bottom: 1px solid #2A2A2A;
        }

        @media (max-width: 768px) {
          .info-grid-3 {
            grid-template-columns: minmax(0, 1fr);
          }
        }

        @media (max-width: 640px) {
          .info-main {
            padding: 1.25rem 0.85rem 3rem;
          }
          .info-back-wrap {
            margin-bottom: 1rem;
          }
          .info-back-link {
            font-size: 0.82rem;
            padding: 0.38rem 0.7rem;
          }
          .info-card {
            padding: 1.1rem;
            border-radius: 14px;
            margin-bottom: 1.25rem;
            box-shadow: 4px 4px 0px #090909;
          }
          .info-title {
            font-size: 1.15rem;
          }
          .info-btn {
            font-size: 0.76rem;
            padding: 0.36rem 0.72rem;
          }
          .info-subtitle {
            font-size: 0.8rem;
            margin-bottom: 1rem;
          }
          .info-viewer {
            height: 62vh;
            min-height: 360px;
            border-radius: 10px;
          }
          .info-grid-2 {
            grid-template-columns: minmax(0, 1fr);
            gap: 0.75rem;
          }
          .info-subcard {
            padding: 0.85rem;
            border-radius: 10px;
          }
          .info-section-title {
            font-size: 1.02rem;
          }
          .info-list {
            font-size: 0.8rem;
          }
          .info-table th,
          .info-table td {
            padding: 0.6rem 0.65rem;
            font-size: 0.78rem;
          }
        }
      `), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-container"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-back-wrap"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(gatsby__WEBPACK_IMPORTED_MODULE_1__.Link, {
    className: "info-back-link",
    to: "/"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "\u2190"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "Kembali ke Portofolio"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: "info-card"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-badge"
  }, ringkasanProgram.lembaga), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-header"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h1", {
    className: "info-title"
  }, "Infografis: ", ringkasanProgram.judul), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-actions"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("a", {
    href: pdfUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "info-btn"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "Buka PDF"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "\u2197")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("a", {
    href: pdfUrl,
    download: true,
    className: "info-btn info-btn--secondary"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "Unduh PDF")))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: "info-subtitle"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("strong", null, "Tema: ", ringkasanProgram.tema), " \u2014", " ", ringkasanProgram.subjudul), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-viewer"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("object", {
    data: pdfUrl,
    type: "application/pdf",
    title: "INFOGRAFIS"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("iframe", {
    src: pdfUrl,
    title: "INFOGRAFIS FIX KELOMPOK 7"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-fallback"
  }, "PDF tidak dapat ditampilkan langsung di layar ini.", " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("a", {
    href: pdfUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Klik di sini untuk membuka file PDF infografis"), ".")))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: "info-card"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", {
    className: "info-section-title"
  }, "Latar Belakang, Tujuan & Konsep Metode"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-grid-3"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-subcard"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    className: "info-subcard-title"
  }, "Latar Belakang"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("ul", {
    className: "info-list"
  }, latarBelakang.map((item, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("li", {
    key: idx
  }, item)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-subcard"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    className: "info-subcard-title"
  }, "Tujuan Program"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("ul", {
    className: "info-list"
  }, tujuanProgram.map((item, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("li", {
    key: idx
  }, item)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-subcard"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    className: "info-subcard-title"
  }, "Konsep & Metode"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("ul", {
    className: "info-list"
  }, konsepMetode.map((item, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("li", {
    key: idx
  }, item)))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: "info-card"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", {
    className: "info-section-title"
  }, "Aktivitas Fun Learning & Rangkaian Program"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-grid-2",
    style: {
      marginBottom: "1rem"
    }
  }, aktivitasFunLearning.map((act, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    key: idx,
    className: "info-subcard"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    className: "info-subcard-title"
  }, act.bidang), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    style: {
      margin: 0,
      fontSize: "0.86rem",
      color: "#D1D5DB",
      lineHeight: 1.55
    }
  }, act.detail)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-grid-3"
  }, rangkaianProgram.map((stage, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    key: idx,
    className: "info-subcard"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    className: "info-subcard-title"
  }, stage.tahap), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("ul", {
    className: "info-list"
  }, stage.items.map((step, sIdx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("li", {
    key: sIdx
  }, step))))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: "info-card"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", {
    className: "info-section-title"
  }, "Anggaran, Hasil Diharapkan & Keberlanjutan"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-grid-2",
    style: {
      marginBottom: "1rem"
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-subcard"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    className: "info-subcard-title"
  }, "Rincian Anggaran Biaya"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-table-wrap"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("table", {
    className: "info-table"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("thead", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", null, "Komponen"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", null, "Nominal"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tbody", null, rincianAnggaran.map((row, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", {
    key: idx
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", null, row.item), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", {
    style: {
      fontWeight: idx >= 3 ? 700 : 400,
      color: idx >= 3 ? "#FFFFFF" : "#D1D5DB"
    }
  }, row.biaya))))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-subcard"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    className: "info-subcard-title"
  }, "Hasil yang Diharapkan"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("ul", {
    className: "info-list"
  }, hasilDiharapkan.map((res, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("li", {
    key: idx
  }, res))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-subcard"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h3", {
    className: "info-subcard-title"
  }, "Keberlanjutan Program"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("ul", {
    className: "info-list"
  }, keberlanjutanProgram.map((item, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("li", {
    key: idx
  }, item))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: "info-card info-card--last"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", {
    className: "info-section-title"
  }, "Anggota Kelompok 7"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "info-table-wrap"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("table", {
    className: "info-table"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("thead", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", {
    style: {
      width: "64px"
    }
  }, "No."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", null, "Nama Anggota"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", null, "NIM"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tbody", null, anggotaInfografis.map(m => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", {
    key: m.no
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", null, m.no), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", {
    style: {
      color: "#FFFFFF",
      fontWeight: 600
    }
  }, m.nama), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", {
    style: {
      fontVariantNumeric: "tabular-nums"
    }
  }, m.nim)))))))));
}

/***/ })

};
;
//# sourceMappingURL=component---src-pages-infografis-js.js.map
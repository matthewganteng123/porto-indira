"use strict";
exports.id = "component---src-pages-dokumentasi-js";
exports.ids = ["component---src-pages-dokumentasi-js"];
exports.modules = {

/***/ "./src/pages/dokumentasi.js?export=default":
/*!*************************************************!*\
  !*** ./src/pages/dokumentasi.js?export=default ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ DokumentasiPage)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var gatsby__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! gatsby */ "./.cache/gatsby-browser-entry.js");


function DokumentasiPage() {
  const komitmenKelompok = "Komitmen kepemimpinan kelompok: cerdas, berinisiatif, bertanggung jawab, dapat dipercaya, jujur, rela berkorban, serta dicintai & mencintai kelompoknya.";
  const anggotaKelompok = [{
    no: 1,
    nama: "Nelsen Aprilian Chandra",
    nim: "20266122005",
    peran: "Ketua Pelaksana & Mentor Kelompok IPA",
    highlight: false
  }, {
    no: 2,
    nama: "Sheril Parisya Irawan",
    nim: "20266122012",
    peran: "Sekretaris & Mentor Bahasa Inggris",
    highlight: false
  }, {
    no: 3,
    nama: "Stella Juliana",
    nim: "20266122016",
    peran: "Bendahara & Mentor Matematika",
    highlight: false
  }, {
    no: 4,
    nama: "Juan Matthew Ciputra",
    nim: "20266122004",
    peran: "Divisi Acara & Mentor Bahasa Inggris",
    highlight: false
  }, {
    no: 5,
    nama: "Veronica Benga Kosa (Saya)",
    nim: "20266122017",
    peran: "Divisi Acara & Mentor Kelompok IPA",
    highlight: true
  }, {
    no: 6,
    nama: "Nessa Seluna",
    nim: "20266122006",
    peran: "Divisi Konsumsi & Mentor Matematika",
    highlight: false
  }, {
    no: 7,
    nama: "Samuel",
    nim: "20266122008",
    peran: "Divisi Dokumentasi",
    highlight: false
  }];
  const videoDokumentasi = {
    judul: "Video Dokumentasi Proyek",
    youtubeWatchUrl: "https://youtu.be/iqQxE0a-ED4",
    youtubeEmbedUrl: "https://www.youtube.com/embed/iqQxE0a-ED4"
  };
  const gdriveDokumentasiUrl = "https://drive.google.com";
  const dokumenKarya = [{
    src: "/images/dokumentasi/foto-1.jpg",
    alt: "Foto bersama Kelompok 7 dan 17 anak Yayasan Rumah Anugrah",
    caption: "Foto bersama Kelompok 7 & 17 anak Yayasan Rumah Anugrah"
  }, {
    src: "/images/dokumentasi/foto-2.jpg",
    alt: "Tim lengkap Kelompok 7 Universitas Matana",
    caption: "Tim lengkap Kelompok 7 Universitas Matana"
  }, {
    src: "/images/dokumentasi/foto-3.jpg",
    alt: "Kebersamaan di sela sesi Fun Learning",
    caption: "Kebersamaan di sela sesi Fun Learning"
  }, {
    src: "/images/dokumentasi/foto-4.jpg",
    alt: "Pohon Harapan penuh impian dan doa anak-anak",
    caption: "Pohon Harapan penuh impian & doa anak-anak"
  }];
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("main", {
    className: "doc-main"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("style", null, `
        .doc-main {
          min-height: 100vh;
          background-color: #121212;
          color: #F3F4F6;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          padding: 2.5rem 1.25rem 4.5rem;
        }
        .doc-container {
          max-width: 980px;
          margin: 0 auto;
        }
        .doc-back-wrap {
          margin-bottom: 1.5rem;
        }
        .doc-back-link {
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
        .doc-card {
          background-color: #1A1A1A;
          border: 1px solid #2E2E2E;
          border-radius: 18px;
          padding: 1.85rem;
          margin-bottom: 2rem;
          box-shadow: 7px 7px 0px #090909;
        }
        .doc-card--last {
          margin-bottom: 0;
        }
        .doc-title {
          margin: 0 0 0.45rem 0;
          font-size: clamp(1.3rem, 3vw, 1.75rem);
          font-weight: 700;
          color: #FFFFFF;
        }
        .doc-subtitle {
          margin: 0 0 1.35rem 0;
          font-size: 0.9rem;
          color: #B3B3B3;
          line-height: 1.5;
        }
        .doc-table-wrap {
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
        .doc-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          min-width: 580px;
        }
        .doc-table th {
          padding: 0.8rem 0.9rem;
          font-size: 0.74rem;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #E9D5FF;
          background-color: #261E2B;
          border-bottom: 1px solid #3A3240;
        }
        .doc-table td {
          padding: 0.85rem 0.9rem;
          font-size: 0.9rem;
          color: #D1D5DB;
          border-bottom: 1px solid #2A2A2A;
        }
        .doc-table tr.is-highlight td {
          background-color: rgba(139, 92, 246, 0.14);
          color: #FFFFFF;
          font-weight: 700;
        }
        .doc-video-header {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.65rem;
          margin-bottom: 1.15rem;
        }
        .doc-yt-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.42rem 0.85rem;
          border-radius: 999px;
          background-color: #3B263E;
          border: 1px solid #5B3A61;
          color: #F5D0FE;
          font-size: 0.82rem;
          font-weight: 600;
          text-decoration: none;
        }
        .doc-video-box {
          position: relative;
          width: 100%;
          padding-bottom: 56.25%;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid #2E2E2E;
          background-color: #0D0D0D;
          margin-bottom: 0.8rem;
        }
        .doc-video-box iframe {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          border: 0;
        }
        .doc-link-text {
          margin: 0;
          font-size: 0.85rem;
          color: #B3B3B3;
          word-break: break-all;
        }
        .doc-link-text a {
          color: #E9D5FF;
          text-decoration: underline;
        }
        .doc-gallery {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }
        .doc-figure {
          margin: 0;
          background-color: #151515;
          border: 1px solid #2C2C2C;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 4px 4px 0px #090909;
          display: flex;
          flex-direction: column;
        }
        .doc-thumb {
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background-color: #222222;
        }
        .doc-thumb img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .doc-caption {
          padding: 0.75rem 0.85rem;
          font-size: 0.84rem;
          font-weight: 600;
          color: #F3F4F6;
          line-height: 1.38;
        }
        .doc-more {
          margin: 1.25rem 0 0 0;
          font-size: 0.9rem;
          color: #D1D5DB;
        }
        .doc-more a {
          color: #E9D5FF;
          font-weight: 600;
          text-decoration: underline;
        }

        @media (max-width: 640px) {
          .doc-main {
            padding: 1.25rem 0.85rem 3rem;
          }
          .doc-back-wrap {
            margin-bottom: 1rem;
          }
          .doc-back-link {
            font-size: 0.82rem;
            padding: 0.38rem 0.7rem;
          }
          .doc-card {
            padding: 1.1rem;
            border-radius: 14px;
            margin-bottom: 1.25rem;
            box-shadow: 4px 4px 0px #090909;
          }
          .doc-title {
            font-size: 1.15rem;
          }
          .doc-subtitle {
            font-size: 0.8rem;
            margin-bottom: 1rem;
          }
          .doc-table {
            min-width: 500px;
          }
          .doc-table th {
            padding: 0.6rem 0.65rem;
            font-size: 0.68rem;
          }
          .doc-table td {
            padding: 0.65rem 0.65rem;
            font-size: 0.8rem;
          }
          .doc-video-header {
            margin-bottom: 0.85rem;
          }
          .doc-yt-btn {
            font-size: 0.76rem;
            padding: 0.35rem 0.7rem;
          }
          .doc-video-box {
            border-radius: 10px;
            margin-bottom: 0.65rem;
          }
          .doc-link-text {
            font-size: 0.78rem;
          }
          .doc-gallery {
            gap: 0.65rem;
          }
          .doc-figure {
            border-radius: 10px;
            box-shadow: 2px 2px 0px #090909;
          }
          .doc-caption {
            padding: 0.55rem 0.65rem;
            font-size: 0.74rem;
            line-height: 1.32;
          }
          .doc-more {
            margin-top: 0.95rem;
            font-size: 0.82rem;
          }
        }
      `), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "doc-container"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "doc-back-wrap"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement(gatsby__WEBPACK_IMPORTED_MODULE_1__.Link, {
    to: "/",
    className: "doc-back-link"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "\u2190"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "Kembali ke Portofolio"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: "doc-card"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h1", {
    className: "doc-title"
  }, "Daftar Anggota Kelompok 7 & Pembagian Tugas"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: "doc-subtitle"
  }, komitmenKelompok), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "doc-table-wrap"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("table", {
    className: "doc-table"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("thead", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", {
    style: {
      width: "56px"
    }
  }, "NO"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", null, "NAMA ANGGOTA"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", null, "NIM"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("th", null, "DIVISI & PERAN LAPANGAN"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tbody", null, anggotaKelompok.map(row => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("tr", {
    key: row.no,
    className: row.highlight ? "is-highlight" : undefined
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", null, row.no), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", {
    style: {
      color: "#FFFFFF",
      fontWeight: 700
    }
  }, row.nama), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", {
    style: {
      fontVariantNumeric: "tabular-nums"
    }
  }, row.nim), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("td", null, row.peran))))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: "doc-card"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "doc-video-header"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", {
    className: "doc-title",
    style: {
      margin: 0
    }
  }, videoDokumentasi.judul), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("a", {
    href: videoDokumentasi.youtubeWatchUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "doc-yt-btn"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "Buka di YouTube"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("span", null, "\u2197"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "doc-video-box"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("iframe", {
    src: videoDokumentasi.youtubeEmbedUrl,
    title: videoDokumentasi.judul,
    allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
    allowFullScreen: true
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: "doc-link-text"
  }, "Link publik:", " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("a", {
    href: videoDokumentasi.youtubeWatchUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, videoDokumentasi.youtubeWatchUrl))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("section", {
    className: "doc-card doc-card--last"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("h2", {
    className: "doc-title"
  }, "Dokumen Karya & Kebersamaan Kelompok"), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: "doc-subtitle"
  }, "Momen bersama anak-anak Yayasan Rumah Anugrah & karya Pohon Harapan."), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "doc-gallery"
  }, dokumenKarya.map((item, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("figure", {
    key: idx,
    className: "doc-figure"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("div", {
    className: "doc-thumb"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("img", {
    src: item.src,
    alt: item.alt
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("figcaption", {
    className: "doc-caption"
  }, item.caption)))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("p", {
    className: "doc-more"
  }, "Lihat selengkapnya", " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default().createElement("a", {
    href: gdriveDokumentasiUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, "klik disini")))));
}

/***/ })

};
;
//# sourceMappingURL=component---src-pages-dokumentasi-js.js.map
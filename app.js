"use strict";

/* Data statis kartu unduh — checksum & URL dipertahankan persis dari situs lama. */
var DOWNLOADS = {
  "Star Ocean - Second Evolution": {
    version: "v1",
    platform: "PSP (USA, ULUS10375)",
    size: "7,47 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/star-ocean-v1/StarOcean_Indonesia_v1.xdelta",
    md5Patch: "ccf5adca0880fc1a4951560f71cbcdef",
    crc32: "9e8c0db6",
    md5Iso: "b5a7e82a0d01786b905a870a8d512b64",
    extraNote: "Catatan jujur: teks yang menyatu di gambar (25 gambar kecil) dan subtitle film masih bahasa Inggris pada v1."
  },
  "Persona 3 Portable": {
    version: "v3",
    platform: "PSP (USA, ULUS10512)",
    size: "10,35 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/persona3-v3/Persona3Portable_Indonesia_v3.xdelta",
    md5Patch: "7eb6441facdd771eaca65707bfc732cf",
    crc32: "eba1cdda",
    md5Iso: "72c194c04fbd2657acb418413c0de873",
    extraNote: "Patch hanya cocok untuk ISO asli dengan MD5 di atas."
  }
};

var META = {
  "Crimson Gem Saga": { cover: "assets/crimson-gem-saga.jpg", platform: "PSP (USA, ULUS10400)", version: "v9", testInfo: "Terverifikasi statis; uji main belum tercatat." },
  "Persona 3 Portable": { cover: "assets/persona-3-portable.jpg", platform: "PSP (USA, ULUS10512)", version: "v3", testInfo: "Lolos uji main 6/6 modul (boot, menu, dialog, font, overflow, save/load)." },
  "Mystic Chronicles": { cover: "assets/mystic-chronicles.jpg", platform: "PSP (USA, NPUH10189)", version: "v4", testInfo: "Menunggu uji main." },
  "Brandish - The Dark Revenant": { cover: "assets/brandish-the-dark-revenant.jpg", platform: "PSP (USA)", version: "v7", testInfo: "Menunggu uji boot." },
  "Star Ocean - Second Evolution": { cover: "assets/star-ocean-second-evolution.jpg", platform: "PSP (USA, ULUS10375)", version: "v1", testInfo: "Lolos uji main 6/6 modul; gerbang distribusi 7/7." },
  "Lunar - Silver Star Harmony": { cover: "assets/lunar-silver-star-harmony.jpg", platform: "PSP (USA, ULUS10482)", version: "—", testInfo: "Belum masuk tahap uji; dialog massal berjalan." }
};

/* Cadangan bila stats.json gagal dimuat (angka sama dengan stats.json terakhir). */
var FALLBACK = {
  updatedAt: "2026-12-04 04:33 WIT",
  games: [
    { name: "Crimson Gem Saga", pct: 100, translated: 6083, total: 6083, final: 6083, status: "testing", statusLabel: "Menunggu uji main", note: "Patch v9 terverifikasi statis; uji main belum tercatat." },
    { name: "Persona 3 Portable", pct: 100, translated: 116365, total: 116365, final: 116365, status: "ready", statusLabel: "Siap unduh", note: "Patch v3 lolos uji main; unduh di kartu atas." },
    { name: "Mystic Chronicles", pct: 100, translated: 18230, total: 18230, final: 10544, status: "testing", statusLabel: "Menunggu uji main", note: "Teks patch v4 lengkap; sinkronisasi data Patch ID 59% (dijeda)." },
    { name: "Brandish - The Dark Revenant", pct: 100, translated: 2429, total: 2429, final: 2429, status: "testing", statusLabel: "Menunggu uji main", note: "Patch v7: 2.429 string terverifikasi; menunggu uji boot." },
    { name: "Star Ocean - Second Evolution", pct: 100, translated: 131530, total: 131530, final: 131530, status: "ready", statusLabel: "Siap unduh", note: "Patch v1 lolos uji main; unduh di kartu atas." },
    { name: "Lunar - Silver Star Harmony", pct: 19, translated: 2556, total: 13614, final: 1611, status: "working", statusLabel: "Sedang diterjemahkan", note: "Dialog massal berjalan; 945 baris Draft menunggu finalisasi segmen." }
  ]
};

function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function fmt(n) { return n == null ? "—" : Number(n).toLocaleString("id-ID"); }

function badge(status, label) {
  var b = el("span", "badge " + status);
  b.appendChild(el("span", "pulse"));
  b.appendChild(document.createTextNode(label));
  return b;
}

function checksumBlock(d) {
  var det = el("details", "checksum");
  det.appendChild(el("summary", null, "Detail checksum & kompatibilitas"));
  var dl = el("dl");
  var rows = [
    ["Ukuran patch", d.size, false],
    ["MD5 patch", d.md5Patch, true],
    ["CRC32 ISO hasil patch", d.crc32, true],
    ["MD5 ISO asli yang dibutuhkan", d.md5Iso, true]
  ];
  rows.forEach(function (r) {
    dl.appendChild(el("dt", null, r[0]));
    var dd = el("dd");
    dd.appendChild(el("code", null, r[1]));
    if (r[2]) {
      var btn = el("button", "copy-btn", "Salin");
      btn.type = "button";
      btn.addEventListener("click", function () {
        var done = function () { btn.textContent = "Tersalin"; setTimeout(function () { btn.textContent = "Salin"; }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(r[1]).then(done, done);
        } else { done(); }
      });
      dd.appendChild(btn);
    }
    dl.appendChild(dd);
  });
  det.appendChild(dl);
  var p = el("p", "small", "Patch hanya cocok untuk ISO asli dengan MD5 di atas. Periksa CRC32 file hasil patch sebelum bermain.");
  det.appendChild(p);
  return det;
}

function gameCard(g, withDownload) {
  var meta = META[g.name] || {};
  var card = el("article", "game-card");

  var cw = el("div", "cover-wrap");
  if (meta.cover) {
    var img = el("img");
    img.src = meta.cover;
    img.alt = "Sampul " + g.name;
    img.loading = "lazy";
    img.addEventListener("error", function () {
      cw.textContent = "";
      cw.appendChild(el("div", "cover-fallback", g.name));
      var bb = el("div", "cover-badge"); bb.appendChild(badge(g.status, g.statusLabel)); cw.appendChild(bb);
    });
    cw.appendChild(img);
  } else {
    cw.appendChild(el("div", "cover-fallback", g.name));
  }
  var cb = el("div", "cover-badge");
  cb.appendChild(badge(g.status, g.statusLabel));
  cw.appendChild(cb);
  card.appendChild(cw);

  var body = el("div", "card-body");
  body.appendChild(el("h3", null, g.name));

  var ml = el("div", "meta-line");
  ml.appendChild(el("span", null, meta.platform || "PSP"));
  var vspan = el("span", "dot", "Patch " + (meta.version || "—"));
  ml.appendChild(vspan);
  body.appendChild(ml);

  var pr = el("div", "progress-row");
  pr.appendChild(el("span", null, "Kemajuan terjemahan"));
  pr.appendChild(el("span", "pct", g.pct + "%"));
  body.appendChild(pr);

  var bar = el("div", "bar");
  bar.setAttribute("role", "progressbar");
  bar.setAttribute("aria-valuenow", String(g.pct));
  bar.setAttribute("aria-valuemin", "0");
  bar.setAttribute("aria-valuemax", "100");
  bar.setAttribute("aria-label", "Kemajuan " + g.name);
  var fill = el("div", "bar-fill " + g.status);
  bar.appendChild(fill);
  body.appendChild(bar);
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { fill.style.width = g.pct + "%"; });
  });

  var counts = fmt(g.translated) + " dari " + fmt(g.total) + " baris terjemah";
  if (g.final != null) counts += " · Final " + fmt(g.final);
  body.appendChild(el("div", "counts", counts));
  if (meta.testInfo) body.appendChild(el("div", "note", "Pengujian: " + meta.testInfo));
  if (g.note) body.appendChild(el("div", "note", g.note));

  var actions = el("div", "card-actions");
  var d = DOWNLOADS[g.name];
  if (withDownload && g.status === "ready" && d) {
    var a = el("a", "btn primary", "Unduh patch xdelta");
    a.href = d.url;
    actions.appendChild(a);
    actions.appendChild(checksumBlock(d));
    if (d.extraNote) actions.appendChild(el("p", "small", d.extraNote));
  }
  body.appendChild(actions);
  card.appendChild(body);
  return card;
}

var state = { games: [], query: "", filter: "all" };

function matches(g) {
  if (state.filter !== "all" && g.status !== state.filter) return false;
  if (state.query && g.name.toLowerCase().indexOf(state.query) === -1) return false;
  return true;
}

function renderProgress() {
  var grid = document.getElementById("progress-grid");
  var empty = document.getElementById("progress-empty");
  grid.textContent = "";
  var list = state.games.filter(matches);
  list.forEach(function (g) { grid.appendChild(gameCard(g, false)); });
  empty.hidden = list.length > 0;
}

function renderDownloads() {
  var grid = document.getElementById("download-grid");
  grid.textContent = "";
  state.games.filter(function (g) { return g.status === "ready"; })
    .forEach(function (g) { grid.appendChild(gameCard(g, true)); });
}

function renderOverall(data) {
  if (!document.getElementById("ov-games")) return;
  var games = data.games;
  var ready = games.filter(function (g) { return g.status === "ready"; }).length;
  var translated = 0, total = 0;
  games.forEach(function (g) {
    if (g.translated != null) translated += g.translated;
    if (g.total != null) total += g.total;
  });
  var pct = total > 0 ? Math.round((translated / total) * 100) : 0;
  document.getElementById("ov-games").textContent = String(games.length);
  document.getElementById("ov-ready").textContent = String(ready);
  document.getElementById("ov-rows").textContent = fmt(translated);
  document.getElementById("ov-pct").textContent = pct + "%";
  document.getElementById("stats-updated").textContent =
    "Statistik nyata dari Patch ID · diperbarui " + data.updatedAt + ".";
}

function showError(msg) {
  var box = document.getElementById("stats-error");
  box.hidden = false;
  box.textContent = "";
  box.appendChild(el("p", null, msg));
  var btn = el("button", "btn small", "Coba lagi");
  btn.type = "button";
  btn.addEventListener("click", function () { location.reload(); });
  box.appendChild(btn);
}

function init(data, fromFallback) {
  state.games = data.games;
  document.getElementById("stats-loading").hidden = true;
  renderOverall(data);
  renderDownloads();
  renderProgress();
  if (fromFallback) {
    showError("Statistik terbaru gagal dimuat; menampilkan data terakhir yang tersimpan.");
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("main-nav");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") nav.classList.remove("open");
  });

  var search = document.getElementById("game-search");
  search.addEventListener("input", function () {
    state.query = search.value.trim().toLowerCase();
    renderProgress();
  });

  var chips = document.querySelectorAll(".chip[data-filter]");
  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
      chip.setAttribute("aria-pressed", "true");
      state.filter = chip.getAttribute("data-filter");
      renderProgress();
    });
  });

  fetch("stats.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (data) { init(data, false); })
    .catch(function () { init(FALLBACK, true); });
});

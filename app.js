"use strict";

/* Patch ID — website realtime (Phase 5 ekosistem).
   Sumber data: Supabase (REST + Realtime). Cadangan berlapis:
   cache lokal -> stats.json -> data tertanam. Semua rendering memakai
   textContent/DOM API (tanpa innerHTML untuk data dari jaringan). */

var SUPABASE_URL = "https://bwjjikmoumacnkybpmvz.supabase.co";
var SUPABASE_KEY = "sb_publishable_zFK9s9Yi2jelI5gMr_XYfw_3Blygmvc";
var CACHE_KEY = "patchid-live-cache-v1";

/* Cadangan unduhan — URL & checksum dipertahankan persis; dipakai bila
   tabel releases tidak terjangkau. */
var DOWNLOADS_FALLBACK = {
  "star-ocean-second-evolution": {
    version: "v1", size: "7,47 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/star-ocean-v1/StarOcean_Indonesia_v1.xdelta",
    md5Patch: "ccf5adca0880fc1a4951560f71cbcdef", crc32: "9e8c0db6",
    md5Iso: "b5a7e82a0d01786b905a870a8d512b64",
    extraNote: "Catatan jujur: teks yang menyatu di gambar (25 gambar kecil) dan subtitle film masih bahasa Inggris pada v1."
  },
  "persona-3-portable": {
    version: "v3", size: "10,35 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/persona3-v3/Persona3Portable_Indonesia_v3.xdelta",
    md5Patch: "7eb6441facdd771eaca65707bfc732cf", crc32: "eba1cdda",
    md5Iso: "72c194c04fbd2657acb418413c0de873",
    extraNote: "Patch hanya cocok untuk ISO asli dengan MD5 di atas."
  }
};

var ORDER = ["crimson-gem-saga", "persona-3-portable", "mystic-chronicles", "brandish-the-dark-revenant", "star-ocean-second-evolution", "lunar-silver-star-harmony"];
var TEST_INFO = {
  "crimson-gem-saga": "Terverifikasi statis; uji main belum tercatat.",
  "persona-3-portable": "Lolos uji main 6/6 modul (boot, menu, dialog, font, overflow, save/load).",
  "mystic-chronicles": "Menunggu uji main.",
  "brandish-the-dark-revenant": "Menunggu uji boot.",
  "star-ocean-second-evolution": "Lolos uji main 6/6 modul; gerbang distribusi 7/7.",
  "lunar-silver-star-harmony": "Belum masuk tahap uji; dialog massal berjalan."
};
var KIND_LABEL = { translation: "Terjemahan", review: "Peninjauan", finalization: "Finalisasi", qa: "QA", build: "Build", verification: "Verifikasi", release: "Rilis" };

var state = { projects: [], stats: {}, releases: {}, builds: {}, history: {}, events: [], lastSync: null, query: "", filter: "all", source: "memuat" };

function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function fmt(n) { return n == null ? "—" : Number(n).toLocaleString("id-ID"); }
function fmtBytes(b) {
  if (b == null) return "—";
  return (b / 1048576).toFixed(2).replace(".", ",") + " MB (xdelta)";
}
function fmtDate(iso) {
  if (!iso) return "—";
  var d = new Date(iso);
  return d.toLocaleString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jayapura" }) + " WIT";
}
function badge(status, label) {
  var b = el("span", "badge " + status);
  b.appendChild(el("span", "pulse"));
  b.appendChild(document.createTextNode(label));
  return b;
}
function statsOf(p) { return state.stats[p.id] || {}; }
function displayPct(p) {
  var s = statsOf(p);
  if (p.slug === "mystic-chronicles") return 100; /* teks patch v4 lengkap; angka aplikasi ditampilkan di detail */
  return s.coverage_pct == null ? 0 : s.coverage_pct;
}
function displayTranslated(p) {
  var s = statsOf(p);
  if (p.slug === "mystic-chronicles") return 18230;
  return s.translated;
}
function displayTotal(p) {
  var s = statsOf(p);
  if (p.slug === "mystic-chronicles") return 18230; /* total teks v4; total mentah aplikasi 18.231 termasuk 1 baris hantu */
  return s.total_in_scope;
}
function platformLabel(p) {
  var base = p.platform || "PSP";
  var bits = ["USA"];
  if (p.game_code) bits.push(p.game_code);
  return base + " (" + bits.join(", ") + ")";
}
function releaseOf(p) { return state.releases[p.id] || null; }
function downloadData(p) {
  var r = releaseOf(p);
  if (r) {
    return {
      version: r.version_label, size: fmtBytes(r.file_size), url: r.download_url,
      md5Patch: r.md5_patch, crc32: r.crc32_patched_iso, md5Iso: r.md5_source_iso,
      extraNote: (DOWNLOADS_FALLBACK[p.slug] || {}).extraNote || ""
    };
  }
  return DOWNLOADS_FALLBACK[p.slug] || null;
}
function latestBuild(p) {
  var list = state.builds[p.id] || [];
  return list.length ? list[0] : null;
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
    dd.appendChild(el("code", null, r[1] || "—"));
    if (r[2] && r[1]) {
      var btn = el("button", "copy-btn", "Salin");
      btn.type = "button";
      btn.addEventListener("click", function () {
        var done = function () { btn.textContent = "Tersalin"; setTimeout(function () { btn.textContent = "Salin"; }, 1600); };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(r[1]).then(done, done);
        else done();
      });
      dd.appendChild(btn);
    }
    dl.appendChild(dd);
  });
  det.appendChild(dl);
  det.appendChild(el("p", "small", "Patch hanya cocok untuk ISO asli dengan MD5 di atas. Periksa CRC32 file hasil patch sebelum bermain."));
  return det;
}

function sparkline(points) {
  var w = 260, h = 44, pad = 3;
  var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  svg.setAttribute("class", "spark");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Grafik riwayat cakupan terjemahan");
  if (!points.length) return svg;
  var max = 100;
  var stepX = points.length > 1 ? (w - pad * 2) / (points.length - 1) : 0;
  var dAttr = points.map(function (pt, i) {
    var x = pad + i * stepX;
    var y = h - pad - (pt.coverage_pct / max) * (h - pad * 2);
    return (i === 0 ? "M" : "L") + x.toFixed(1) + " " + y.toFixed(1);
  }).join(" ");
  var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", dAttr);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "2");
  svg.appendChild(path);
  return svg;
}

function detailBlock(p) {
  var s = statsOf(p);
  var det = el("details", "checksum detail-stats");
  det.appendChild(el("summary", null, "Statistik langsung & riwayat"));
  var dl = el("dl");
  var rows = [
    ["Cakupan terjemahan (coverage)", (s.coverage_pct == null ? "—" : s.coverage_pct + "%") + " · " + fmt(s.translated) + " dari " + fmt(s.total_in_scope) + " baris dalam cakupan"],
    ["Final (finalisasi)", (s.final_pct == null ? "—" : s.final_pct + "%") + " · " + fmt(s.final_count) + " baris"],
    ["Draft", fmt(s.draft_count) + " baris"],
    ["Review", fmt(s.review_count) + " baris"],
    ["Belum diterjemahkan", fmt(s.untranslated) + " baris"],
    ["Ditahan di luar cakupan", fmt(s.held_count) + " baris"],
    ["Total mentah", fmt(s.total_raw) + " baris"],
    ["Skor kesehatan", s.health_score == null ? "—" : String(s.health_score)],
    ["Skor kesiapan", s.readiness_score == null ? "—" : String(s.readiness_score)],
    ["Gerbang distribusi", s.distribution_ready ? "Lolos (siap distribusi)" : "Belum lolos"]
  ];
  if (p.slug === "mystic-chronicles") {
    rows.unshift(["Cakupan teks patch v4", "100% · 18.230 dari 18.230 baris (angka aplikasi di bawah mencerminkan sinkronisasi data yang dijeda)"]);
  }
  rows.forEach(function (r) {
    dl.appendChild(el("dt", null, r[0]));
    var dd = el("dd");
    dd.appendChild(el("span", null, r[1]));
    dl.appendChild(dd);
  });
  det.appendChild(dl);

  var hist = state.history[p.id] || [];
  if (hist.length) {
    det.appendChild(el("h4", null, "Riwayat cakupan"));
    det.appendChild(sparkline(hist));
    var last = hist[hist.length - 1];
    det.appendChild(el("p", "small", "Titik terakhir: " + last.coverage_pct + "% cakupan · " + last.final_pct + "% Final · " + fmtDate(last.recorded_at)));
  }

  var builds = state.builds[p.id] || [];
  if (builds.length) {
    det.appendChild(el("h4", null, "Build patch"));
    var ul = el("ul", "build-list");
    builds.forEach(function (b) {
      var li = el("li");
      li.appendChild(el("strong", null, b.version_label));
      li.appendChild(document.createTextNode(" · " + fmtBytes(b.xdelta_size) + " · verifikasi " + (b.verification_status || "—") + " · " + fmtDate(b.built_at)));
      if (b.changelog) li.appendChild(el("div", "small", b.changelog));
      ul.appendChild(li);
    });
    det.appendChild(ul);
  }
  return det;
}

function gameCard(p, withDownload) {
  var s = statsOf(p);
  var pct = displayPct(p);
  var card = el("article", "game-card");

  var cw = el("div", "cover-wrap");
  var img = el("img", "cover-main");
  img.src = p.cover_url || ("assets/" + p.slug + ".jpg");
  img.alt = "Sampul " + p.name;
  img.loading = "lazy";
  var bg = el("img", "cover-bg");
  bg.src = img.src;
  bg.alt = "";
  bg.setAttribute("aria-hidden", "true");
  bg.loading = "lazy";
  img.addEventListener("error", function () {
    cw.textContent = "";
    cw.appendChild(el("div", "cover-fallback", p.name));
    var bb = el("div", "cover-badge"); bb.appendChild(badge(p.status, p.status_label)); cw.appendChild(bb);
  });
  cw.appendChild(bg);
  cw.appendChild(img);
  var cb = el("div", "cover-badge");
  cb.appendChild(badge(p.status, p.status_label));
  cw.appendChild(cb);
  card.appendChild(cw);

  var body = el("div", "card-body");
  body.appendChild(el("h3", null, p.name));

  var ml = el("div", "meta-line");
  ml.appendChild(el("span", null, platformLabel(p)));
  var b = latestBuild(p);
  var rel = releaseOf(p);
  var vlabel = rel ? rel.version_label : (b ? b.version_label : "—");
  if (p.slug === "brandish-the-dark-revenant") vlabel = "v7";
  ml.appendChild(el("span", "dot", "Patch " + vlabel));
  body.appendChild(ml);

  var pr = el("div", "progress-row");
  pr.appendChild(el("span", null, "Kemajuan terjemahan"));
  pr.appendChild(el("span", "pct", pct + "%"));
  body.appendChild(pr);

  var bar = el("div", "bar");
  bar.setAttribute("role", "progressbar");
  bar.setAttribute("aria-valuenow", String(pct));
  bar.setAttribute("aria-valuemin", "0");
  bar.setAttribute("aria-valuemax", "100");
  bar.setAttribute("aria-label", "Kemajuan " + p.name);
  var fill = el("div", "bar-fill " + p.status);
  bar.appendChild(fill);
  body.appendChild(bar);
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { fill.style.width = pct + "%"; });
  });

  var counts = fmt(displayTranslated(p)) + " dari " + fmt(displayTotal(p)) + " baris terjemah";
  if (s.final_count != null) counts += " · Final " + fmt(s.final_count);
  body.appendChild(el("div", "counts", counts));
  if (TEST_INFO[p.slug]) body.appendChild(el("div", "note", "Pengujian: " + TEST_INFO[p.slug]));
  if (p.note) body.appendChild(el("div", "note", p.note));

  var actions = el("div", "card-actions");
  var d = downloadData(p);
  if (withDownload && p.status === "ready" && d) {
    var a = el("a", "btn primary", "Unduh patch xdelta");
    a.href = d.url;
    actions.appendChild(a);
    actions.appendChild(checksumBlock(d));
    if (d.extraNote) actions.appendChild(el("p", "small", d.extraNote));
  }
  actions.appendChild(detailBlock(p));
  body.appendChild(actions);
  card.appendChild(body);
  return card;
}

function matches(p) {
  if (state.filter !== "all" && p.status !== state.filter) return false;
  if (state.query && p.name.toLowerCase().indexOf(state.query) === -1) return false;
  return true;
}

function renderDownloads() {
  var grid = document.getElementById("download-grid");
  grid.textContent = "";
  state.projects.filter(function (p) { return p.status === "ready"; })
    .forEach(function (p) { grid.appendChild(gameCard(p, true)); });
}

function renderProgress() {
  var grid = document.getElementById("progress-grid");
  var empty = document.getElementById("progress-empty");
  grid.textContent = "";
  var list = state.projects.filter(matches);
  list.forEach(function (p) { grid.appendChild(gameCard(p, false)); });
  empty.hidden = list.length > 0;
}

function renderLiveStrip() {
  var strip = document.getElementById("live-strip");
  if (!strip) return;
  strip.textContent = "";
  var totalT = 0, totalAll = 0, ready = 0;
  state.projects.forEach(function (p) {
    var s = statsOf(p);
    totalT += displayTranslated(p) || 0;
    totalAll += displayTotal(p) || 0;
    if (p.status === "ready") ready++;
  });
  var pct = totalAll > 0 ? Math.round((totalT / totalAll) * 100) : 0;
  var items = [
    ["Game", String(state.projects.length)],
    ["Siap unduh", String(ready)],
    ["Baris terjemah", fmt(totalT)],
    ["Cakupan keseluruhan", pct + "%"]
  ];
  items.forEach(function (it) {
    var box = el("div", "live-stat");
    box.appendChild(el("span", "live-num", it[1]));
    box.appendChild(el("span", "live-label", it[0]));
    strip.appendChild(box);
  });
  var sync = el("div", "live-stat sync");
  var dot = el("span", "live-dot" + (state.source === "supabase" ? " on" : ""));
  sync.appendChild(dot);
  sync.appendChild(el("span", "live-label", "Terakhir sinkron: " + fmtDate(state.lastSync)));
  strip.appendChild(sync);
}

function renderEvents() {
  var list = document.getElementById("activity-list");
  if (!list) return;
  list.textContent = "";
  if (!state.events.length) {
    list.appendChild(el("p", "small", "Belum ada aktivitas tercatat."));
    return;
  }
  state.events.slice(0, 30).forEach(function (e) {
    var row = el("div", "activity-row");
    var proj = state.projects.filter(function (p) { return p.id === e.project_id; })[0];
    row.appendChild(el("span", "activity-kind " + e.kind, KIND_LABEL[e.kind] || e.kind));
    var main = el("div", "activity-main");
    main.appendChild(el("div", "activity-summary", e.summary));
    main.appendChild(el("div", "activity-meta", (proj ? proj.name : "") + " · " + fmtDate(e.occurred_at)));
    row.appendChild(main);
    list.appendChild(row);
  });
}

function renderAll() {
  document.getElementById("stats-loading").hidden = true;
  renderLiveStrip();
  renderDownloads();
  renderProgress();
  renderEvents();
  var upd = document.getElementById("stats-updated");
  if (upd) upd.textContent = "Statistik langsung dari Patch ID · terakhir sinkron " + fmtDate(state.lastSync) + ".";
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

function rest(path) {
  return fetch(SUPABASE_URL + "/rest/v1/" + path, { headers: { apikey: SUPABASE_KEY } })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
}

function applyData(data, source) {
  state.projects = (data.projects || []).slice().sort(function (a, b) {
    var ia = ORDER.indexOf(a.slug), ib = ORDER.indexOf(b.slug);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  state.stats = {};
  (data.stats || []).forEach(function (s) { state.stats[s.project_id] = s; });
  state.releases = {};
  (data.releases || []).forEach(function (r) { if (r.published) state.releases[r.project_id] = r; });
  state.builds = {};
  (data.builds || []).forEach(function (b) {
    if (!state.builds[b.project_id]) state.builds[b.project_id] = [];
    state.builds[b.project_id].push(b);
  });
  Object.keys(state.builds).forEach(function (k) {
    state.builds[k].sort(function (a, b) { return new Date(b.built_at) - new Date(a.built_at); });
  });
  state.history = {};
  (data.history || []).forEach(function (h) {
    if (!state.history[h.project_id]) state.history[h.project_id] = [];
    state.history[h.project_id].push(h);
  });
  Object.keys(state.history).forEach(function (k) {
    state.history[k].sort(function (a, b) { return new Date(a.recorded_at) - new Date(b.recorded_at); });
  });
  state.events = (data.events || []).slice().sort(function (a, b) { return new Date(b.occurred_at) - new Date(a.occurred_at); });
  state.lastSync = data.lastSync || null;
  state.source = source;
  renderAll();
}

function fetchLive() {
  return Promise.all([
    rest("projects?select=*"),
    rest("project_statistics?select=*"),
    rest("releases?select=*&published=eq.true"),
    rest("patch_builds?select=*"),
    rest("statistics_history?select=*&order=recorded_at.asc"),
    rest("activity_events?select=*&order=occurred_at.desc&limit=60"),
    rest("sync_status?select=last_sync_at&id=eq.1")
  ]).then(function (parts) {
    var data = {
      projects: parts[0], stats: parts[1], releases: parts[2], builds: parts[3],
      history: parts[4], events: parts[5],
      lastSync: parts[6][0] ? parts[6][0].last_sync_at : null
    };
    try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) { /* cache opsional */ }
    applyData(data, "supabase");
    document.getElementById("stats-error").hidden = true;
    return data;
  });
}

function fromStatsJson() {
  return fetch("stats.json", { cache: "no-cache" })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (sj) {
      var nameToSlug = {
        "Crimson Gem Saga": "crimson-gem-saga", "Persona 3 Portable": "persona-3-portable",
        "Mystic Chronicles": "mystic-chronicles", "Brandish - The Dark Revenant": "brandish-the-dark-revenant",
        "Star Ocean - Second Evolution": "star-ocean-second-evolution", "Lunar - Silver Star Harmony": "lunar-silver-star-harmony"
      };
      var projects = [], stats = [];
      sj.games.forEach(function (g, i) {
        var slug = nameToSlug[g.name] || ("game-" + i);
        projects.push({ id: 1000 + i, slug: slug, name: g.name, platform: "PSP", game_code: "", status: g.status, status_label: g.statusLabel, note: g.note, cover_url: "assets/" + slug + ".jpg" });
        stats.push({ project_id: 1000 + i, coverage_pct: g.pct, final_pct: g.total ? Math.round(g.final / g.total * 100) : 0, translated: g.translated, total_in_scope: g.total, total_raw: g.total, final_count: g.final, draft_count: 0, review_count: 0, untranslated: g.total - g.translated, held_count: 0, health_score: null, readiness_score: null, distribution_ready: g.status === "ready" });
      });
      applyData({ projects: projects, stats: stats, releases: [], builds: [], history: [], events: [], lastSync: null }, "statsjson");
      showError("Data langsung tidak terjangkau; menampilkan statistik tersimpan terakhir.");
    });
}

function initData() {
  fetchLive().catch(function () {
    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null"); } catch (e) { cached = null; }
    if (cached && cached.projects) {
      applyData(cached, "cache");
      showError("Data langsung tidak terjangkau; menampilkan data terakhir yang tersimpan di perangkat ini.");
    } else {
      fromStatsJson().catch(function () { showError("Statistik gagal dimuat. Periksa koneksi lalu coba lagi."); });
    }
  });
}

var refetchTimer = null;
function scheduleRefetch() {
  if (refetchTimer) clearTimeout(refetchTimer);
  refetchTimer = setTimeout(function () { fetchLive().catch(function () { /* pertahankan tampilan */ }); }, 400);
}

function initRealtime() {
  if (!window.supabase || !window.supabase.createClient) return;
  try {
    var client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    var channel = client.channel("patchid-live");
    ["project_statistics", "projects", "releases", "activity_events", "sync_status", "patch_builds"].forEach(function (table) {
      channel.on("postgres_changes", { event: "*", schema: "public", table: table }, scheduleRefetch);
    });
    channel.subscribe();
  } catch (e) { /* realtime opsional; REST + refresh berkala tetap jalan */ }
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

  initData();
  initRealtime();
  setInterval(function () { fetchLive().catch(function () { /* diam */ }); }, 120000);
});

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
    extraNote: "Catatan: teks yang menyatu di gambar (25 gambar kecil) dan subtitle film masih bahasa Inggris pada v1."
  },
  "persona-3-portable": {
    version: "v3", size: "10,35 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/persona3-v3/Persona3Portable_Indonesia_v3.xdelta",
    md5Patch: "7eb6441facdd771eaca65707bfc732cf", crc32: "eba1cdda",
    md5Iso: "72c194c04fbd2657acb418413c0de873",
    extraNote: "Catatan: sebagian tanda tanya dialog dipertahankan sesuai batas byte game."
  },
  "lunar-silver-star-harmony": {
    version: "v3", size: "5,34 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/lunar-v3/LunarSilverStarHarmony_Indonesia_v3.xdelta",
    md5Patch: "7c1d8ecc5daa06b4cd877543022e8c21", crc32: "d612e3fe",
    md5Iso: "8060253a45b50acc5bc088eba69b86d7",
    extraNote: "Catatan: logo judul dan ikon universal tetap asli; video tanpa subtitle tidak diubah."
  }
};

var ORDER = ["crimson-gem-saga", "persona-3-portable", "mystic-chronicles", "brandish-the-dark-revenant", "star-ocean-second-evolution", "lunar-silver-star-harmony", "brave-story-new-traveler"];
var TEST_INFO = {
  "crimson-gem-saga": "Uji main v9 belum tercatat: rute taman, warp, dan titik NPC.",
  "persona-3-portable": "Uji main v3 lolos 6/6 modul.",
  "mystic-chronicles": "Uji main v4 di PPSSPP belum tercatat.",
  "brandish-the-dark-revenant": "Uji boot v7 di PPSSPP belum tercatat.",
  "star-ocean-second-evolution": "Uji main v1 lolos 6/6 modul · gerbang distribusi 7/7.",
  "lunar-silver-star-harmony": "Uji main v3 lolos 6/6 modul · 4 Desember 2026.",
  "brave-story-new-traveler": "Uji main v4 lolos 6/6 modul · 5 Desember 2026."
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
var MONTHS_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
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
  var text = status === "ready" ? "Sudah Rilis" : "Belum Rilis";
  b.appendChild(document.createTextNode(text));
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
      releasedAt: r.released_at, releaseId: r.id || 0,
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
  det.appendChild(el("summary", null, "Checksum & kompatibilitas"));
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

function verificationLabel(status) {
  var labels = {
    valid: "Terverifikasi",
    unverified: "Belum terverifikasi",
    invalid: "Tidak valid",
    pending: "Menunggu verifikasi"
  };
  return labels[status] || status || "—";
}

function buildEntry(b, latest) {
  var entry = el("div", "build-entry" + (latest ? " latest" : ""));
  var head = el("div", "build-head");
  head.appendChild(el("strong", null, b.version_label + " · " + fmtBytes(b.xdelta_size)));
  head.appendChild(el("span", "build-status" + (b.verification_status === "valid" ? " ready" : ""), verificationLabel(b.verification_status)));
  entry.appendChild(head);
  entry.appendChild(el("div", "build-date", fmtDate(b.built_at)));
  if (b.changelog) {
    var notes = el("details", "nested-details");
    notes.appendChild(el("summary", null, "Catatan perubahan " + b.version_label));
    notes.appendChild(el("p", "small build-changelog", b.changelog));
    entry.appendChild(notes);
  }
  return entry;
}

function detailBlock(p) {
  var s = statsOf(p);
  var det = el("details", "checksum detail-stats");
  det.appendChild(el("summary", null, "Statistik & riwayat"));
  var dl = el("dl");
  var health = (s.health_score == null || p.slug === "brandish-the-dark-revenant") ? "—" : String(s.health_score);
  var readiness = (s.readiness_score == null || p.slug === "brandish-the-dark-revenant") ? "—" : String(s.readiness_score);
  var rows = [
    ["Cakupan terjemahan", (s.coverage_pct == null ? "—" : s.coverage_pct + "%") + " · " + fmt(s.translated) + "/" + fmt(s.total_in_scope)],
    ["Baris Final", (s.final_pct == null ? "—" : s.final_pct + "%") + " · " + fmt(s.final_count) + " baris"],
    ["Draf / Peninjauan / Belum diterjemahkan", fmt(s.draft_count) + " / " + fmt(s.review_count) + " / " + fmt(s.untranslated)],
    ["Di luar cakupan", fmt(s.held_count) + " baris"],
    ["Total seluruh baris", fmt(s.total_raw) + " baris"],
    ["Kesehatan / Kesiapan rilis", health + " / " + readiness],
    ["Pemeriksaan distribusi", s.distribution_ready ? "Lolos" : "Belum lolos"]
  ];
  if (p.slug === "mystic-chronicles") {
    rows.unshift(["Cakupan teks patch v4", "100% · 18.230/18.230"]);
  }
  rows.forEach(function (r) {
    dl.appendChild(el("dt", null, r[0]));
    var dd = el("dd");
    dd.appendChild(el("span", null, r[1]));
    dl.appendChild(dd);
  });
  det.appendChild(dl);
  if (p.slug === "mystic-chronicles") {
    det.appendChild(el("p", "small detail-note", "Angka Patch ID di atas mencerminkan sinkronisasi data yang dijeda."));
  }

  var hist = state.history[p.id] || [];
  if (hist.length) {
    det.appendChild(el("h4", null, "Riwayat progres"));
    det.appendChild(sparkline(hist));
    var last = hist[hist.length - 1];
    det.appendChild(el("p", "small detail-note", "Data terakhir: " + last.coverage_pct + "% cakupan · " + last.final_pct + "% Final · " + fmtDate(last.recorded_at)));
  }

  var builds = state.builds[p.id] || [];
  if (builds.length) {
    det.appendChild(el("h4", null, "Riwayat build"));
    det.appendChild(buildEntry(builds[0], true));
    if (builds.length > 1) {
      var previous = el("details", "nested-details build-previous");
      previous.appendChild(el("summary", null, "Build sebelumnya (" + (builds.length - 1) + ")"));
      builds.slice(1).forEach(function (b) {
        previous.appendChild(buildEntry(b, false));
      });
      det.appendChild(previous);
    }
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
  });
  cw.appendChild(bg);
  cw.appendChild(img);
  card.appendChild(cw);

  var body = el("div", "card-body");
  var titleRow = el("div", "title-row");
  titleRow.appendChild(el("h3", null, p.name));
  titleRow.appendChild(badge(p.status, p.status_label));
  body.appendChild(titleRow);

  var ml = el("div", "meta-line");
  ml.appendChild(el("span", null, platformLabel(p)));
  var b = latestBuild(p);
  var rel = releaseOf(p);
  var vlabel = rel ? rel.version_label : (b ? b.version_label : (p.slug === "brandish-the-dark-revenant" ? "v7" : "—"));
  var vtext = "Patch " + vlabel;
  if (rel && rel.released_at) {
    var rd = witDate(rel.released_at);
    vtext += " · dirilis " + rd.getUTCDate() + " " + MONTHS_ID[rd.getUTCMonth()] + " " + rd.getUTCFullYear();
  }
  ml.appendChild(el("span", null, vtext));
  body.appendChild(ml);

  var pr = el("div", "progress-row");
  pr.appendChild(el("span", null, "Progres terjemahan"));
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

  var counts = fmt(displayTranslated(p)) + "/" + fmt(displayTotal(p)) + " baris";
  if (s.final_count != null) counts += " · Final " + fmt(s.final_count);
  body.appendChild(el("div", "counts", counts));
  if (TEST_INFO[p.slug]) body.appendChild(el("div", "note", TEST_INFO[p.slug]));
  if (p.note && !(withDownload && TEST_INFO[p.slug])) {
    var noteText = withDownload ? p.note.replace(/;\s*unduh di kartu atas\.?$/i, ".") : p.note;
    body.appendChild(el("div", "note", noteText));
  }

  var actions = el("div", "card-actions");
  var d = downloadData(p);
  var detailGroup = el("div", "detail-group");
  if (withDownload && p.status === "ready" && d) {
    var a = el("a", "btn primary", "Unduh patch xdelta");
    a.href = d.url;
    actions.appendChild(a);
    if (d.extraNote) actions.appendChild(el("p", "small card-footnote", d.extraNote));
    detailGroup.appendChild(checksumBlock(d));
  }
  detailGroup.appendChild(detailBlock(p));
  Array.prototype.forEach.call(detailGroup.children, function (panel) {
    panel.addEventListener("toggle", function (event) {
      if (event.target !== panel || !panel.open) return;
      Array.prototype.forEach.call(detailGroup.children, function (other) {
        if (other !== panel) other.open = false;
      });
    });
  });
  actions.appendChild(detailGroup);
  body.appendChild(actions);
  card.appendChild(body);
  return card;
}

function inProgress(p) {
  /* Game yang sudah siap unduh (rilis publik terbit) hanya tampil di
     bagian Patch Siap Diunduh, bukan di Progres Penerjemahan. */
  return !(p.status === "ready" && releaseOf(p));
}

function matches(p) {
  if (!inProgress(p)) return false;
  if (state.filter !== "all" && p.status !== state.filter) return false;
  if (state.query && p.name.toLowerCase().indexOf(state.query) === -1) return false;
  return true;
}

function releaseRecency(p) {
  var d = downloadData(p);
  if (!d) return { t: 0, id: 0 };
  return { t: d.releasedAt ? Date.parse(d.releasedAt) || 0 : 0, id: d.releaseId || 0 };
}
function byReleaseRecency(a, b) {
  var ra = releaseRecency(a), rb = releaseRecency(b);
  if (rb.t !== ra.t) return rb.t - ra.t;
  return rb.id - ra.id;
}

function renderDownloads() {
  var grid = document.getElementById("download-grid");
  grid.textContent = "";
  state.projects.filter(function (p) { return p.status === "ready"; })
    .sort(byReleaseRecency)
    .forEach(function (p) { grid.appendChild(gameCard(p, true)); });
}

function updateFilterChips() {
  document.querySelectorAll(".chip[data-filter]").forEach(function (chip) {
    var f = chip.getAttribute("data-filter");
    if (f === "all") { chip.hidden = false; return; }
    var n = state.projects.filter(function (p) { return inProgress(p) && p.status === f; }).length;
    chip.hidden = n === 0;
    if (chip.hidden && state.filter === f) state.filter = "all";
  });
}

function renderProgress() {
  updateFilterChips();
  var grid = document.getElementById("progress-grid");
  var empty = document.getElementById("progress-empty");
  grid.textContent = "";
  var list = state.projects.filter(matches);
  var readyFirst = list.filter(function (p) { return p.status === "ready"; }).sort(byReleaseRecency);
  var rest = list.filter(function (p) { return p.status !== "ready"; });
  list = readyFirst.concat(rest);
  list.forEach(function (p) { grid.appendChild(gameCard(p, false)); });
  empty.hidden = list.length > 0;
}

function renderLiveStrip() {
  var strip = document.getElementById("live-strip");
  if (!strip) return;
  strip.textContent = "";
  var totalT = 0, totalAll = 0, totalFinal = 0, ready = 0;
  state.projects.forEach(function (p) {
    var s = statsOf(p);
    totalT += s.translated || 0;
    totalAll += s.total_in_scope || 0;
    totalFinal += s.final_count || 0;
    if (p.status === "ready") ready++;
  });
  var pct = totalAll > 0 ? Math.round((totalT / totalAll) * 100) : 0;
  var items = [
    ["Game", String(state.projects.length)],
    ["Siap unduh", String(ready)],
    ["Baris terjemah", fmt(totalT)],
    ["Baris Final", fmt(totalFinal)],
    ["Cakupan keseluruhan", pct + "%"]
  ];
  items.forEach(function (it) {
    var box = el("div", "live-stat");
    box.appendChild(el("span", "live-num", it[1]));
    box.appendChild(el("span", "live-label", it[0]));
    strip.appendChild(box);
  });
  var sync = el("div", "live-stat sync");
  var stale = state.lastSync && (Date.now() - new Date(state.lastSync).getTime() > 3600000);
  var dot = el("span", "live-dot" + (state.source === "supabase" ? (stale ? " stale" : " on") : ""));
  sync.appendChild(dot);
  sync.appendChild(el("span", "live-label", "Terakhir sinkron: " + fmtDate(state.lastSync) + (stale ? " (data mungkin basi)" : "")));
  strip.appendChild(sync);
}

function witDate(iso) {
  var d = new Date(iso);
  return new Date(d.getTime() + 9 * 3600 * 1000);
}
function dayKey(iso) {
  var d = witDate(iso);
  return d.getUTCFullYear() + "-" + (d.getUTCMonth() + 1) + "-" + d.getUTCDate();
}
function dayLabel(iso) {
  var k = dayKey(iso);
  var now = new Date(Date.now() + 9 * 3600 * 1000);
  var today = now.getUTCFullYear() + "-" + (now.getUTCMonth() + 1) + "-" + now.getUTCDate();
  var y = new Date(now.getTime() - 86400000);
  var yest = y.getUTCFullYear() + "-" + (y.getUTCMonth() + 1) + "-" + y.getUTCDate();
  if (k === today) return "Hari ini";
  if (k === yest) return "Kemarin";
  var d = witDate(iso);
  return d.getUTCDate() + " " + MONTHS_ID[d.getUTCMonth()] + " " + d.getUTCFullYear();
}
function timeLabel(iso) {
  var d = witDate(iso);
  var hh = ("0" + d.getUTCHours()).slice(-2);
  var mm = ("0" + d.getUTCMinutes()).slice(-2);
  return hh + "." + mm + " WIT";
}
function shortEvidence(summary) {
  var s = String(summary || "");
  var i = s.indexOf("— ");
  if (i >= 0) s = s.slice(i + 2);
  s = s.replace(/^(Laporan|Screenshot) big .*?WIT:\s*/, "");
  s = s.replace(/\s*\(CRC32 [0-9a-f]+\)/gi, "");
  s = s.replace(/\s*pada uji main v\d+/i, "");
  if (s.length > 150) s = s.slice(0, 147) + "…";
  return s;
}
function countOf(summary) {
  var m = String(summary || "").match(/([\d.]+)\s*(baris|string)/);
  if (!m) return 0;
  return parseInt(m[1].replace(/\./g, ""), 10) || 0;
}
function groupEvents(events) {
  var groups = [];
  var byKey = {};
  var histFinalDays = {};
  events.forEach(function (e) {
    if (e.kind === "finalization" && countOf(e.summary) > 0) histFinalDays[e.project_id + "|" + dayKey(e.occurred_at)] = true;
  });
  events.forEach(function (e) {
    var day = dayKey(e.occurred_at);
    var pt = String(e.summary || "").match(/^Playtest (.+?) Test versi (\S+?): (PASS|FAIL)/);
    if (pt) {
      var k1 = "pt|" + e.project_id + "|" + pt[2] + "|" + day;
      if (!byKey[k1]) {
        byKey[k1] = { cat: "playtest", kind: "verification", pid: e.project_id, day: day, at: e.occurred_at, version: pt[2], pass: 0, fail: 0, chips: [], details: [], modules: {} };
        groups.push(byKey[k1]);
      }
      var g1 = byKey[k1];
      var prev = g1.modules[pt[1]];
      if (!prev || String(e.occurred_at) >= String(prev.at)) {
        g1.modules[pt[1]] = { ok: pt[3] === "PASS", at: e.occurred_at, detail: pt[1] + ": " + shortEvidence(e.summary) };
      }
      return;
    }
    var isCount = ((e.kind === "translation" || e.kind === "finalization") && /baris menjadi (Draft|Final)/.test(String(e.summary || "")) || (e.kind === "review" && /Finalisasi massal/.test(String(e.summary || "")))) && countOf(e.summary) > 0;
    if (isCount && e.kind === "review" && /Finalisasi/.test(e.summary) && histFinalDays[e.project_id + "|" + day]) return;
    if (isCount) {
      var kind2 = /Finalisasi massal/.test(e.summary) ? "finalization" : e.kind;
      var k2 = "cnt|" + kind2 + "|" + e.project_id + "|" + day;
      if (!byKey[k2]) {
        byKey[k2] = { cat: "progress", kind: kind2, pid: e.project_id, day: day, at: e.occurred_at, count: 0 };
        groups.push(byKey[k2]);
      }
      byKey[k2].count += countOf(e.summary);
      return;
    }
    var ver = String(e.summary || "").match(/versi (\S+?)[.:]/);
    var isImport = /^Impor CSV/.test(String(e.summary || ""));
    var isScope = /^Cakupan Scope/.test(String(e.summary || ""));
    var isCover = /^Cover otomatis/.test(String(e.summary || ""));
    groups.push({
      cat: e.kind === "release" ? "release" : "build",
      kind: e.kind, pid: e.project_id, day: day, at: e.occurred_at,
      title: e.kind === "release" ? "Rilis & distribusi" : (isImport ? "Impor terjemahan" : (isScope ? "Cakupan scope" : (isCover ? "Cover proyek" : (ver ? "Build " + ver[1] + " tercatat" : "Pembaruan build")))),
      sub: String(e.summary || "").split(". ")[0].replace(/\.+$/, "") + "."
    });
  });
  groups.forEach(function (g) {
    if (g.cat === "playtest") {
      Object.keys(g.modules || {}).forEach(function (m) {
        var r = g.modules[m];
        if (r.ok) g.pass++; else g.fail++;
        g.chips.push({ label: m, ok: r.ok });
        g.details.push(r.detail);
      });
      g.title = "Uji main " + g.version;
      g.sub = g.pass + " PASS" + (g.fail ? " · " + g.fail + " FAIL" : " · semua modul lolos");
    } else if (g.cat === "progress") {
      if (g.kind === "translation") { g.title = "Terjemahan berjalan"; g.sub = fmt(g.count) + " baris Draft baru"; }
      else if (g.kind === "finalization") { g.title = "Finalisasi"; g.sub = fmt(g.count) + " baris menjadi Final"; }
      else { g.title = "Peninjauan"; g.sub = fmt(g.count) + " baris ditinjau"; }
    }
  });
  return groups;
}
var activityFilter = "all";
var tlAuto = { timer: null, resumeTimer: null, paused: false };
function tlStartAutoScroll(box) {
  if (!box) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (tlAuto.timer) clearInterval(tlAuto.timer);
  tlAuto.paused = false;
  tlAuto.timer = setInterval(function () {
    if (tlAuto.paused) return;
    if (box.scrollTop + box.clientHeight >= box.scrollHeight - 2) {
      tlAuto.paused = true;
      tlAuto.resumeTimer = setTimeout(function () {
        box.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(function () { tlAuto.paused = false; }, 900);
      }, 1400);
      return;
    }
    box.scrollTop += 1;
  }, 30);
  function pause() {
    tlAuto.paused = true;
    if (tlAuto.resumeTimer) clearTimeout(tlAuto.resumeTimer);
    tlAuto.resumeTimer = setTimeout(function () { tlAuto.paused = false; }, 3000);
  }
  box.addEventListener("pointerdown", pause);
  box.addEventListener("wheel", pause, { passive: true });
  box.addEventListener("touchstart", pause, { passive: true });
  box.addEventListener("mouseenter", pause);
}
function renderEvents() {
  var list = document.getElementById("activity-list");
  if (!list) return;
  list.textContent = "";
  if (!state.events.length) {
    list.appendChild(el("p", "small", "Belum ada aktivitas tercatat."));
    return;
  }
  var filters = el("div", "activity-filters");
  [["all", "Semua"], ["playtest", "Uji main"], ["progress", "Terjemahan"], ["buildrelease", "Build & rilis"]].forEach(function (f) {
    var b = el("button", "chip" + (activityFilter === f[0] ? " active" : ""), f[1]);
    b.type = "button";
    b.addEventListener("click", function () { activityFilter = f[0]; renderEvents(); });
    filters.appendChild(b);
  });
  list.appendChild(filters);
  var groups = groupEvents(state.events).filter(function (g) {
    if (activityFilter === "all") return true;
    if (activityFilter === "buildrelease") return g.cat === "build" || g.cat === "release";
    return g.cat === activityFilter;
  });
  if (!groups.length) {
    list.appendChild(el("p", "small", "Tidak ada aktivitas pada kategori ini."));
    return;
  }
  var box = el("div", "tl-scroll");
  box.setAttribute("tabindex", "0");
  box.setAttribute("aria-label", "Daftar aktivitas, bergulir otomatis; gulir manual untuk membaca");
  list.appendChild(box);
  var lastDay = "";
  groups.forEach(function (g) {
    if (g.day !== lastDay) {
      lastDay = g.day;
      box.appendChild(el("div", "tl-day", dayLabel(g.at)));
    }
    var proj = state.projects.filter(function (p) { return p.id === g.pid; })[0];
    var row = el("div", "tl-row");
    row.appendChild(el("span", "tl-dot " + g.kind));
    var main = el("div", "tl-main");
    var head = el("div", "tl-head");
    head.appendChild(el("span", "tl-title", g.title));
    head.appendChild(el("span", "tl-time", timeLabel(g.at)));
    main.appendChild(head);
    main.appendChild(el("div", "tl-sub", g.sub + (proj ? " · " + proj.name : "")));
    if (g.chips && g.chips.length) {
      var chips = el("div", "tl-chips");
      g.chips.forEach(function (c) {
        chips.appendChild(el("span", "tl-chip " + (c.ok ? "ok" : "bad"), c.label + (c.ok ? " ✓" : " ✗")));
      });
      main.appendChild(chips);
    }
    if (g.details && g.details.length) {
      var det = el("details", "tl-details");
      det.appendChild(el("summary", null, "Lihat catatan uji"));
      g.details.forEach(function (d) { det.appendChild(el("p", null, d)); });
      main.appendChild(det);
    }
    row.appendChild(main);
    box.appendChild(row);
  });
  tlStartAutoScroll(box);
}

var anchorSettled = false;
function settleAnchor() {
  if (anchorSettled) return;
  anchorSettled = true;
  if (!location.hash || location.hash === "#atas") return;
  var target = document.querySelector(location.hash);
  if (target) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      });
    });
  }
}

function renderAll() {
  document.getElementById("stats-loading").hidden = true;
  renderLiveStrip();
  renderDownloads();
  renderProgress();
  renderEvents();
  settleAnchor();
  var upd = document.getElementById("stats-updated");
  if (upd) upd.textContent = "Statistik langsung dari Patch ID · data terakhir diperbarui " + fmtDate(state.lastSync) + ".";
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
    rest("activity_events?select=*&order=occurred_at.desc&limit=200"),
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
        "Star Ocean - Second Evolution": "star-ocean-second-evolution", "Lunar - Silver Star Harmony": "lunar-silver-star-harmony",
        "Brave Story - New Traveler": "brave-story-new-traveler"
      };
      var slugToCode = {
        "crimson-gem-saga": "ULUS10400", "persona-3-portable": "ULUS10512", "mystic-chronicles": "NPUH10189",
        "brandish-the-dark-revenant": "NPUH10195", "star-ocean-second-evolution": "ULUS10375",
        "lunar-silver-star-harmony": "ULUS10482", "brave-story-new-traveler": "ULUS10279"
      };
      var projects = [], stats = [];
      sj.games.forEach(function (g, i) {
        var slug = nameToSlug[g.name] || ("game-" + i);
        projects.push({ id: 1000 + i, slug: slug, name: g.name, platform: "PSP", game_code: slugToCode[slug] || "", status: g.status, status_label: g.statusLabel, note: g.note, cover_url: "assets/" + slug + ".jpg" });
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
  var searchToggle = document.getElementById("search-toggle");
  var headerSearch = document.getElementById("header-search");
  if (searchToggle && headerSearch) {
    searchToggle.addEventListener("click", function () {
      var open = headerSearch.hidden;
      headerSearch.hidden = !open;
      searchToggle.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) search.focus();
    });
  }
  search.addEventListener("input", function () {
    var hadQuery = state.query !== "";
    state.query = search.value.trim().toLowerCase();
    renderProgress();
    if (!hadQuery && state.query !== "") {
      var progres = document.getElementById("progres");
      if (progres) progres.scrollIntoView({ behavior: "smooth" });
    }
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

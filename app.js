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
  "persona-3-portable": {
    version: "v7", size: "16,29 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/persona3-v7/Persona3_ID_v7.xdelta",
    md5Patch: "a9c02150cd326d5015e7209b75f6ceb7", crc32: "f4d8e4ed",
    md5Iso: "72c194c04fbd2657acb418413c0de873",
    extraNote: "Catatan: sebagian tanda tanya dialog dipertahankan sesuai batas byte game."
  },
  "mystic-chronicles": {
    version: "v11", size: "8,72 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/mystic-v11/Mystic_ID_v11.xdelta",
    md5Patch: "7fb15b2329f30d9dd974e5dbae8bdc69", crc32: "1749619d",
    md5Iso: "e5e21ca5bc966878d859c32dee058908"
  },
  "crimson-gem-saga": {
    version: "v14", size: "0,88 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/crimson-v14/Crimson_ID_v14.xdelta",
    md5Patch: "7368daf38e4073b5626a480a786807c5", crc32: "1f357586",
    md5Iso: "bdd923d2f72e8145fb1741c0b3c0ae57"
  },
  "star-ocean-second-evolution": {
    version: "v12", size: "35,36 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/star-ocean-v12/StarOceanSE_ID_v12.xdelta",
    md5Patch: "bd399fadc5b22d0524712df3b33e4b29", crc32: "f9cfd22c",
    md5Iso: "b5a7e82a0d01786b905a870a8d512b64",
    extraNote: "Catatan: judul “Select a character.” dan menu Movie Gallery tetap bahasa Inggris."
  },
  "lunar-silver-star-harmony": {
    version: "v7", size: "5,59 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/lunar-v7/Lunar_ID_v7.xdelta",
    md5Patch: "35fda5887222ba19df4d756844ef00f9", crc32: "37c26eed",
    md5Iso: "8060253a45b50acc5bc088eba69b86d7",
    extraNote: "Catatan: logo judul dan ikon universal tetap asli; video tanpa subtitle tidak diubah."
  },
  "ys-the-oath-in-felghana": {
    version: "v3", size: "10,46 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/ys-felghana-v3/Ys_Felghana_ID_v3.xdelta",
    md5Patch: "319bd2c16cf88db92ddb85e96acdbf4f", crc32: "6b6c399f",
    md5Iso: "ff39ebefa69ec9c8529d54dd261d7465"
  },
  "trails-in-the-sky": {
    version: "v3", size: "9,45 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/trails-v3/Trails_ID_v3.xdelta",
    md5Patch: "0e11c1d082681200136c3ae9d9983040", crc32: "2ac54397",
    md5Iso: "876d9f3d97b06e77f4f611a4b0f5a7b4"
  },
  "brave-story-new-traveler": {
    version: "v6", size: "18,11 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/brave-v6/Brave_ID_v6.xdelta",
    md5Patch: "77dd72606868d49e695d697003ceb2f9", crc32: "573b5c5e",
    md5Iso: "0b69495ad8303f51dba079cfc9b97cc8"
  },
  "brandish-the-dark-revenant": {
    version: "v8", size: "1,96 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/brandish-v8/Brandish_ID_v8.xdelta",
    md5Patch: "55cc98316b8c7921d0bfbb0e9bf279ff", crc32: "883ac659",
    md5Iso: "e1917af29b9f1bd71dab6a975416ad78"
  },
  "ragnarok-tactics": {
    version: "v5", size: "12,28 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/ragnarok-v5/Ragnarok_ID_v5.xdelta",
    md5Patch: "4f28e5139f63d2b9937801ad697cb250", crc32: "3a4dee0a",
    md5Iso: "af17d052e8985207394fac69eb9d6584"
  },
  "shiren-the-wanderer-4-plus": {
    version: "v4", size: "0,20 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/shiren-v4/Shiren4_ID_v4.xdelta",
    md5Patch: "9a5b29320506991c9b0103b0e2a8d1ec", crc32: "0a58e5f0",
    md5Iso: "8a3f4893f5668f80f4ac29c650e21aed"
  },
  "innocent-life": {
    version: "v1", size: "0,78 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/innocent-life-v1/InnocentLife_ID_v1.xdelta",
    md5Patch: "a7f90356b903b9016d02e964a03999d8", crc32: "d8a887f6",
    md5Iso: "234515e997e9d0cdc4bf77dcda20dcb3"
  },
  "princess-crown": {
    version: "v1", size: "0,30 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/princess-crown-v1/PrincessCrown_ID_v1.xdelta",
    md5Patch: "4b8aaf17bfc0b6fdd1ba9b1d0b193f00", crc32: "86f56f3e",
    md5Iso: "e58422f04d1d6622a2d22cd840a99a81"
  },
  "shining-ark": {
    version: "v1", size: "3,58 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/shining-ark-v1/ShiningArk_ID_v1.xdelta",
    md5Patch: "a31e382d17d9ef5f4bcdf005e8b26d26", crc32: "1cfb5812",
    md5Iso: "80fc4d9e93c2f782f78236722f140e23"
  },
  "growlanser-wayfarer-of-time": {
    version: "v4", size: "3,05 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/growlanser-v4/Growlanser_ID_v4.xdelta",
    md5Patch: "178340368a4e533e1799bd69823fe28e", crc32: "1194aa69",
    md5Iso: "667a4e3a1ee103df74c3442be1b97940"
  },
  "popolocrois": {
    version: "v11", size: "3,74 MB (xdelta)",
    url: "https://github.com/nihmit/patchid/releases/download/popolocrois-v11/PoPoLoCrois_ID_v11.xdelta",
    md5Patch: "6e328202e4ed8c3fe2f4d6d682c6c7ad", crc32: "9f3a29b4",
    md5Iso: "2881ef285d3ad2233237d7aa912155c5"
  }
};

/* Jumlah unduhan GitHub Releases. Nilai cadangan ini terverifikasi dari
   GitHub pada 10 Desember 2026 pukul 19.45 WIT (uji Phase 7) dan hanya dipakai bila
   API tidak terjangkau; kunci tag/aset memastikan angka tidak berpindah
   ke rilis lain. */
var GITHUB_RELEASES_API = "https://api.github.com/repos/nihmit/patchid/releases?per_page=100";
var DOWNLOAD_COUNT_FALLBACK = {
  "ragnarok-v5/Ragnarok_ID_v5.xdelta": 34,
  "trails-v3/Trails_ID_v3.xdelta": 19,
  "persona3-v7/Persona3_ID_v7.xdelta": 18,
  "lunar-v7/Lunar_ID_v7.xdelta": 7,
  "ys-felghana-v3/Ys_Felghana_ID_v3.xdelta": 20,
  "popolocrois-v11/PoPoLoCrois_ID_v11.xdelta": 22,
  "star-ocean-v12/StarOceanSE_ID_v12.xdelta": 15,
  "brave-v6/Brave_ID_v6.xdelta": 18,
  "crimson-v14/Crimson_ID_v14.xdelta": 18,
  "mystic-v11/Mystic_ID_v11.xdelta": 19,
  "brandish-v8/Brandish_ID_v8.xdelta": 13,
  "shiren-v4/Shiren4_ID_v4.xdelta": 9
};

/* Halaman game PSP yang cocok dengan versi/serial patch Patch ID. */
var GAME_LINKS = {
  "crimson-gem-saga": "https://www.blueroms.ws/game/psp/crimson_gem_saga",
  "persona-3-portable": "https://www.blueroms.ws/game/psp/shin_megami_tensei_persona_3_portable",
  "mystic-chronicles": "https://drive.google.com/file/d/1M5CsWadTAQHRdVRoY1HJeYjC3qFRpHfv/view",
  "brandish-the-dark-revenant": "https://www.blueroms.ws/game/psp/brandish_the_dark_revenant",
  "star-ocean-second-evolution": "https://www.blueroms.ws/game/psp/star_ocean_second_evolution",
  "lunar-silver-star-harmony": "https://www.blueroms.ws/game/psp/lunar_silver_star_harmony",
  "brave-story-new-traveler": "https://www.blueroms.ws/game/psp/brave_story_new_traveler",
  "7th-dragon-2020": "https://www.romsgames.net/playstation-portable-rom-7th-dragon-2020/",
  "popolocrois": "https://www.blueroms.ws/game/psp/popolocrois",
  "ys-the-oath-in-felghana": "https://www.blueroms.ws/game/psp/ys_the_oath_in_felghana",
  "trails-in-the-sky": "https://drive.google.com/file/d/1tG27_W_KZ3j_j0alzV-RppSocPOTt_Rr/view?usp=drivesdk",
  "ragnarok-tactics": "https://www.blueroms.ws/game/psp/ragnarok_tactics",
  "monster-hunter-freedom-unite": "https://www.blueroms.ws/game/psp/monster_hunter_freedom_unite___",
  "monster-kingdom-jewel-summoner": "https://www.blueroms.ws/game/psp/monster_kingdom_jewel_summoner",
  "hexyz-force": "https://www.blueroms.ws/game/psp/hexyz_force",
  "shiren-the-wanderer-4-plus": "https://drive.google.com/file/d/1W7J0ze1ZMxioYZB0U5JbN6SmpEzhWazM/view?usp=drivesdk",
  "tales-of-eternia": "https://drive.google.com/file/d/1gOuIEdtwjWCb8JmR9bRn-49i_m3RqT8g/view?usp=drivesdk",
  "jeanne-darc": "https://drive.google.com/file/d/14CoNSkLu_BrMaixImJyGT2nVfCPun-Sd/view?usp=drivesdk",
  "phantom-kingdom-portable": "https://drive.google.com/file/d/1L-I07EWt9aGO9cg-Q-t2SYUKPJ_7RV7W/view?usp=drivesdk",
  "innocent-life": "https://drive.google.com/file/d/1S2ablRRGhi2AFOH-tpFCgAoh3Zc84wYr/view?usp=drivesdk",
  "princess-crown": "https://drive.google.com/file/d/1jlme7oK_Ts6Bf0TiHUp_mmEk1CzElvae/view?usp=drivesdk",
  "growlanser-wayfarer-of-time": "https://drive.google.com/file/d/1-6-jIHPQeUvyGz-Z-ihwiJFaekJ1hof_/view?usp=drivesdk",
  "shining-ark": "https://drive.google.com/file/d/1KezQvbp64fIMC-OPSv0MihvKiKiA3lb7/view?usp=drivesdk"
};
/* Slideshow tangkapan layar hasil terjemahan per game (memudar perlahan, tanpa label). */
var GAME_PAGES = {
  "star-ocean-second-evolution": "star-ocean/",
  "persona-3-portable": "persona-3/",
  "lunar-silver-star-harmony": "lunar/",
  "brandish-the-dark-revenant": "brandish/",
  "mystic-chronicles": "mystic/",
  "crimson-gem-saga": "crimson/",
  "popolocrois": "popolocrois/",
  "brave-story-new-traveler": "brave-story/",
  "7th-dragon-2020": "7th-dragon/",
  "ys-the-oath-in-felghana": "ys-felghana/", "trails-in-the-sky": "trails-in-the-sky/",
  "ragnarok-tactics": "ragnarok-tactics/",
  "monster-hunter-freedom-unite": "monster-hunter-freedom-unite/",
  "monster-kingdom-jewel-summoner": "monster-kingdom-jewel-summoner/",
  "hexyz-force": "hexyz-force/",
  "shiren-the-wanderer-4-plus": "shiren-the-wanderer-4-plus/",
  "la-pucelle-ragnarok": "la-pucelle-ragnarok/",
  "tales-of-eternia": "tales-of-eternia/",
  "growlanser-wayfarer-of-time": "growlanser-wayfarer-of-time/",
  "jeanne-darc": "jeanne-darc/",
  "phantom-kingdom-portable": "phantom-kingdom-portable/",
  "innocent-life": "innocent-life/",
  "princess-crown": "princess-crown/",
  "shining-ark": "shining-ark/",
  "wild-arms-xf": "wild-arms-xf/"
};
var COVER_SLIDESHOWS = {
  "shining-ark": ["assets/shining-shot-1.jpg", "assets/shining-shot-2.jpg", "assets/shining-shot-3.jpg", "assets/shining-shot-4.jpg", "assets/shining-shot-5.jpg"],
  "growlanser-wayfarer-of-time": ["assets/growlanser-shot-1.jpg", "assets/growlanser-shot-2.jpg", "assets/growlanser-shot-3.jpg", "assets/growlanser-shot-4.jpg", "assets/growlanser-shot-5.jpg"],
  "star-ocean-second-evolution": ["assets/star-ocean-shot-1.jpg", "assets/star-ocean-shot-2.jpg", "assets/star-ocean-shot-3.jpg"],
  "persona-3-portable": ["assets/persona-3-portable-shot-1.jpg", "assets/persona-3-portable-shot-2.jpg", "assets/persona-3-portable-shot-3.jpg", "assets/persona-3-portable-shot-4.jpg", "assets/persona-3-portable-shot-5.jpg"],
  "lunar-silver-star-harmony": ["assets/lunar-shot-1.jpg", "assets/lunar-shot-2.jpg", "assets/lunar-shot-3.jpg"],
  "brandish-the-dark-revenant": ["assets/brandish-shot-1.jpg", "assets/brandish-shot-2.jpg", "assets/brandish-shot-3.jpg"],
  "mystic-chronicles": ["assets/mystic-shot-1.jpg", "assets/mystic-shot-2.jpg", "assets/mystic-shot-3.jpg"],
  "7th-dragon-2020": ["assets/7th-dragon-shot-1.jpg", "assets/7th-dragon-shot-2.jpg", "assets/7th-dragon-shot-3.jpg", "assets/7th-dragon-shot-4.jpg", "assets/7th-dragon-shot-5.jpg"],
  "popolocrois": ["assets/popolocrois-shot-1.jpg", "assets/popolocrois-shot-2.jpg", "assets/popolocrois-shot-3.jpg", "assets/popolocrois-shot-4.jpg", "assets/popolocrois-shot-5.jpg"],
  "crimson-gem-saga": ["assets/crimson-shot-1.jpg", "assets/crimson-shot-2.jpg", "assets/crimson-shot-3.jpg", "assets/crimson-shot-4.jpg", "assets/crimson-shot-5.jpg"],
  "brave-story-new-traveler": ["assets/brave-shot-1.jpg", "assets/brave-shot-2.jpg", "assets/brave-shot-3.jpg", "assets/brave-shot-4.jpg", "assets/brave-shot-5.jpg"],
  "ys-the-oath-in-felghana": ["assets/ys-shot-1.jpg", "assets/ys-shot-2.jpg", "assets/ys-shot-3.jpg", "assets/ys-shot-4.jpg", "assets/ys-shot-5.jpg"],
  "trails-in-the-sky": ["assets/trails-shot-1.jpg", "assets/trails-shot-2.jpg", "assets/trails-shot-3.jpg", "assets/trails-shot-4.jpg", "assets/trails-shot-5.jpg"],
  "ragnarok-tactics": ["assets/ragnarok-shot-1.jpg", "assets/ragnarok-shot-2.jpg", "assets/ragnarok-shot-3.jpg", "assets/ragnarok-shot-4.jpg", "assets/ragnarok-shot-5.jpg"],
  "monster-kingdom-jewel-summoner": ["assets/monster-kingdom-shot-1.jpg", "assets/monster-kingdom-shot-2.jpg", "assets/monster-kingdom-shot-3.jpg", "assets/monster-kingdom-shot-4.jpg", "assets/monster-kingdom-shot-5.jpg"],
  "shiren-the-wanderer-4-plus": ["assets/shiren-shot-1.jpg", "assets/shiren-shot-2.jpg", "assets/shiren-shot-3.jpg", "assets/shiren-shot-4.jpg", "assets/shiren-shot-5.jpg"],
  "tales-of-eternia": ["assets/tales-shot-1.jpg", "assets/tales-shot-2.jpg", "assets/tales-shot-3.jpg", "assets/tales-shot-4.jpg", "assets/tales-shot-5.jpg"],
  "jeanne-darc": ["assets/jeanne-shot-1.jpg", "assets/jeanne-shot-2.jpg", "assets/jeanne-shot-3.jpg", "assets/jeanne-shot-4.jpg", "assets/jeanne-shot-5.jpg"],
  "phantom-kingdom-portable": ["assets/phantom-shot-1.jpg", "assets/phantom-shot-2.jpg", "assets/phantom-shot-3.jpg", "assets/phantom-shot-4.jpg", "assets/phantom-shot-5.jpg"],
  "innocent-life": ["assets/innocent-shot-1.jpg", "assets/innocent-shot-2.jpg", "assets/innocent-shot-3.jpg", "assets/innocent-shot-4.jpg", "assets/innocent-shot-5.jpg"],
  "princess-crown": ["assets/princess-shot-1.jpg", "assets/princess-shot-2.jpg", "assets/princess-shot-3.jpg", "assets/princess-shot-4.jpg", "assets/princess-shot-5.jpg"],
  "hexyz-force": ["assets/hexyz-shot-1.jpg", "assets/hexyz-shot-2.jpg", "assets/hexyz-shot-3.jpg", "assets/hexyz-shot-4.jpg", "assets/hexyz-shot-5.jpg"]
};
/* Tampilkan slide tertentu pada satu slideshow. */
function showSlide(cw, idx) {
  var slides = cw.querySelectorAll(".cover-slide");
  if (slides.length < 2) return;
  var next = ((idx % slides.length) + slides.length) % slides.length;
  slides.forEach(function (s, i) { s.classList.toggle("on", i === next); });
  var dots = cw.querySelectorAll(".cover-dots i");
  dots.forEach(function (d, i) { d.classList.toggle("on", i === next); });
  var bgEl = cw.querySelector(".cover-bg");
  if (bgEl) bgEl.src = slides[next].src;
  cw.setAttribute("data-slide", String(next));
}
/* Satu pengatur global: majukan semua slideshow yang sedang tampil. */
setInterval(function () {
  if (document.hidden) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".cover-slideshow").forEach(function (cw) {
    if (cw.getAttribute("data-auto-done") === "1") return;
    if (Number(cw.getAttribute("data-paused-until") || 0) > Date.now()) return;
    var cur = Number(cw.getAttribute("data-slide") || 0);
    var total = cw.querySelectorAll(".cover-slide").length;
    showSlide(cw, cur + 1);
    if (total > 1 && cur + 1 >= total) cw.setAttribute("data-auto-done", "1");
  });
}, 4200);
var ORDER = ["crimson-gem-saga", "persona-3-portable", "mystic-chronicles", "brandish-the-dark-revenant", "star-ocean-second-evolution", "lunar-silver-star-harmony", "brave-story-new-traveler"];
var KIND_LABEL = { translation: "Terjemahan", review: "Peninjauan", finalization: "Finalisasi", qa: "QA", build: "Build", verification: "Verifikasi", release: "Rilis" };

var state = { projects: [], stats: {}, releases: {}, releaseKeys: {}, builds: {}, history: {}, events: [], downloadCounts: Object.assign({}, DOWNLOAD_COUNT_FALLBACK), lastSync: null, query: "", filter: "all", source: "memuat" };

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
  return (b / 1000000).toFixed(2).replace(".", ",") + " MB (xdelta)";
}
function fmtDate(iso) {
  if (!iso) return "—";
  var d = new Date(iso);
  return d.toLocaleString("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jayapura" }) + " WIT";
}
function badge(status, label) {
  var b = el("span", "badge " + status);
  b.appendChild(el("span", "pulse"));
  b.setAttribute("role", "img");
  b.setAttribute("aria-label", status === "ready" ? "Sudah Rilis" : "Belum Rilis");
  b.title = status === "ready" ? "Sudah Rilis" : "Belum Rilis";
  return b;
}
function statsOf(p) { return state.stats[p.id] || {}; }
function displayPct(p) {
  var s = statsOf(p);
  return s.coverage_pct == null ? 0 : s.coverage_pct;
}
function displayPctText(p) {
  var s = statsOf(p);
  var t = Number(s.translated), tot = Number(s.total_in_scope);
  if (tot > 0 && t < tot) {
    var floored = Math.floor((t / tot) * 10000) / 100;
    return floored.toFixed(2).replace(".", ",") + "%";
  }
  return displayPct(p) + "%";
}
function displayTranslated(p) {
  var s = statsOf(p);
  return s.translated;
}
function displayTotal(p) {
  var s = statsOf(p);
  return s.total_in_scope;
}
function platformLabel(p) {
  var base = p.platform || "PSP";
  var bits = [p.region || "USA"];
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
function validDownloadCount(value) {
  var n = Number(value);
  return Number.isInteger(n) && n >= 0 ? n : null;
}
function releaseAssetKey(url) {
  try {
    var parsed = new URL(url);
    var match = parsed.pathname.match(/\/releases\/download\/([^/]+)\/(.+)$/);
    return match ? decodeURIComponent(match[1]) + "/" + decodeURIComponent(match[2]) : null;
  } catch (e) {
    return null;
  }
}
function totalDownloadCount(projectId) {
  var keys = state.releaseKeys[projectId] || [];
  var total = 0, found = false;
  keys.forEach(function (key) {
    var count = validDownloadCount(state.downloadCounts[key]);
    if (count != null) { total += count; found = true; }
  });
  return found && total > 0 ? total : null;
}
function downloadCountFor(p) {
  if (!p || p.status !== "ready") return null;
  return totalDownloadCount(p.id);
}
function refreshDownloadCountLabels() {
  document.querySelectorAll("[data-download-count-project]").forEach(function (node) {
    var count = totalDownloadCount(node.getAttribute("data-download-count-project"));
    if (count != null) node.textContent = fmt(count);
  });
}
function fetchDownloadCounts() {
  return fetch(GITHUB_RELEASES_API, { headers: { Accept: "application/vnd.github+json" } })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
    .then(function (releases) {
      if (!Array.isArray(releases)) throw new Error("Respons GitHub tidak valid");
      var live = {};
      releases.forEach(function (release) {
        if (!release || !release.tag_name || !Array.isArray(release.assets)) return;
        release.assets.forEach(function (asset) {
          if (!asset || !asset.name) return;
          var count = validDownloadCount(asset.download_count);
          if (count != null) live[String(release.tag_name) + "/" + String(asset.name)] = count;
        });
      });
      var before = {};
      state.projects.forEach(function (p) { before[p.id] = downloadCountFor(p); });
      Object.keys(live).forEach(function (key) { state.downloadCounts[key] = Math.max(live[key], state.downloadCounts[key] || 0); });
      var needsRender = state.projects.some(function (p) {
        return before[p.id] == null && downloadCountFor(p) != null;
      });
      refreshDownloadCountLabels();
      renderPopular();
      if (needsRender) {
        renderDownloads();
        renderProgress();
      }
    })
    .catch(function () { /* angka cadangan terverifikasi tetap ditampilkan */ });
}
function latestBuild(p) {
  var list = state.builds[p.id] || [];
  return list.length ? list[0] : null;
}

function testInfo(p) {
  var rel = releaseOf(p);
  var b = latestBuild(p);
  var version = rel ? rel.version_label : (b ? b.version_label : (p.slug === "brandish-the-dark-revenant" ? "v7" : ""));
  if (!version) return "";
  var recorded = rel && rel.playtest_pass_count != null ? rel.playtest_pass_count
    : (b && b.playtest_pass_count != null ? b.playtest_pass_count : null);
  if (recorded != null) {
    if (recorded >= 6) return "Uji main " + version + " lolos 6/6 modul.";
    if (recorded > 0) return "Uji main " + version + " lolos " + recorded + " dari 6 modul.";
    return "Uji main " + version + " belum tercatat.";
  }
  var groups = groupEvents(state.events).filter(function (g) {
    return g.cat === "playtest" && g.pid === p.id && g.version === version;
  });
  var pass = groups.reduce(function (n, g) { return n + g.pass; }, 0);
  var fail = groups.reduce(function (n, g) { return n + g.fail; }, 0);
  if (pass >= 6 && !fail) return "Uji main " + version + " lolos 6/6 modul.";
  if (pass || fail) return "Uji main " + version + " lolos " + pass + " dari 6 modul" + (fail ? ", " + fail + " gagal" : "") + ".";
  return "Uji main " + version + " belum tercatat.";
}
function checksumBlock(d) {
  var det = el("details", "checksum");
  det.appendChild(el("summary", null, "Checksum"));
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
  head.appendChild(el("strong", null, b.version_label + " · " + fmtBytes(b.xdelta_size).replace(" (xdelta)", "")));
  head.appendChild(el("span", "build-status" + (b.verification_status === "valid" ? " ready" : ""), verificationLabel(b.verification_status)));
  entry.appendChild(head);
  entry.appendChild(el("div", "build-date", fmtDate(b.built_at)));
  return entry;
}


var GAME_INFO = {
  "mystic-chronicles": ["RPG", "USA", "2013", "Hit-Point", "Natsume"],
  "persona-3-portable": ["RPG", "USA", "2010", "Atlus", "Atlus USA"],
  "crimson-gem-saga": ["RPG", "USA", "2009", "IronNos", "Atlus USA"],
  "star-ocean-second-evolution": ["RPG", "USA", "2009", "tri-Ace", "Square Enix"],
  "lunar-silver-star-harmony": ["RPG", "USA", "2010", "Game Arts", "Xseed Games"],
  "brave-story-new-traveler": ["RPG", "USA", "2007", "Game Republic", "Xseed Games"],
  "brandish-the-dark-revenant": ["Action RPG", "USA", "2015", "Nihon Falcom", "Xseed Games"],
  "7th-dragon-2020": ["RPG", "Japan", "2011", "Imageepoch", "Sega"],
  "popolocrois": ["RPG", "USA", "2005", "Epics / Sugar & Rockets", "Agetec"],
  "ys-the-oath-in-felghana": ["Action RPG", "USA", "2010", "Nihon Falcom", "Xseed Games"],
  "trails-in-the-sky": ["RPG", "USA", "2011", "Nihon Falcom", "Xseed Games"],
  "ragnarok-tactics": ["Tactical RPG", "USA", "2012", "Apollosoft", "Aksys Games"],
  "monster-hunter-freedom-unite": ["Action RPG", "USA", "2009", "Capcom", "Capcom"],
  "monster-kingdom-jewel-summoner": ["RPG", "USA", "2007", "Gaia", "Atlus"],
  "hexyz-force": ["RPG", "USA", "2010", "Sting Entertainment", "Atlus"],
  "shiren-the-wanderer-4-plus": ["Roguelike RPG", "Japan", "2012", "Chunsoft", "Spike Chunsoft"],
  "la-pucelle-ragnarok": ["Tactical RPG", "Japan", "2009", "Nippon Ichi Software", "Nippon Ichi Software"],
  "tales-of-eternia": ["RPG", "Europe", "2006", "Namco", "Ubisoft"],
  "growlanser-wayfarer-of-time": ["Tactical RPG", "USA", "2012", "Career Soft", "Atlus USA"],
  "jeanne-darc": ["Tactical RPG", "USA", "2007", "Level-5", "Sony Computer Entertainment"],
  "phantom-kingdom-portable": ["Tactical RPG", "Japan", "2011", "Nippon Ichi Software", "Nippon Ichi Software"],
  "innocent-life": ["Simulasi pertanian", "USA", "2007", "ArtePiazza", "Natsume"],
  "princess-crown": ["Action RPG", "Japan", "2005", "Atlus", "Atlus"],
  "shining-ark": ["RPG", "Japan", "2013", "Media.Vision", "Sega"],
  "wild-arms-xf": ["Tactical RPG", "USA", "2008", "Media.Vision", "Xseed Games"]
};

function detailBlock(p) {
  if (p.status !== "ready") return statsBlock(p);
  var det = el("details", "checksum detail-stats");
  det.appendChild(el("summary", null, "Informasi Game"));
  var gi = GAME_INFO[p.slug] || ["RPG", "USA", "—", "—", "—"];
  var downloadCount = downloadCountFor(p);
  var rows = [
    ["Genre", gi[0]], ["Platform", "PSP"],
    ["Region", gi[1]], ["Tahun rilis", gi[2]],
    ["Developer", gi[3]], ["Publisher", gi[4]],
    ["Bahasa", "Indonesia (patch)"],
    ["Unduhan", downloadCount != null ? fmt(downloadCount) : "—"]
  ];
  var grid = el("div", "info-grid");
  rows.forEach(function (r) {
    var cell = el("div", "info-cell");
    cell.appendChild(el("div", "info-label", r[0]));
    var value = el("div", "info-value", r[1]);
    if (r[0] === "Unduhan") value.setAttribute("data-download-count-project", String(p.id));
    cell.appendChild(value);
    grid.appendChild(cell);
  });
  det.appendChild(grid);
  var d = downloadData(p);
  var builds = state.builds[p.id] || [];
  if (builds.length) {
    var shown = builds[0];
    var heading = "Patch terbaru";
    if (d && d.version) {
      var released = builds.filter(function (b) { return b.version_label === d.version; })[0];
      if (released) { shown = released; heading = "Patch rilis"; }
    }
    det.appendChild(el("h4", null, heading));
    det.appendChild(buildEntry(shown, true));
  }
  return det;
}

function statsBlock(p) {
  var s = statsOf(p);
  var det = el("details", "checksum detail-stats");
  det.appendChild(el("summary", null, "Statistik & riwayat"));
  var dl = el("dl");
  var rows = [
    ["Diterjemahkan", fmt(s.translated) + "/" + fmt(s.total_in_scope) + " baris"]
  ];
  if (Number(s.final_count) > 0) rows.push(["Final", fmt(s.final_count) + " baris"]);
  if (Number(s.draft_count) > 0) rows.push(["Draf", fmt(s.draft_count) + " baris"]);
  if (Number(s.review_count) > 0) rows.push(["Peninjauan", fmt(s.review_count) + " baris"]);
  if (Number(s.untranslated) > 0) rows.push(["Belum", fmt(s.untranslated) + " baris"]);
  rows.forEach(function (r) {
    dl.appendChild(el("dt", null, r[0]));
    var dd = el("dd");
    dd.appendChild(el("span", null, r[1]));
    dl.appendChild(dd);
  });
  det.appendChild(dl);
  var builds = state.builds[p.id] || [];
  if (builds.length) {
    det.appendChild(el("h4", null, "Patch terbaru"));
    det.appendChild(buildEntry(builds[0], true));
  }
  return det;
}

function gameCard(p, withDownload) {
  var s = statsOf(p);
  var pct = displayPct(p);
  var card = el("article", "game-card"); card.id = "game-" + p.slug;

  var cw = el("div", "cover-wrap");
  var shots = (COVER_SLIDESHOWS[p.slug] || []).slice(0, 5);
  if (shots.length > 1) {
    cw.classList.add("cover-slideshow");
    cw.setAttribute("data-slide", "0");
    var sbg = el("img", "cover-bg");
    sbg.src = shots[0];
    sbg.alt = "";
    sbg.setAttribute("aria-hidden", "true");
    sbg.loading = "lazy";
    cw.appendChild(sbg);
    shots.forEach(function (src, i) {
      var s = el("img", "cover-slide" + (i === 0 ? " on" : ""));
      s.src = src;
      s.alt = "Tangkapan layar " + p.name;
      s.draggable = false;
      s.loading = i === 0 ? "eager" : "lazy";
      s.addEventListener("error", function () { s.remove(); });
      cw.appendChild(s);
    });
    var dots = el("div", "cover-dots");
    dots.setAttribute("aria-hidden", "true");
    shots.forEach(function (_, i) { dots.appendChild(el("i", i === 0 ? "on" : null)); });
    cw.appendChild(dots);
    /* Geser (sentuh/seret) untuk berpindah gambar; otomatis tetap berjalan sesudah jeda. */
    var swipeStartX = null;
    cw.addEventListener("pointerdown", function (e) {
      swipeStartX = e.clientX;
      cw.setAttribute("data-paused-until", String(Date.now() + 8000));
    });
    cw.addEventListener("pointerup", function (e) {
      if (swipeStartX == null) return;
      var dx = e.clientX - swipeStartX;
      swipeStartX = null;
      if (Math.abs(dx) < 40) return;
      var cur = Number(cw.getAttribute("data-slide") || 0);
      showSlide(cw, cur + (dx < 0 ? 1 : -1));
      cw.setAttribute("data-paused-until", String(Date.now() + 8000));
    });
    cw.addEventListener("pointercancel", function () { swipeStartX = null; });
    /* Titik indikator bisa diketuk untuk melompat ke gambar tertentu. */
    dots.addEventListener("click", function (e) {
      var idx = Array.prototype.indexOf.call(dots.children, e.target);
      if (idx < 0) return;
      showSlide(cw, idx);
      cw.setAttribute("data-paused-until", String(Date.now() + 8000));
    });
  } else {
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
  }
  card.appendChild(cw);

  var body = el("div", "card-body");
  var titleRow = el("div", "title-row");
  var RECENT_UPDATES = { "popolocrois": "2027-01-02" };
  var hasUpdate = RECENT_UPDATES[p.slug] && new Date() < new Date(RECENT_UPDATES[p.slug] + "T23:59:59+09:00");
  if (!hasUpdate) {
    var nameDot = badge(p.status, p.status_label);
    nameDot.classList.add("inname");
    titleRow.appendChild(nameDot);
  }
  var nameLink = el("a", "game-link", p.name);
  if (GAME_PAGES[p.slug]) nameLink.href = GAME_PAGES[p.slug];
  var nameH = el("h3");
  nameH.appendChild(nameLink);
  titleRow.appendChild(nameH);
  if (hasUpdate) {
    nameH.appendChild(document.createTextNode(" "));
    nameH.appendChild(el("span", "update-label", "UPDATE"));
  }

  body.appendChild(titleRow);

  if (!withDownload) {
    var ml = el("div", "meta-line");
    ml.appendChild(el("span", null, platformLabel(p)));
    body.appendChild(ml);

    var pr = el("div", "progress-row");
    pr.appendChild(el("span", null, "Progres terjemahan"));
    pr.appendChild(el("span", "pct", displayPctText(p)));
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

    var ti = testInfo(p);
    if (ti) body.appendChild(el("div", "note", ti));
    if (p.note && !ti) {
      body.appendChild(el("div", "note", p.note));
    }
  }

  var actions = el("div", "card-actions");
  var d = downloadData(p);
  var detailGroup = el("div", "detail-group");
  var duo = null;
  if (withDownload && p.status === "ready" && d) {
    duo = el("div", "btn-duo");
    var a = el("a", "btn", "Link patch");
    a.href = d.url;
    duo.appendChild(a);
    actions.appendChild(duo);
    detailGroup.appendChild(checksumBlock(d));
  }
  if (GAME_LINKS[p.slug]) {
    var gameLink = el("a", "btn", "Link game");
    gameLink.href = GAME_LINKS[p.slug];
    gameLink.target = "_blank";
    gameLink.rel = "noopener noreferrer";
    (duo || actions).appendChild(gameLink);
  }
  if (withDownload && p.status === "ready" && d) {
    var reqBtn = el("button", "btn", "Req game");
    reqBtn.type = "button";
    reqBtn.addEventListener("click", function () { openRequestModal(); });
    duo.appendChild(reqBtn);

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
  card.style.cursor = "pointer";
  var cardDownX = null, cardDownY = null;
  card.addEventListener("pointerdown", function (e) { cardDownX = e.clientX; cardDownY = e.clientY; });
  card.addEventListener("click", function (e) {
    if (cardDownX != null && (Math.abs(e.clientX - cardDownX) > 8 || Math.abs(e.clientY - cardDownY) > 8)) return;
    if (e.target.closest("a, button, details, summary, input, textarea, select")) return;
    var page = GAME_PAGES[p.slug];
    if (page) window.location.href = page;
  });
  return card;
}

function glitchText(text) {
  var wrap = el("span", "glitch");
  wrap.appendChild(el("span", "g-main", text));
  var red = el("span", "g-layer g-red", text); red.setAttribute("aria-hidden", "true");
  var cyan = el("span", "g-layer g-cyan", text); cyan.setAttribute("aria-hidden", "true");
  wrap.appendChild(red); wrap.appendChild(cyan);
  return wrap;
}

var reqState = { sending: false, openedAt: 0 };

document.addEventListener("DOMContentLoaded", function () { var n = document.getElementById("navReq"); if (n) n.addEventListener("click", function (e) { e.preventDefault(); openRequestModal(); }); });
function openRequestModal() {
  var modal = document.getElementById("reqModal");
  if (!modal) return;
  var status = document.getElementById("reqStatus");
  status.textContent = ""; status.className = "bug-status";
  modal.hidden = false;
  modal.classList.add("open");
  reqState.openedAt = Date.now();
  document.getElementById("reqGame").focus();
}

function closeRequestModal() {
  var modal = document.getElementById("reqModal");
  modal.classList.remove("open");
  modal.hidden = true;
}


function sendGameRequest() {
  if (reqState.sending) return;
  var status = document.getElementById("reqStatus");
  var game = document.getElementById("reqGame").value.trim();
  function fail(msg) { status.textContent = msg; status.className = "bug-status err"; reqState.sending = false; }
  if (game.length < 2) { fail("Tulis nama game-nya dulu ya."); return; }
  var honeypot = document.getElementById("reqWebsite");
  if ((honeypot && honeypot.value) || (reqState.openedAt && Date.now() - reqState.openedAt < 2000)) {
    status.textContent = "Terima kasih! Request-mu sudah terkirim.";
    status.className = "bug-status ok";
    setTimeout(closeRequestModal, 1800);
    return;
  }
  reqState.sending = true;
  status.textContent = "Mengirim…"; status.className = "bug-status";
  fetch(SUPABASE_URL + "/rest/v1/game_requests", {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify({ game_name: game })
  }).then(function (res) {
    if (!res.ok) throw new Error("http " + res.status);
    status.textContent = "Terima kasih! Request-mu sudah terkirim.";
    status.className = "bug-status ok";
    document.getElementById("reqGame").value = "";
    reqState.sending = false;
      setTimeout(closeRequestModal, 2200);
  }).catch(function (err) {
    if (err && /^http (400|401|403|409|429)/.test(err.message)) {
      fail("Request-mu belum bisa dikirim. Periksa nama game-nya (tanpa tautan ya), lalu coba lagi nanti.");
    } else {
      fail("Gagal mengirim. Periksa koneksimu lalu coba lagi ya.");
    }
  });
}

function initRequestModal() {
  var modal = document.getElementById("reqModal");
  if (!modal) return;
  document.getElementById("reqClose").addEventListener("click", closeRequestModal);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeRequestModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && modal.classList.contains("open")) closeRequestModal(); });
  document.getElementById("reqSend").addEventListener("click", sendGameRequest);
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
  var ready = state.projects.filter(function (p) { return p.status === "ready"; })
    .sort(byReleaseRecency);
  var shown = state.showAllDownloads ? ready : ready.slice(0, 5);
  shown.forEach(function (p) { grid.appendChild(gameCard(p, true)); });
  var oldBtn = document.getElementById("download-more");
  if (oldBtn) oldBtn.remove();
  if (ready.length > 5) {
    var moreBtn = el("button", "more-btn", state.showAllDownloads ? "Tutup" : "Selanjutnya");
    moreBtn.id = "download-more";
    moreBtn.type = "button";
    moreBtn.addEventListener("click", function () {
      state.showAllDownloads = !state.showAllDownloads;
      renderDownloads();
      if (!state.showAllDownloads) {
        var sec = document.getElementById("download-grid");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    grid.parentNode.insertBefore(moreBtn, grid.nextSibling);
  }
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

function renderPopular() {
  var track = document.getElementById("pop-track");
  var view = document.getElementById("pop-view");
  if (!track || !view) return;
  var ready = state.projects.filter(function (p) { return p.status === "ready" && GAME_PAGES[p.slug] && (downloadCountFor(p) || 0) >= 20; })
    .sort(function (x, y) { return (downloadCountFor(y) || 0) - (downloadCountFor(x) || 0); });
  var section = document.getElementById("populer");
  if (section) section.hidden = ready.length === 0;
  /* Geser manual kiri-kanan (scroll horizontal bawaan), diam di tempat,
     berhenti di ujung: daftar tidak digandakan dan tidak berjalan sendiri. */
  var keepScroll = view.scrollLeft || 0;
  track.textContent = "";
  ready.forEach(function (p) {
    var a = el("a", "pop-item"); a.href = GAME_PAGES[p.slug]; a.draggable = false; a.setAttribute("aria-label", p.name);
    var im = el("img"); im.src = p.cover_url || ("assets/" + p.slug + ".jpg"); im.alt = p.name; im.loading = "lazy"; im.draggable = false;
    im.addEventListener("error", function () { im.remove(); });
    a.appendChild(im);
    track.appendChild(a);
  });
  view.scrollLeft = keepScroll;
  if (view._popFade) view._popFade();
  if (view.getAttribute("data-pop-init")) return;
  view.setAttribute("data-pop-init", "1");
  /* Tepi memudar hanya ke arah yang masih bisa digeser. */
  function popFade() {
    var max = view.scrollWidth - view.clientWidth;
    view.classList.toggle("pop-fade-l", view.scrollLeft > 4);
    view.classList.toggle("pop-fade-r", view.scrollLeft < max - 4);
  }
  view._popFade = popFade;
  popFade();
  view.addEventListener("scroll", popFade, { passive: true });
  window.addEventListener("resize", popFade);
  /* Seret dengan mouse di desktop; sentuhan memakai geser bawaan browser. */
  var dragging = false, startX = 0, startScroll = 0, moved = 0;
  view.addEventListener("pointerdown", function (e) {
    if (e.pointerType && e.pointerType !== "mouse") return;
    dragging = true; moved = 0; startX = e.clientX; startScroll = view.scrollLeft;
    view.classList.add("pop-dragging");
    try { view.setPointerCapture(e.pointerId); } catch (err) {}
  });
  view.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var d = e.clientX - startX;
    moved = Math.max(moved, Math.abs(d));
    view.scrollLeft = startScroll - d;
  });
  function endDrag() { dragging = false; view.classList.remove("pop-dragging"); }
  view.addEventListener("pointerup", endDrag);
  view.addEventListener("pointercancel", endDrag);
  /* Ketuk sampul membuka halaman game; klik sesudah menyeret tidak membuka. */
  view.addEventListener("click", function (e) {
    if (moved > 8 && e.detail > 0) { e.preventDefault(); e.stopPropagation(); }
    moved = 0;
  }, true);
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
  /* Sama seperti Patch Siap Diunduh: 5 pertama, sisanya tombol
     "Selanjutnya" (berubah "Tutup" saat dibuka). Saat mencari/memfilter,
     semua hasil cocok ditampilkan agar tidak ada yang tersembunyi. */
  var searching = state.query !== "" || state.filter !== "all";
  var shown = (state.showAllProgress || searching) ? list : list.slice(0, 5);
  shown.forEach(function (p) { grid.appendChild(gameCard(p, false)); });
  empty.hidden = list.length > 0;
  var oldBtn = document.getElementById("progress-more");
  if (oldBtn) oldBtn.remove();
  if (!searching && list.length > 5) {
    var moreBtn = el("button", "more-btn", state.showAllProgress ? "Tutup" : "Selanjutnya");
    moreBtn.id = "progress-more";
    moreBtn.type = "button";
    moreBtn.addEventListener("click", function () {
      state.showAllProgress = !state.showAllProgress;
      renderProgress();
      if (!state.showAllProgress) {
        var sec = document.getElementById("progress-grid");
        if (sec) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
    grid.parentNode.insertBefore(moreBtn, grid.nextSibling);
  }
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
function projectName(pid) {
  var proj = state.projects.filter(function (p) { return p.id === pid; })[0];
  return proj ? proj.name : "Patch ID";
}
function moduleLabel(name) {
  var labels = {
    "Boot": "Memulai game", "Pemuatan Adegan": "Pemuatan adegan", "Menu": "Menu", "Dialog": "Dialog", "Font": "Huruf",
    "Text Overflow": "Teks tidak meluber", "Save/Load": "Simpan/Muat"
  };
  return labels[name] || name;
}
function cleanActivityText(text) {
  var s = String(text || "");
  s = s.replace(/https?:\/\/\S+/gi, "");
  s = s.replace(/\b(?:xdelta\s+)?Drive id\s+[A-Za-z0-9_-]+/gi, "file patch");
  s = s.replace(/"[^"]+\.csv"/gi, "berkas terjemahan");
  s = s.replace(/\b[\w.-]+\.csv\b/gi, "berkas terjemahan");
  /* Istilah internal catatan uji diterjemahkan ke bahasa publik. */
  s = s.replace(/\bapply_check\b/gi, "pemeriksaan pemasangan patch");
  s = s.replace(/\bstring ID\b/gi, "teks");
  s = s.replace(/\bbattle test\b/gi, "uji pertarungan");
  s = s.replace(/\bTOC\s*\/\s*INDEX\b/gi, "daftar isi berkas game");
  s = s.replace(/\bTOC FileSize\b/gi, "ukuran daftar isi berkas game");
  s = s.replace(/\bTOC\b/gi, "daftar isi berkas game");
  s = s.replace(/\bINDEX\b/gi, "daftar isi berkas game");
  s = s.replace(/\bISO USA bersih\b/gi, "ISO USA asli");
  s = s.replace(/\bMD5 cocok katalog\b/gi, "MD5 cocok dengan data acuan");
  /* Laporan awal Persona v3 belum merinci modul lain, tetapi enam
     catatan modul tercatat dan konfirmasi berikutnya menyatakan dialog,
     menu, huruf, teks tidak meluber, dan simpan/muat aman. */
  s = s.replace(/Modul dialog\/menu\/font\/overflow\/save-load belum dirinci big pada laporan ini\.?/gi,
    "Modul dialog, menu, huruf, teks tidak meluber, dan simpan/muat kemudian dikonfirmasi aman oleh penguji.");
  /* Persona v1 gagal mulai; catatan lama yang menyebutnya dirilis
     tidak boleh dibaca sebagai rilis publik yang berhasil. */
  s = s.replace(/Patch Persona 3 Portable v1 dirilis(?: \d{1,2} [A-Za-z]+ \d{4})?/gi, "Patch Persona 3 Portable v1");
  /* Nilai 8 heksadesimal adalah CRC32, bukan MD5 (32 heksadesimal). */
  s = s.replace(/\bMD5\s+([0-9a-f]{8})(?![0-9a-f])/gi, "CRC32 hasil patch $1");
  s = s.replace(/\s*•\s*SHA-256\s+[0-9a-f]+…/gi, "");
  s = s.replace(/Verifikasi integritas distribusi/gi, "Pemeriksaan kesiapan rilis");
  s = s.replace(/Verifikasi distribusi/gi, "Pemeriksaan kesiapan rilis");
  s = s.replace(/gerbang distribusi/gi, "pemeriksaan kesiapan rilis");
  s = s.replace(/distribusi konsisten/gi, "pemeriksaan kesiapan rilis lolos");
  s = s.replace(/:\s*KONSISTEN\b/gi, ": lolos");
  s = s.replace(/:\s*BERMASALAH\b/gi, ": ditemukan masalah");
  s = s.replace(/(\d+) baris pemeriksaan/gi, "$1 pemeriksaan");
  s = s.replace(/verifikasi statis/gi, "pemeriksaan berkas");
  s = s.replace(/terverifikasi statis/gi, "lolos pemeriksaan berkas");
  s = s.replace(/Manifes file build eksternal/gi, "Daftar berkas build");
  s = s.replace(/\bmanifes\b/gi, "daftar berkas");
  s = s.replace(/\bin-Studio\b/gi, "di Patch ID");
  s = s.replace(/Cakupan Scope/gi, "Baris bukan target terjemahan");
  s = s.replace(/DI LUAR cakupan/gi, "di luar target terjemahan");
  s = s.replace(/\bscope\b/gi, "target terjemahan");
  s = s.replace(/'[^']*\bkit\b[^']*'/gi, "konfirmasi penguji");
  s = s.replace(/"[^"]*\bkit\b[^"]*"/gi, "konfirmasi penguji");
  s = s.replace(/\b(Laporan|Konfirmasi|Screenshot|Video|Playtest|Uji main|Uji) big\b/gi, "$1 penguji");
  s = s.replace(/\boleh big\b/gi, "oleh penguji");
  s = s.replace(/\bbig (menyatakan|melaporkan|menyebutkan)\b/gi, "penguji $1");
  /* Nama internal penguji tidak ditampilkan ke publik. */
  s = s.replace(/\bbig\b/gi, "penguji");
  s = s.replace(/\bbuild [0-9a-f]{8}\b/gi, "build ini");
  s = s.replace(/black screen/gi, "layar hitam");
  s = s.replace(/\bglyph\b/gi, "huruf");
  s = s.replace(/\bglif\b/gi, "huruf");
  s = s.replace(/name entry/gi, "layar nama");
  s = s.replace(/label tempur/gi, "label pertarungan");
  s = s.replace(/\bPASS\b/g, "lolos").replace(/\bFAIL\b/g, "gagal");
  s = s.replace(/\bfont\b/gi, "huruf").replace(/save\/load/gi, "simpan/muat");
  s = s.replace(/\s*\(FPS [\d.]+\)/gi, "");
  s = s.replace(/\bgame crash Invalid Memory Access Write Word at ([0-9a-f]+)(?: \(sz: \d+\))?, PC ([0-9a-f]+)/gi,
    "game berhenti (kode teknis $1, PC $2)");
  s = s.replace(/Invalid Memory Access Write Word at ([0-9a-f]+)(?: \(sz: \d+\))?, PC ([0-9a-f]+)(?: \(text\+[0-9a-f]+\))?(?:, RA ([0-9a-f]+))?/gi,
    function (_m, code, pc, ra) {
      return "game berhenti (kode teknis " + code + ", PC " + pc + (ra ? ", RA " + ra : "") + ")";
    });
  s = s.replace(/CPU Jump to [0-9a-f]+/gi, "game keluar ke alamat tidak valid");
  s = s.replace(/\bgame crash\b/gi, "game berhenti");
  s = s.replace(/Invalid Memory Access Write Word(?: at [0-9a-f]+)?/gi, "game berhenti");
  s = s.replace(/Write Word [0-9a-f]+, PC text\+0x[0-9a-f]+/gi, "game berhenti");
  s = s.replace(/\bberhentit\b/gi, "berhenti");
  s = s.replace(/\bcrash\b/gi, "berhenti");
  s = s.replace(/EBOOT re-sign[^.;]*/gi, "patch terpasang");
  s = s.replace(/\bDraft\b/g, "Draf");
  s = s.replace(/\bstrings?\b/gi, "baris");
  s = s.replace(/\s+([,.;:])/g, "$1").replace(/\s{2,}/g, " ").trim();
  return s;
}
function shortEvidence(summary) {
  var s = String(summary || "");
  var i = s.indexOf("— ");
  if (i >= 0) s = s.slice(i + 2);
  s = cleanActivityText(s);
  s = s.replace(/^(Laporan|Konfirmasi|Screenshot|Video|Playtest|Uji main) penguji .*?WIT(?: \([^)]*CRC32 [0-9a-f]+\))?:\s*/i, "");
  s = s.replace(/^(Laporan|Konfirmasi|Screenshot|Video|Playtest|Uji main) penguji [^:]*:\s*/i, "");
  s = s.replace(/^\d{1,2}(?:[.:]\d{2})?(?:–\d{1,2}[.:]\d{2})?\s*WIT(?: di chat utama)?:\s*/i, "");
  s = s.replace(/^\d{1,2}:\d{2} WIT:\s*/i, "");
  s = s.replace(/\s*\((?:v\d+ )?CRC32 [0-9a-f]+\)/gi, "");
  s = s.replace(/\s*\(uji main v\d+ CRC32 [0-9a-f]+\)/gi, "");
  s = s.replace(/\s*pada uji main v\d+/i, "");
  /* Data lama dapat berakhir di tengah kata karena evidence pernah
     dipotong sebelum masuk feed. Tampilkan hanya kalimat utuh terakhir
     yang tersedia; jangan menebak kelanjutan atau hash yang terpotong. */
  if (s && !/[.!?…]["'”’)]?$/.test(s)) {
    var lastSentence = Math.max(s.lastIndexOf(". "), s.lastIndexOf("! "), s.lastIndexOf("? "));
    if (lastSentence >= 0) s = s.slice(0, lastSentence + 1);
    else {
      var openParen = s.lastIndexOf(" (");
      if (openParen > 0 && s.indexOf(")", openParen) === -1) s = s.slice(0, openParen).trim();
      if (!/[.!?…]["'”’)]?$/.test(s)) {
        var clause = Math.max(s.lastIndexOf("; "), s.lastIndexOf(" — "), s.lastIndexOf(", "));
        if (clause > 40) s = s.slice(0, clause).trim();
      }
      if (s && !/[.!?…]["'”’)]?$/.test(s)) s += ".";
    }
  }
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
  var scopeDayCounts = {};
  var releaseCheckKeys = {};
  var passedReleaseChecks = {};
  events.forEach(function (e) {
    if (e.kind === "finalization" && countOf(e.summary) > 0) histFinalDays[e.project_id + "|" + dayKey(e.occurred_at)] = true;
    if (/^Cakupan Scope/.test(String(e.summary || ""))) {
      var scopeKey = e.project_id + "|" + dayKey(e.occurred_at);
      scopeDayCounts[scopeKey] = (scopeDayCounts[scopeKey] || 0) + countOf(e.summary);
    }
    var rc = String(e.summary || "").match(/^Verifikasi integritas distribusi versi (\S+?):/);
    if (e.kind === "release" && rc) {
      releaseCheckKeys[e.project_id + "|" + e.occurred_at + "|" + rc[1]] = true;
      if (!/BERMASALAH/.test(String(e.summary || ""))) passedReleaseChecks[e.project_id + "|" + rc[1]] = true;
    }
  });
  events.forEach(function (e) {
    var summary = String(e.summary || "");
    var day = dayKey(e.occurred_at);
    var name = projectName(e.project_id);
    /* Sampul adalah perubahan tampilan situs, bukan aktivitas patch. */
    if (/^Cover otomatis/.test(summary)) return;
    if (/^Persetujuan manual:/.test(summary)) return;
    /* Penanda rollback hanya catatan internal; sumbernya menyatakan
       penerapan manual dan tidak ada versi yang diubah. */
    if (/^Rollback ditandai/.test(summary)) return;
    /* Finalisasi tanpa perubahan tidak memberi informasi ke pengunjung. */
    if ((e.kind === "finalization" || /Finalisasi/.test(summary)) && countOf(summary) === 0) return;
    var pt = summary.match(/^Playtest (.+?) Test versi (\S+?): (PASS|FAIL)/);
    if (pt) {
      var k1 = "pt|" + e.project_id + "|" + pt[2] + "|" + day;
      if (!byKey[k1]) {
        byKey[k1] = { cat: "playtest", kind: "verification", pid: e.project_id, day: day, at: e.occurred_at, version: pt[2], pass: 0, fail: 0, chips: [], details: [], modules: {}, notes: [] };
        groups.push(byKey[k1]);
      }
      var g1 = byKey[k1];
      g1.notes.push(summary);
      var prev = g1.modules[pt[1]];
      if (!prev || String(e.occurred_at) >= String(prev.at)) {
        g1.modules[pt[1]] = { ok: pt[3] === "PASS", at: e.occurred_at, detail: moduleLabel(pt[1]) + ": " + shortEvidence(summary) };
      }
      return;
    }
    var isCount = ((e.kind === "translation" || e.kind === "finalization") && /baris menjadi (Draft|Draf|Final)/.test(summary) || (e.kind === "review" && /Finalisasi massal/.test(summary))) && countOf(summary) > 0;
    if (isCount && e.kind === "review" && /Finalisasi/.test(summary) && histFinalDays[e.project_id + "|" + day]) return;
    if (isCount) {
      var kind2 = /Finalisasi massal/.test(summary) ? "finalization" : e.kind;
      var k2 = "cnt|" + kind2 + "|" + e.project_id + "|" + day;
      if (!byKey[k2]) {
        byKey[k2] = { cat: "progress", kind: kind2, pid: e.project_id, day: day, at: e.occurred_at, count: 0 };
        groups.push(byKey[k2]);
      }
      byKey[k2].count += countOf(summary);
      return;
    }
    var ver = summary.match(/versi (\S+?)[.:]/);
    var version = ver ? ver[1] : "";
    var proj = state.projects.filter(function (x) { return x.id === e.project_id; })[0];
    var published = !!state.releases[e.project_id] || !!(proj && DOWNLOADS_FALLBACK[proj.slug]);
    if (/^(Impor awal|Pembaruan data terjemahan):/.test(summary)) {
      groups.push({ cat: "progress", kind: "translation", pid: e.project_id, day: day, at: e.occurred_at,
        title: (/^Impor awal/.test(summary) ? "Impor awal terjemahan — " : "Pembaruan data terjemahan — ") + name,
        sub: summary });
      return;
    }
    if (/^Impor CSV/.test(summary)) {
      var importMatch = summary.match(/:\s*([\d.]+)\s*baris/);
      var importCount = importMatch ? parseInt(importMatch[1].replace(/\./g, ""), 10) : 0;
      var stats = state.stats[e.project_id] || {};
      var held = stats.held_count || 0;
      var target = stats.total_in_scope || 0;
      var raw = stats.total_raw || 0;
      /* Impor khusus baris held dicatat lagi oleh peristiwa cakupan pada
         hari yang sama; satu entri cakupan cukup dan tidak boleh dibaca
         sebagai baris terjemahan yang baru dimasukkan. */
      if (/held_import/i.test(summary) && scopeDayCounts[e.project_id + "|" + day] === importCount) return;
      var importSub;
      if (importCount && raw && importCount === raw && held > 0 && target > 0) {
        importSub = fmt(importCount) + " baris data proyek dimasukkan pada impor awal: " +
          fmt(target) + " baris target terjemahan dan " + fmt(held) + " baris bukan target terjemahan.";
      } else if (/held_import/i.test(summary)) {
        importSub = fmt(importCount) + " baris bukan target terjemahan dimasukkan ke data proyek; bukan baris terjemahan.";
      } else {
        importSub = importCount
          ? fmt(importCount) + " baris data terjemahan dimasukkan atau diperbarui pada impor ini."
          : "Data terjemahan dimasukkan atau diperbarui pada impor ini.";
      }
      groups.push({
        cat: "progress", kind: "translation", pid: e.project_id, day: day, at: e.occurred_at,
        title: "Impor terjemahan — " + name,
        sub: importSub
      });
      return;
    }
    if (/baris ditandai bukan target terjemahan/.test(summary)) {
      groups.push({ cat: "progress", kind: "review", pid: e.project_id, day: day, at: e.occurred_at,
        title: "Baris bukan target terjemahan — " + name, sub: summary });
      return;
    }
    if (/^Cakupan Scope/.test(summary)) {
      var kScope = "scope|" + e.project_id + "|" + day;
      if (!byKey[kScope]) {
        byKey[kScope] = { cat: "progress", kind: "review", pid: e.project_id, day: day, at: e.occurred_at, scopeCount: 0 };
        groups.push(byKey[kScope]);
      }
      byKey[kScope].scopeCount += countOf(summary);
      return;
    }
    var publicCheck = summary.match(/^Pemeriksaan kesiapan rilis versi (\S+?):/);
    if (publicCheck) {
      groups.push({ cat: "release", kind: "release", pid: e.project_id, day: day, at: e.occurred_at,
        title: "Pemeriksaan kesiapan rilis " + publicCheck[1] + " — " + name, sub: summary });
      return;
    }
    var distCheck = summary.match(/^Verifikasi (?:integritas )?distribusi versi (\S+?):/);
    if (distCheck && e.kind === "verification" && releaseCheckKeys[e.project_id + "|" + e.occurred_at + "|" + distCheck[1]]) return;
    if (e.kind === "release" || distCheck) {
      var checkFailed = /BERMASALAH/.test(summary);
      var isReadiness = !!distCheck;
      var checkSub = cleanActivityText(summary.split(". ")[0].replace(/\.+$/, "")) + ".";
      if (isReadiness && !checkFailed) {
        var checkCounts = summary.match(/\((\d+) masalah dari (\d+) (?:baris )?pemeriksaan\)/);
        checkSub = "Pemeriksaan kesiapan rilis patch " + version + " lolos" +
          (checkCounts ? " (" + checkCounts[1] + " masalah dari " + checkCounts[2] + " pemeriksaan)" : "") + ".";
        checkSub += " Lolos pemeriksaan belum berarti patch sudah rilis.";
      } else if (!isReadiness && published && !checkFailed) {
        checkSub = "Patch " + version + " sudah rilis.";
      } else if (checkFailed && passedReleaseChecks[e.project_id + "|" + version]) {
        checkSub += " Pemeriksaan berikutnya lolos.";
      }
      if (!published) checkSub += " Belum rilis.";
      groups.push({
        cat: "release", kind: "release", pid: e.project_id, day: day, at: e.occurred_at,
        title: (!isReadiness && published && !checkFailed)
          ? "Rilis patch " + version + " — " + name
          : "Pemeriksaan kesiapan rilis " + version + " — " + name,
        sub: checkSub
      });
      return;
    }
    if (/^Manifes file build/.test(summary)) return;
    var fallbackTitle = /^Rollback/.test(summary)
      ? "Catatan versi " + version + " — " + name
      : version
      ? "Build " + version + " tercatat — " + name
      : (e.kind === "translation" ? "Pembaruan terjemahan — " + name
        : (e.kind === "review" ? "Peninjauan — " + name
          : (e.kind === "verification" ? "Verifikasi — " + name : "Pembaruan build — " + name)));
    groups.push({
      cat: (/^Rollback/.test(summary) || (e.kind !== "translation" && e.kind !== "review")) ? "build" : "progress",
      kind: e.kind, pid: e.project_id, day: day, at: e.occurred_at,
      title: fallbackTitle,
      sub: cleanActivityText(summary.split(". ")[0].replace(/\.+$/, "")) + "."
    });
  });
  /* Rilis publik yang belum mempunyai peristiwa aktivitas diturunkan
     dari data releases yang sama dengan kartu unduhan. Tanggal hanya
     dipakai bila releases menyediakannya; entri sumber yang muncul
     kemudian tidak digandakan. */
  Object.keys(state.releases || {}).forEach(function (pidKey) {
    var rel = state.releases[pidKey];
    if (!rel || !rel.version_label || !rel.released_at) return;
    var pid = rel.project_id != null ? rel.project_id : Number(pidKey);
    var already = groups.some(function (g) {
      return g.pid === pid && g.cat === "release" &&
        g.title === "Rilis patch " + rel.version_label + " — " + projectName(pid);
    });
    if (already) return;
    groups.push({
      cat: "release", kind: "release", pid: pid,
      day: dayKey(rel.released_at), at: rel.released_at,
      /* publishedAt lama hanya menyimpan tanggal (tengah malam UTC);
         jangan tampilkan jam yang tidak terbukti. */
      timeLabel: /T00:00:00(?:\.000)?Z$/.test(String(rel.released_at)) ? "" : null,
      title: "Rilis patch " + rel.version_label + " — " + projectName(pid),
      sub: "Patch " + rel.version_label + " sudah rilis."
    });
  });
  var progressTotals = {};
  groups.forEach(function (g) {
    if (g.cat === "progress" && g.count != null) {
      var totalKey = g.pid + "|" + g.kind;
      progressTotals[totalKey] = (progressTotals[totalKey] || 0) + g.count;
    }
  });
  groups.forEach(function (g) {
    if (g.cat === "playtest") {
      var moduleOrder = ["Boot", "Pemuatan Adegan", "Dialog", "Menu", "Font", "Text Overflow", "Save/Load"];
      var seenEvidence = {};
      moduleOrder.concat(Object.keys(g.modules || {})).forEach(function (m) {
        if (!g.modules[m] || seenEvidence["module|" + m]) return;
        seenEvidence["module|" + m] = true;
        var r = g.modules[m];
        if (r.ok) g.pass++; else g.fail++;
        g.chips.push({ label: moduleLabel(m), ok: r.ok });
        var body = r.detail.replace(/^[^:]+:\s*/, "");
        var sentences = body.split(/(?<=[.!?])\s+/).filter(function (sentence) {
          var key = sentence.toLowerCase();
          if (seenEvidence[key]) return false;
          seenEvidence[key] = true; return true;
        });
        if (sentences.length) g.details.push(moduleLabel(m) + ": " + sentences.join(" "));
      });
      var tested = g.pass + g.fail;
      var notesText = (g.notes || []).join("\n");
      var noNewPlaytest = /belum ada uji main baru/i.test(notesText);
      var battlePending = /(?:battle test|uji pertarungan) belum dilakukan/i.test(notesText);
      g.title = (noNewPlaytest ? "Hasil uji " : "Uji main ") + projectName(g.pid) + " " + g.version;
      g.sub = (g.pass === 6 && g.fail === 0 && !battlePending && !noNewPlaytest)
        ? "6/6 bagian uji lolos"
        : g.pass + "/" + tested + " bagian uji yang diuji lolos" + (g.fail ? " · " + g.fail + " gagal" : "");
      if (noNewPlaytest) {
        g.sub += "; catatan pemeriksaan berkas menyebut belum ada uji main baru untuk " + g.version +
          " dan hasil versi sebelumnya dipakai sebagai acuan";
      }
      if (battlePending) g.sub += "; uji pertarungan belum dilakukan";
    } else if (g.scopeCount != null) {
      g.title = "Baris bukan target terjemahan — " + projectName(g.pid);
      g.sub = fmt(g.scopeCount) + " baris ditandai bukan target terjemahan.";
    } else if (g.cat === "progress" && g.count != null) {
      if (g.kind === "translation") { g.title = "Terjemahan berjalan — " + projectName(g.pid); g.sub = fmt(g.count) + " baris menjadi Draf"; }
      else if (g.kind === "finalization") { g.title = "Terjemahan Final — " + projectName(g.pid); g.sub = fmt(g.count) + " baris menjadi Final"; }
      else { g.title = "Peninjauan — " + projectName(g.pid); g.sub = fmt(g.count) + " baris ditinjau"; }
      var currentTarget = (state.stats[g.pid] || {}).total_in_scope || 0;
      g.sub += ". Catatan harian: baris yang sama dapat tercatat lagi pada hari lain bila direvisi";
      if (currentTarget && g.count > currentTarget) g.sub += "; target terjemahan saat ini " + fmt(currentTarget) + " baris";
      g.sub += ".";
    }
  });
  groups.sort(function (a, b) { return new Date(b.at) - new Date(a.at); });
  return groups;
}
function settleAnchor() {
  if (anchorSettled) return;
  anchorSettled = true;
  if (!location.hash || location.hash === "#atas") return;
  var target = document.querySelector(location.hash);
  if (!target && location.hash.indexOf("#game-") === 0 && !state.showAllDownloads) {
    state.showAllDownloads = true; renderDownloads();
    target = document.querySelector(location.hash);
  }
  if (!target && location.hash.indexOf("#game-") === 0 && !state.showAllProgress) {
    state.showAllProgress = true; renderProgress();
    target = document.querySelector(location.hash);
  }
  if (target) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        target.scrollIntoView({ behavior: "auto", block: "start" });
      });
    });
  }
}

function renderActivityLog() {
  var track = document.getElementById("activity-track");
  var view = document.getElementById("activity-view");
  if (!track || !view) return;
  var titles = {};
  state.projects.forEach(function (p) { titles[p.id] = p.title; });
  var rows = (state.events || []).filter(function (e) { return e.kind === "translation"; }).slice(0, 30);
  track.textContent = "";
  if (!rows.length) {
    var empty = el("div", "activity-row");
    var etx = el("div", "activity-text", "Belum ada aktivitas terjemahan tercatat.");
    empty.appendChild(etx);
    track.appendChild(empty);
    track.classList.remove("scrolling");
    return;
  }
  function buildRow(e) {
    var row = el("div", "activity-row");
    var tx = el("div", "activity-text");
    var name = titles[e.project_id] || "Patch ID";
    tx.appendChild(el("strong", null, name));
    tx.appendChild(document.createTextNode(" — " + (e.summary || "")));
    tx.appendChild(el("div", "activity-time", fmtDate(e.occurred_at)));
    row.appendChild(tx);
    return row;
  }
  rows.forEach(function (e) { track.appendChild(buildRow(e)); });
  rows.forEach(function (e) { track.appendChild(buildRow(e)); });
  if (!view.dataset.autoScroll) {
    view.dataset.autoScroll = "1";
    var pausedUntil = 0;
    ["pointerdown", "touchstart", "wheel"].forEach(function (ev) {
      view.addEventListener(ev, function () { pausedUntil = Date.now() + 4000; }, { passive: true });
    });
    setInterval(function () {
      if (Date.now() < pausedUntil) return;
      var half = track.scrollHeight / 2;
      view.scrollTop += 0.5;
      if (half && view.scrollTop >= half) view.scrollTop -= half;
    }, 30);
  }
}

function renderAll() {
  document.getElementById("stats-loading").hidden = true;
  renderLiveStrip();
  renderDownloads();
  renderProgress();
  renderPopular();
  renderActivityLog();
  settleAnchor();
  var upd = document.getElementById("stats-updated");
  if (upd) {
    var staleUpd = state.source !== "supabase" || (state.lastSync && (Date.now() - new Date(state.lastSync).getTime() > 3600000));
    upd.textContent = "Data Patch ID · diperbarui " + fmtDate(state.lastSync) + (staleUpd ? " (data mungkin basi; data langsung tidak terjangkau atau sinkron terakhir sudah lama)." : ".");
  }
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
  /* La Pucelle: Ragnarok belum tersinkron dari Studio; tampilkan dari data
     lokal terverifikasi sampai sinkron manual memuat proyek 24. */
  if (!(data.projects || []).some(function (p) { return p.slug === "la-pucelle-ragnarok" || p.id === 24; })) {
    data.projects = (data.projects || []).concat([{ id: 24, slug: "la-pucelle-ragnarok", name: "La Pucelle: Ragnarok", status: "working", platform: "PSP", region: "Japan", game_code: "ULJS00244", cover_url: "assets/la-pucelle-ragnarok.jpg?v=2" }]);
    data.stats = (data.stats || []).concat([{ project_id: 24, total_raw: 31031, total_in_scope: 31031, translated: 29656, coverage_pct: 95.56, final_count: 0, draft_count: 0, review_count: 0, untranslated: 1375 }]);
    data.builds = (data.builds || []).concat([{ project_id: 24, version_label: "v1", built_at: "2026-12-18T21:52:00.000Z", xdelta_size: 2077853, verification_status: "unverified", playtest_pass_count: 0 }]);
  }
  /* Growlanser: Wayfarer of Time belum tersinkron dari Studio; tampilkan
     dari data lokal terverifikasi sampai sinkron manual memuat proyek 25.
     Statistik target mengecualikan kategori held (pool debug/duplikat Jepang
     yang tidak tampil di gameplay): 37.040 dari 39.377 baris target. */
  if (!(data.projects || []).some(function (p) { return p.slug === "growlanser-wayfarer-of-time" || p.id === 25; })) {
    data.projects = (data.projects || []).concat([{ id: 25, slug: "growlanser-wayfarer-of-time", name: "Growlanser: Wayfarer of Time", status: "ready", platform: "PSP", region: "USA", game_code: "ULUS10593", cover_url: "assets/growlanser-wayfarer-of-time.jpg" }]);
    data.stats = (data.stats || []).concat([{ project_id: 25, total_raw: 54760, total_in_scope: 39377, translated: 37040, coverage_pct: 94.06, final_count: 0, draft_count: 37040, review_count: 0, untranslated: 2337, held_count: 15383 }]);
    data.releases = (data.releases || []).concat([{ project_id: 25, published: true, released_at: "2026-12-26T09:07:00.000Z", version_label: "v4", download_url: "https://github.com/nihmit/patchid/releases/download/growlanser-v4/Growlanser_ID_v4.xdelta", file_size: 3049023, md5_patch: "178340368a4e533e1799bd69823fe28e", crc32_patched_iso: "1194aa69", md5_source_iso: "667a4e3a1ee103df74c3442be1b97940" }]);
    data.builds = (data.builds || []).concat([{ project_id: 25, version_label: "v4", built_at: "2026-12-19T11:04:26.000Z", xdelta_size: 3134442, verification_status: "unverified", playtest_pass_count: 0 }]);
  }
  if (!(data.projects || []).some(function (p) { return p.slug === "shining-ark" || p.id === 29; })) {
    data.projects = (data.projects || []).concat([{ id: 29, slug: "shining-ark", name: "Shining Ark", status: "ready", platform: "PSP", region: "Japan", game_code: "NPJH50717", cover_url: "assets/shining-ark.jpg" }]);
    data.stats = (data.stats || []).concat([{ project_id: 29, total_raw: 19066, total_in_scope: 13072, translated: 13072, coverage_pct: 100, final_count: 0, draft_count: 13072, review_count: 0, untranslated: 0, held_count: 5994 }]);
    data.releases = (data.releases || []).concat([{ project_id: 29, published: true, released_at: "2026-12-28T04:39:00.000Z", version_label: "v1", download_url: "https://github.com/nihmit/patchid/releases/download/shining-ark-v1/ShiningArk_ID_v1.xdelta", file_size: 3583321, md5_patch: "a31e382d17d9ef5f4bcdf005e8b26d26", crc32_patched_iso: "1cfb5812", md5_source_iso: "80fc4d9e93c2f782f78236722f140e23" }]);
    data.builds = (data.builds || []).concat([{ project_id: 29, version_label: "v1", built_at: "2026-12-28T04:39:00.000Z", xdelta_size: 3583321, verification_status: "valid" }]);
  }
  if (!(data.projects || []).some(function (p) { return p.slug === "wild-arms-xf" || p.id === 30; })) {
    data.projects = (data.projects || []).concat([{ id: 30, slug: "wild-arms-xf", name: "Wild Arms XF", status: "working", platform: "PSP", region: "USA", game_code: "ULUS10339", cover_url: "assets/wild-arms-xf.jpg", note: "Draf 16.531/16.531, Final 0; review manual, tekstur, video belum." }]);
    data.stats = (data.stats || []).concat([{ project_id: 30, total_raw: 16531, total_in_scope: 16531, translated: 16531, coverage_pct: 100, final_count: 0, final_pct: 0, draft_count: 16531, review_count: 0, untranslated: 0, held_count: 0 }]);
  }
  /* Phantom Kingdom Portable belum tersinkron dari Studio; tampilkan
     dari data lokal terverifikasi sampai sinkron manual memuat proyek 26.
     Target mengecualikan held 1.147 baris; 3.166 baris nama/Status/judul
     tetap bahasa asli sesuai aturan. */
  if (!(data.projects || []).some(function (p) { return p.slug === "phantom-kingdom-portable" || p.id === 26; })) {
    data.projects = (data.projects || []).concat([{ id: 26, slug: "phantom-kingdom-portable", name: "Phantom Kingdom Portable", status: "working", platform: "PSP", region: "Japan", game_code: "NPJH50451", cover_url: "assets/phantom-kingdom-portable.jpg" }]);
    data.stats = (data.stats || []).concat([{ project_id: 26, total_raw: 11957, total_in_scope: 10810, translated: 7644, coverage_pct: 70.71, final_count: 0, draft_count: 7644, review_count: 0, untranslated: 3166, held_count: 1147 }]);
    data.builds = (data.builds || []).concat([{ project_id: 26, version_label: "v1", built_at: "2026-12-21T18:01:56.531Z", xdelta_size: 345777, verification_status: "unverified", playtest_pass_count: 0 }]);
  }
  if (!(data.projects || []).some(function (p) { return p.slug === "innocent-life" || p.id === 27; })) {
    data.projects = (data.projects || []).concat([{ id: 27, slug: "innocent-life", name: "Innocent Life", status: "ready", platform: "PSP", region: "USA", game_code: "ULUS10219", cover_url: "assets/innocent-life.jpg" }]);
    data.releases = (data.releases || []).concat([{ project_id: 27, published: true, released_at: "2026-12-24T17:48:00.000Z", version_label: "v1", download_url: "https://github.com/nihmit/patchid/releases/download/innocent-life-v1/InnocentLife_ID_v1.xdelta", file_size: 776787, md5_patch: "a7f90356b903b9016d02e964a03999d8", crc32_patched_iso: "d8a887f6", md5_source_iso: "234515e997e9d0cdc4bf77dcda20dcb3" }]);
    data.builds = (data.builds || []).concat([{ project_id: 27, version_label: "v1", built_at: "2026-12-24T17:48:00.000Z", xdelta_size: 776787, verification_status: "valid" }]);
  }
  if (!(data.projects || []).some(function (p) { return p.slug === "princess-crown" || p.id === 28; })) {
    data.projects = (data.projects || []).concat([{ id: 28, slug: "princess-crown", name: "Princess Crown", status: "ready", platform: "PSP", region: "Japan", game_code: "ULJM05040", cover_url: "assets/princess-crown.jpg" }]);
    data.releases = (data.releases || []).concat([{ project_id: 28, published: true, released_at: "2026-12-25T06:44:00.000Z", version_label: "v1", download_url: "https://github.com/nihmit/patchid/releases/download/princess-crown-v1/PrincessCrown_ID_v1.xdelta", file_size: 302489, md5_patch: "4b8aaf17bfc0b6fdd1ba9b1d0b193f00", crc32_patched_iso: "86f56f3e", md5_source_iso: "e58422f04d1d6622a2d22cd840a99a81" }]);
    data.builds = (data.builds || []).concat([{ project_id: 28, version_label: "v1", built_at: "2026-12-25T06:44:00.000Z", xdelta_size: 302489, verification_status: "valid" }]);
    data.stats = (data.stats || []).concat([{ project_id: 28, total_raw: 7105, total_in_scope: 7105, translated: 7102, coverage_pct: 99.96, final_count: 0, final_pct: 0, draft_count: 7102, review_count: 0, untranslated: 3, held_count: 0 }]);
  }
  state.projects = (data.projects || []).slice().sort(function (a, b) {
    var ia = ORDER.indexOf(a.slug), ib = ORDER.indexOf(b.slug);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
  state.stats = {};
  (data.stats || []).forEach(function (s) { state.stats[s.project_id] = s; });
  state.releases = {};
  state.releaseKeys = {};
  (data.releases || []).forEach(function (r) {
    if (!r.published) return;
    var cur = state.releases[r.project_id];
    if (!cur || String(r.released_at || "") >= String(cur.released_at || "")) state.releases[r.project_id] = r;
    var key = releaseAssetKey(r.download_url || "");
    if (key) {
      if (!state.releaseKeys[r.project_id]) state.releaseKeys[r.project_id] = [];
      if (state.releaseKeys[r.project_id].indexOf(key) === -1) state.releaseKeys[r.project_id].push(key);
    }
  });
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
        "Brave Story - New Traveler": "brave-story-new-traveler",
        "7th Dragon 2020": "7th-dragon-2020", "PoPoLoCrois": "popolocrois"
      };
      var slugToCode = {
        "crimson-gem-saga": "ULUS10400", "persona-3-portable": "ULUS10512", "mystic-chronicles": "NPUH10189",
        "brandish-the-dark-revenant": "NPUH10195", "star-ocean-second-evolution": "ULUS10375",
        "lunar-silver-star-harmony": "ULUS10482", "brave-story-new-traveler": "ULUS10279",
        "7th-dragon-2020": "NPJH50459", "popolocrois": "ULUS10018"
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
  initRequestModal();
  fetchDownloadCounts();
  initRealtime();
  setInterval(function () { fetchLive().catch(function () { /* diam */ }); }, 120000);
});

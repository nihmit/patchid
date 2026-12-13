/* Halaman khusus per game Patch ID. Data live dari Supabase (statistik publik),
   cuplikan dialog statis dari paket cuplikan terverifikasi. */
var SUPABASE_URL = "https://bwjjikmoumacnkybpmvz.supabase.co";
var SUPABASE_KEY = "sb_publishable_zFK9s9Yi2jelI5gMr_XYfw_3Blygmvc";
var SLUG = document.body.getAttribute("data-slug");
var COVER_SLIDESHOWS = {
  "star-ocean-second-evolution": ["star-ocean-shot-1.jpg", "star-ocean-shot-2.jpg", "star-ocean-shot-3.jpg"],
  "persona-3-portable": ["persona-3-portable-shot-1.jpg", "persona-3-portable-shot-2.jpg", "persona-3-portable-shot-3.jpg"],
  "lunar-silver-star-harmony": ["lunar-shot-1.jpg", "lunar-shot-2.jpg", "lunar-shot-3.jpg"],
  "brandish-the-dark-revenant": ["brandish-shot-1.jpg", "brandish-shot-2.jpg", "brandish-shot-3.jpg"],
  "mystic-chronicles": ["mystic-shot-1.jpg", "mystic-shot-2.jpg", "mystic-shot-3.jpg"],
  "7th-dragon-2020": ["7th-dragon-shot-1.jpg", "7th-dragon-shot-2.jpg", "7th-dragon-shot-3.jpg", "7th-dragon-shot-4.jpg", "7th-dragon-shot-5.jpg"],
  "popolocrois": ["popolocrois-shot-1.jpg", "popolocrois-shot-2.jpg", "popolocrois-shot-3.jpg", "popolocrois-shot-4.jpg", "popolocrois-shot-5.jpg"],
  "crimson-gem-saga": ["crimson-shot-1.jpg", "crimson-shot-2.jpg", "crimson-shot-3.jpg", "crimson-shot-4.jpg", "crimson-shot-5.jpg"],
  "brave-story-new-traveler": ["brave-shot-1.jpg", "brave-shot-2.jpg", "brave-shot-3.jpg", "brave-shot-4.jpg", "brave-shot-5.jpg"],
  "ys-the-oath-in-felghana": ["ys-shot-1.jpg", "ys-shot-2.jpg", "ys-shot-3.jpg", "ys-shot-4.jpg", "ys-shot-5.jpg"]
};
var GAME_VIDEOS = {
  "7th-dragon-2020": { src: "../assets/videos/7th-dragon.mp4", poster: "../assets/videos/7th-dragon-poster.jpg" }
};
var GAME_PAGES = {
  "star-ocean-second-evolution": "star-ocean/", "persona-3-portable": "persona-3/",
  "lunar-silver-star-harmony": "lunar/", "brandish-the-dark-revenant": "brandish/",
  "mystic-chronicles": "mystic/", "crimson-gem-saga": "crimson/",
  "popolocrois": "popolocrois/", "brave-story-new-traveler": "brave-story/", "7th-dragon-2020": "7th-dragon/",
  "ys-the-oath-in-felghana": "ys-felghana/"
};
var DIALOGS = {
  "star-ocean-second-evolution": [
    { en: "Would you mind investigating the Sorcery Globe for us, Mr. Kenny?", id: "Maukah Anda menyelidiki Bola Sihir untuk kami, Pak Kenny?" },
    { en: "The Hero of Light? That's just a legend, isn't it?", id: "Si Pahlawan Cahaya? Itu cuma legenda saja, kan?" }
  ],
  "persona-3-portable": [
    { en: "\"I chooseth this fate of mine own free will.\"", id: "\"Kupilih takdirku atas kehendak bebasku.\"" },
    { en: "Henceforth, you shall be welcome here in the Velvet Room.", id: "Mulai sekarang, kamu disambut di sini di Velvet Room." }
  ],
  "lunar-silver-star-harmony": [
    { en: "Dragonmaster Dyne... You really look up to him, don't you, Alex?", id: "Dragonmaster Dyne... Kamu benar-benar mengaguminya, ya kan, Alex?" },
    { en: "There it is! The Azure City of Althena!", id: "Itu dia! Kota Azure Althena!" }
  ],
  "brandish-the-dark-revenant": [
    { en: "Your health is being drained!", id: "Nyawamu terus berkurang!" },
    { en: "The attack was deflected!", id: "Serangan ditangkis!" }
  ],
  "mystic-chronicles": [
    { en: "We meet at last, Mr. Bunny! I've been waiting and waiting for you! I'm Corona! Nice to meet you, Mr. Bunny!", id: "Akhirnya ketemu, Tuan Kelinci! Aku sudah lama menunggumu! Aku Corona! Senang bertemu denganmu!" },
    { en: "I'm a hero from the Holos Guild! Let's go, my Guardian Beast! We'll defeat the Dark Clan!", id: "Aku pahlawan dari Guild Holos! Ayo, Binatang Penjagaku! Kita kalahkan Klan Gelap!" }
  ],
  "crimson-gem-saga": [
    { en: "We shouldn't take up arms against each other. Let us unite and use our arms for a real cause!", id: "Jangan saling mengangkat senjata. Bersatu dan gunakan senjata kita untuk tujuan sejati!" },
    { en: "There's got to be a better way. Let's regroup and think about it.", id: "Pasti ada cara yang lebih baik. Ayo berkumpul dan pikirkan dulu." }
  ],
  "popolocrois": [
    { en: "An intense fireball is hurled toward a single enemy.", id: "Bola api hebat dilempar ke satu musuh." },
    { en: "Healing power from the Water Dragon is used to restore HP.", id: "Kekuatan penyembuh Naga Air dipakai memulihkan HP." }
  ],
  "brave-story-new-traveler": [
    { en: "The world of Vision is a mirror that reflects your own world.", id: "Dunia Vision adalah cermin yang mencerminkan duniamu." },
    { en: "I am the Snow Guardian, ward of the North, servant to the Goddess of Destiny.", id: "Akulah Penjaga Salju, penjaga Utara, pelayan Dewi Takdir." }
  ],
  "7th-dragon-2020": [
    { en: "閉じ込める…？ なぜ、掃討作戦に移らないのです？", id: "Mengurung…? Kenapa tidak langsung ke operasi pembersihan?" },
    { en: "日暈（ヒカサ）ナツメ… ムラクモの親玉だよ。", id: "Hikasa Natsume… Bosnya Murakumo." }
  ]
};
function el(tag, cls, text) {
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function rest(path) {
  return fetch(SUPABASE_URL + "/rest/v1/" + path, { headers: { apikey: SUPABASE_KEY } })
    .then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); });
}
function fmt(n) { return Number(n || 0).toLocaleString("id-ID"); }
function fmtDate(iso) {
  if (!iso) return "";
  var d = new Date(iso);
  return d.toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}
function render(p, stats, releases, builds, projects) {
  var root = document.getElementById("game-root");
  root.textContent = "";
  document.title = p.name + " — Patch ID";
  var ready = p.status === "ready";
  var pub = releases.filter(function (r) { return r.published; })
    .sort(function (a, b) { return String(b.released_at || "").localeCompare(String(a.released_at || "")); });
  var latest = pub[0] || null;

  var hero = el("div", "gp-hero");
  var shots = COVER_SLIDESHOWS[p.slug];
  var vid = GAME_VIDEOS[p.slug];
  if (vid) {
    var v = el("video");
    v.src = vid.src; v.poster = vid.poster;
    v.autoplay = true; v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute("aria-label", "Cuplikan permainan " + p.name);
    v.addEventListener("click", function () { if (v.paused) { v.play(); } else { v.pause(); } });
    hero.appendChild(v);
    root.appendChild(hero);
  } else {
  var img = el("img");
  img.src = shots ? "../assets/" + shots[0] : (p.cover_url || "../assets/" + p.slug + ".jpg");
  img.alt = "Sampul " + p.name;
  hero.appendChild(img);
  root.appendChild(hero);
  }
  if (!vid && shots && shots.length > 1) {
    var idx = 0;
    setInterval(function () { idx = (idx + 1) % shots.length; img.src = "../assets/" + shots[idx]; }, 4000);
  }

  var nameRow = el("div", "title-row");
  var dot = el("span", ready ? "dot-ready" : "dot-pending");
  nameRow.appendChild(dot);
  nameRow.appendChild(el("h3", null, p.name));
  if (pub.length > 1 && latest) nameRow.appendChild(el("span", "gp-badge", "UPDATE " + (latest.version_label || "")));
  root.appendChild(nameRow);

  var meta = [];
  if (latest) meta.push("Patch " + (latest.version_label || "") + " · " + fmtDate(latest.released_at));
  if (latest && latest.playtest_pass_count != null) meta.push("Uji main " + latest.playtest_pass_count + "/6");
  if (latest && latest.download_count != null) meta.push("Diunduh " + fmt(latest.download_count) + "×");
  if (!ready) meta.push("Sedang diterjemahkan");
  root.appendChild(el("p", "gp-meta", meta.join(" · ")));

  var btns = el("div", "btn-row");
  if (latest && latest.download_url) {
    var bp = el("a", "btn", "Link patch"); bp.href = latest.download_url; btns.appendChild(bp);
  }
  if (p.game_url) {
    var bg = el("a", "btn", "Link game"); bg.href = p.game_url; bg.target = "_blank"; bg.rel = "noopener"; btns.appendChild(bg);
  }
  var br = el("a", "btn", "Req game"); br.href = "../#unduh"; btns.appendChild(br);
  root.appendChild(btns);

  if (ready) {
    var sup = el("p", "support-line");
    sup.appendChild(document.createTextNode("patch berikutnya lahir dari dukungan pemain sepertimu. "));
    var sa = el("a", "support-link", "TRAKTIR"); sa.href = "https://saweria.co/patchid"; sa.target = "_blank"; sa.rel = "noopener";
    sup.appendChild(sa);
    sup.appendChild(document.createTextNode(" seikhlasnya"));
    root.appendChild(sup);
  }

  if (latest && latest.changelog) {
    root.appendChild(el("h4", "gp-h", pub.length > 1 ? "Yang berubah di " + (latest.version_label || "versi ini") : "Tentang patch ini"));
    root.appendChild(el("div", "gp-blk", latest.changelog));
  }

  var dlg = DIALOGS[p.slug];
  if (dlg && dlg.length) {
    root.appendChild(el("h4", "gp-h", "Perbandingan dialog"));
    dlg.forEach(function (d) {
      var row = el("div", "gp-row");
      var en = el("div", "gp-blk"); en.appendChild(el("b", null, "EN")); en.appendChild(el("br")); en.appendChild(document.createTextNode(d.en));
      var idn = el("div", "gp-blk gp-q"); idn.appendChild(el("b", null, "ID")); idn.appendChild(el("br")); idn.appendChild(document.createTextNode(d.id));
      row.appendChild(en); row.appendChild(idn);
      root.appendChild(row);
    });
  }

  if (stats) {
    root.appendChild(el("h4", "gp-h", "Statistik"));
    var st = el("div", "gp-stats");
    var s1 = el("span", "gp-st"); s1.appendChild(el("b", null, fmt(stats.final_count))); s1.appendChild(el("span", null, "baris diterjemahkan"));
    var s2 = el("span", "gp-st"); s2.appendChild(el("b", null, String(Math.floor((stats.final_pct || 0) * 100) / 100).replace(".", ",") + "%")); s2.appendChild(el("span", null, "Final"));
    var s3 = el("span", "gp-st"); s3.appendChild(el("b", null, latest && latest.patch_size ? (Math.round(latest.patch_size / 104857.6) / 10).toString().replace(".", ",") + " MB" : "—")); s3.appendChild(el("span", null, "ukuran patch"));
    st.appendChild(s1); st.appendChild(s2); st.appendChild(s3);
    root.appendChild(st);
  }

  if (pub.length) {
    root.appendChild(el("h4", "gp-h", "Riwayat versi"));
    pub.forEach(function (r, i) {
      var v = el("div", "gp-ver");
      v.appendChild(el("b", null, r.version_label || ""));
      v.appendChild(el("span", null, fmtDate(r.released_at) + (i === 0 ? " · versi terbit" : "")));
      root.appendChild(v);
    });
  } else if (builds.length) {
    root.appendChild(el("h4", "gp-h", "Progres"));
    root.appendChild(el("div", "gp-blk", "Patch sedang disiapkan dan menunggu uji main sebelum dirilis."));
  }

  var others = projects.filter(function (x) { return x.slug !== p.slug && GAME_PAGES[x.slug]; }).slice(0, 3);
  if (others.length) {
    root.appendChild(el("h4", "gp-h", "Game lain"));
    var oc = el("div", "gp-others");
    others.forEach(function (x) {
      var a = el("a", "gp-oc"); a.href = "../" + GAME_PAGES[x.slug];
      var im = el("img"); im.src = "../assets/" + x.slug + ".jpg"; im.alt = ""; im.loading = "lazy";
      im.addEventListener("error", function () { im.remove(); });
      a.appendChild(im);
      a.appendChild(document.createTextNode(x.name));
      oc.appendChild(a);
    });
    root.appendChild(oc);
  }
}
Promise.all([
  rest("projects?select=*"),
  rest("project_statistics?select=*"),
  rest("releases?select=*"),
  rest("patch_builds?select=*")
]).then(function (parts) {
  var projects = parts[0];
  var p = projects.filter(function (x) { return x.slug === SLUG; })[0];
  if (!p) { document.getElementById("game-root").textContent = "Game tidak ditemukan."; return; }
  var stats = parts[1].filter(function (s) { return s.project_id === p.id; })[0] || null;
  var releases = parts[2].filter(function (r) { return r.project_id === p.id; });
  var builds = parts[3].filter(function (b) { return b.project_id === p.id; });
  render(p, stats, releases, builds, projects);
}).catch(function () {
  document.getElementById("game-root").textContent = "Data belum bisa dimuat. Coba segarkan halaman.";
});

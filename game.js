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
  "ys-the-oath-in-felghana": ["ys-shot-1.jpg", "ys-shot-2.jpg", "ys-shot-3.jpg", "ys-shot-4.jpg", "ys-shot-5.jpg"],
  "trails-in-the-sky": ["trails-shot-1.jpg", "trails-shot-2.jpg", "trails-shot-3.jpg", "trails-shot-4.jpg", "trails-shot-5.jpg"]
};
var GAME_VIDEOS = {
  "7th-dragon-2020": { src: "../assets/videos/7th-dragon.mp4", poster: "../assets/videos/7th-dragon-poster.jpg" }
};
var GAME_PAGES = {
  "star-ocean-second-evolution": "star-ocean/", "persona-3-portable": "persona-3/",
  "lunar-silver-star-harmony": "lunar/", "brandish-the-dark-revenant": "brandish/",
  "mystic-chronicles": "Lux, pemuda yatim yang dibesarkan neneknya di Desa Selka, bergabung dengan Serikat Holos yang bertugas membasmi kejahatan. Pertemuan tak terduga dengan seorang gadis menyeretnya ke perjalanan besar yang membuka masa lalunya yang misterius — dan kemampuan langkanya memanggil Guardian Beast, makhluk penjaga yang dulu menyelamatkan dunia dari Klan Kegelapan.", "crimson-gem-saga": "Killian von Rohcoff, ksatria muda yang baru lulus akademi dan selalu sial, terseret ke perburuan Wicked Stone — artefak kuno berkekuatan besar yang diam-diam diburu banyak pihak di negeri Latein. Bersama Spinel, pemburu harta karun yang licik, dan kawan-kawan seperjalanan, ia memburu batu itu sambil dikejar gereja dan pihak-pihak yang menginginkannya.",
  "popolocrois": "popolocrois/", "brave-story-new-traveler": "brave-story/", "7th-dragon-2020": "7th-dragon/",
  "ys-the-oath-in-felghana": "ys-felghana/", "trails-in-the-sky": "Estelle Bright yang ceria dan Joshua, saudara angkatnya yang tenang, baru saja lulus jadi bracer — penolong rakyat yang berkeliling Kerajaan Liberl menyelesaikan permintaan warga. Perjalanan pertama mereka terasa seperti petualangan biasa, sampai ayah mereka menghilang dan negeri yang damai itu ternyata menyimpan konspirasi besar."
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
    v.autoplay = true; v.muted = true; v.loop = false; v.playsInline = true;
    v.setAttribute("aria-label", "Cuplikan permainan " + p.name);
    v.addEventListener("click", function () { if (v.ended) { v.currentTime = 0; v.play(); } else if (v.paused) { v.play(); } else { v.pause(); } });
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


  var btns = el("div", "btn-row");
  var gameUrl = p.game_url || ({ "ys-the-oath-in-felghana": "https://www.blueroms.ws/game/psp/ys_the_oath_in_felghana", "trails-in-the-sky": "https://drive.google.com/file/d/1tG27_W_KZ3j_j0alzV-RppSocPOTt_Rr/view?usp=drivesdk" }[p.slug] || null);
  if (gameUrl) {
    var bg = el("a", "btn", "Link game"); bg.href = gameUrl; bg.target = "_blank"; bg.rel = "noopener"; btns.appendChild(bg);
  }
  root.appendChild(btns);

  if (ready) {
    var sup = el("p", "support-line");
    var sa = el("a", "support-link", "TRAKTIR"); sa.href = "https://saweria.co/patchid"; sa.target = "_blank"; sa.rel = "noopener";
    sup.appendChild(sa);
    
    root.appendChild(sup);
  }


  var STORIES = {
    "mystic-chronicles": "Lux, pemuda yatim yang dibesarkan neneknya di Desa Selka, bergabung dengan Serikat Holos yang bertugas membasmi kejahatan. Pertemuan tak terduga dengan seorang gadis menyeretnya ke perjalanan besar yang membuka masa lalunya yang misterius — dan kemampuan langkanya memanggil Guardian Beast, makhluk penjaga yang dulu menyelamatkan dunia dari Klan Kegelapan.",
    "persona-3-portable": "Kamu pindah ke kota Iwatodai dan bergabung dengan SEES, kelompok siswa yang memburu Bayangan di Jam Gelap — jam tersembunyi di antara hari ini dan besok. Siang hari jalani kehidupan sekolah dan pertemanan, malam hari daki menara Tartarus dan panggil Persona-mu untuk bertarung.",
    "crimson-gem-saga": "Killian von Rohcoff, ksatria muda yang baru lulus akademi dan selalu sial, terseret ke perburuan Wicked Stone — artefak kuno berkekuatan besar yang diam-diam diburu banyak pihak di negeri Latein. Bersama Spinel, pemburu harta karun yang licik, dan kawan-kawan seperjalanan, ia memburu batu itu sambil dikejar gereja dan pihak-pihak yang menginginkannya.",
    "star-ocean-second-evolution": "Claude, perwira muda Federasi, terlempar ke planet Expel yang jauh dari rumah. Di sana ia bertemu Rena, gadis desa dengan kekuatan penyembuh misterius, dan bersama-sama mereka menyelidiki Sorcery Globe — meteor yang jatuh dan membuat monster-monster di planet itu menjadi ganas.",
    "lunar-silver-star-harmony": "Alex, pemuda desa Burg, bermimpi menjadi Dragonmaster seperti pahlawan idolanya, Dyne. Bersama sahabatnya Ramus, peri terbang Nall, dan penyanyi Luna, ia berangkat bertualang melintasi dunia Lunar — dan perlahan terseret ke dalam ancaman yang mengincar Dewi Althena sendiri.",
    "brave-story-new-traveler": "Tatsuya, bocah biasa dari dunia kita, terseret ke Vision — dunia fantasi tempat keinginan terdalam seseorang bisa dikabulkan oleh Dewi Takdir. Demi mengubah nasib keluarganya yang hancur, ia berkelana sebagai Traveler, ditemani Yuno dan kawan-kawan seperjalanan, memburu lima permata untuk menghadap sang Dewi. Tapi Vision menyimpan rahasia gelap, dan setiap keinginan selalu punya harga.",
    "brandish-the-dark-revenant": "Varik, pendekar pedang yang dikejar-kejar penyihir pendendam Dela, jatuh ke reruntuhan bawah tanah yang tak berujung. Satu-satunya jalan keluar adalah terus turun menembus labirin penuh monster, jebakan, dan teka-teki — sementara Dela terus memburunya dari belakang.",
    "7th-dragon-2020": "Tahun 2020, Tokyo diserang naga-naga raksasa yang muncul entah dari mana dan mengubah kota menjadi medan perang. Kamu memimpin regu pemburu naga pilihanmu sendiri, merekrut anggota dari berbagai kelas, dan merebut kembali distrik demi distrik dari cengkeraman para naga.",
    "popolocrois": "Pietro, pangeran kecil kerajaan PoPoLoCrois, berangkat menyelamatkan ibunya yang jiwanya terperangkap di dunia kegelapan. Ditemani penyihir kecil Narcia dan kawan-kawan, ia berkelana melintasi negeri dongeng yang hangat — menghadapi Raja Es dan kekuatan gelap yang mengancam kerajaannya.",
    "ys-the-oath-in-felghana": "Adol Christin tiba di Felghana, tanah kelahiran sahabatnya Dogi, dan mendapati negeri itu dilanda monster yang makin ganas serta tambang yang ditutup paksa oleh penguasa setempat. Dengan pedang di tangan, Adol menelusuri reruntuhan kuno dan mengungkap rahasia di balik kekacauan Felghana.",
    "trails-in-the-sky": "Estelle Bright yang ceria dan Joshua, saudara angkatnya yang tenang, baru saja lulus jadi bracer — penolong rakyat yang berkeliling Kerajaan Liberl menyelesaikan permintaan warga. Perjalanan pertama mereka terasa seperti petualangan biasa, sampai ayah mereka menghilang dan negeri yang damai itu ternyata menyimpan konspirasi besar."
  };
  if (STORIES[p.slug]) {
    root.appendChild(el("h4", "gp-h", "Sinopsis"));
    root.appendChild(el("div", "gp-blk", STORIES[p.slug]));
  }


  var bugBox = el("div", "gp-bug");
  bugBox.appendChild(el("b", null, "Menemukan bug?"));
  bugBox.appendChild(el("p", "gp-bug-sub", "Ceritakan bug-nya di sini. Laporanmu membantu patch berikutnya jadi lebih baik."));
  var bugText = el("textarea", "gp-bug-text");
  bugText.placeholder = "";
  bugText.rows = 3; bugText.maxLength = 1000;
  bugBox.appendChild(bugText);
  var bugHoney = el("input", "gp-bug-honey"); bugHoney.type = "text"; bugHoney.tabIndex = -1; bugHoney.autocomplete = "off";
  bugBox.appendChild(bugHoney);
  var bugRow = el("div", "gp-bug-row");
  var bugBtn = el("button", "gp-bug-btn", "Kirim laporan"); bugBtn.type = "button";
  bugRow.appendChild(bugBtn);
  bugBox.appendChild(bugRow);
  var bugStatus = el("p", "gp-bug-status");
  bugBox.appendChild(bugStatus);
  var bugOpenedAt = Date.now(); var bugSending = false;
  bugBtn.addEventListener("click", function () {
    var message = bugText.value.trim();
    function fail(msg) { bugStatus.textContent = msg; bugStatus.className = "gp-bug-status err"; bugSending = false; }
    if (bugSending) return;
    if (message.length < 10) { fail("Ceritakan masalahnya sedikit lebih rinci ya (minimal 10 huruf)."); return; }
    if (bugHoney.value || Date.now() - bugOpenedAt < 2000) {
      bugStatus.textContent = "Terima kasih! Laporanmu sudah terkirim dan akan diperiksa.";
      bugStatus.className = "gp-bug-status ok"; return;
    }
    bugSending = true;
    bugStatus.textContent = "Mengirim…"; bugStatus.className = "gp-bug-status";
    fetch(SUPABASE_URL + "/rest/v1/bug_reports", {
      method: "POST",
      headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
      body: JSON.stringify({ project_slug: p.slug, project_title: p.name, version_label: latest ? (latest.version_label || null) : null, category: "lainnya", message: message, screenshot_path: null })
    }).then(function (res) {
      if (!res.ok) throw new Error("http " + res.status);
      bugStatus.textContent = "Terima kasih! Laporanmu sudah terkirim dan akan diperiksa.";
      bugStatus.className = "gp-bug-status ok";
      bugText.value = ""; bugSending = false;
    }).catch(function (err) {
      if (err && /^http (400|401|403|409|429)/.test(err.message)) fail("Laporanmu belum bisa dikirim. Periksa isi laporanmu (tanpa tautan ya), lalu coba lagi nanti.");
      else fail("Gagal mengirim. Periksa koneksimu lalu coba lagi ya.");
    });
  });
  root.appendChild(bugBox);

  var others = projects.filter(function (x) { return x.slug !== p.slug && GAME_PAGES[x.slug] && x.status === "ready"; });
  if (others.length) {
    root.appendChild(el("h4", "gp-h", "Patch lainnya"));
    var view = el("div", "gp-others-view");
    var oc = el("div", "gp-others");
    others.concat(others).forEach(function (x) {
      var a = el("a", "gp-oc"); a.href = "../" + GAME_PAGES[x.slug]; a.draggable = false;
      var im = el("img"); im.src = "../assets/" + x.slug + ".jpg"; im.alt = ""; im.loading = "lazy"; im.draggable = false;
      im.addEventListener("error", function () { im.remove(); });
      a.appendChild(im);
      a.appendChild(document.createTextNode(x.name));
      oc.appendChild(a);
    });
    view.appendChild(oc);
    root.appendChild(view);
    var mx = 0, half = 0, dragging = false, startX = 0, startPos = 0, moved = 0, resumeAt = 0;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function wrapX() { if (!half) half = oc.scrollWidth / 2; if (half) { if (mx <= -half) mx += half; if (mx > 0) mx -= half; } }
    function stepX() { wrapX(); if (!reduced && !dragging && Date.now() > resumeAt) mx -= 0.4; oc.style.transform = "translateX(" + mx + "px)"; requestAnimationFrame(stepX); }
    stepX();
    view.addEventListener("pointerdown", function (e) { dragging = true; moved = 0; startX = e.clientX; startPos = mx; try { view.setPointerCapture(e.pointerId); } catch (err) {} });
    view.addEventListener("pointermove", function (e) { if (!dragging) return; var d = e.clientX - startX; moved = Math.max(moved, Math.abs(d)); mx = startPos + d; wrapX(); });
    function endDrag() { if (!dragging) return; dragging = false; resumeAt = Date.now() + 1500; }
    view.addEventListener("pointerup", endDrag);
    view.addEventListener("pointercancel", endDrag);
    view.addEventListener("click", function (e) { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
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

/* Halaman khusus per game Patch ID. Data live dari Supabase (statistik publik),
   cuplikan dialog statis dari paket cuplikan terverifikasi. */
var SUPABASE_URL = "https://bwjjikmoumacnkybpmvz.supabase.co";
var SUPABASE_KEY = "sb_publishable_zFK9s9Yi2jelI5gMr_XYfw_3Blygmvc";
var SLUG = document.body.getAttribute("data-slug");
var GAME_VIDEOS = {
  "shining-ark": { src: "../assets/videos/shining-ark.mp4", poster: "../assets/videos/shining-ark-poster.jpg" },
  "growlanser-wayfarer-of-time": { src: "../assets/videos/growlanser-wayfarer-of-time.mp4", poster: "../assets/videos/growlanser-wayfarer-of-time-poster.jpg" },
  "7th-dragon-2020": { src: "../assets/videos/7th-dragon.mp4", poster: "../assets/videos/7th-dragon-poster.jpg" },
  "popolocrois": { src: "../assets/videos/popolocrois.mp4", poster: "../assets/videos/popolocrois-poster.jpg" },
  "ys-the-oath-in-felghana": { src: "../assets/videos/ys-felghana.mp4", poster: "../assets/videos/ys-felghana-poster.jpg" },
  "brave-story-new-traveler": { src: "../assets/videos/brave-story.mp4", poster: "../assets/videos/brave-story-poster.jpg" },
  "lunar-silver-star-harmony": { src: "../assets/videos/lunar.mp4", poster: "../assets/videos/lunar-poster.jpg" },
  "trails-in-the-sky": { src: "../assets/videos/trails-in-the-sky.mp4", poster: "../assets/videos/trails-in-the-sky-poster.jpg" },
  "persona-3-portable": { src: "../assets/videos/persona3.mp4", poster: "../assets/videos/persona3-poster.jpg" },
  "ragnarok-tactics": { src: "../assets/videos/ragnarok-tactics.mp4", poster: "../assets/videos/ragnarok-tactics-poster.jpg" },
  "monster-kingdom-jewel-summoner": { src: "../assets/videos/monster-kingdom.mp4", poster: "../assets/videos/monster-kingdom-poster.jpg" },
  "shiren-the-wanderer-4-plus": { src: "../assets/videos/shiren.mp4", poster: "../assets/videos/shiren-poster.jpg" },
  "tales-of-eternia": { src: "../assets/videos/tales-of-eternia.mp4", poster: "../assets/videos/tales-of-eternia-poster.jpg" },
  "jeanne-darc": { src: "../assets/videos/jeanne-darc.mp4", poster: "../assets/videos/jeanne-darc-poster.jpg" },
  "phantom-kingdom-portable": { src: "../assets/videos/phantom-kingdom.mp4", poster: "../assets/videos/phantom-kingdom-poster.jpg" },
  "princess-crown": { src: "../assets/videos/princess-crown.mp4", poster: "../assets/videos/princess-crown-poster.jpg" },
  "hexyz-force": { src: "../assets/videos/hexyz-force.mp4", poster: "../assets/videos/hexyz-force-poster.jpg" }
};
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
var GAME_PAGES = {
  "star-ocean-second-evolution": "star-ocean/", "persona-3-portable": "persona-3/",
  "lunar-silver-star-harmony": "lunar/", "brandish-the-dark-revenant": "brandish/",
  "mystic-chronicles": "mystic/", "crimson-gem-saga": "crimson/",
  "popolocrois": "popolocrois/", "brave-story-new-traveler": "brave-story/", "7th-dragon-2020": "7th-dragon/",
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
var othersRaf = null;

function render(p, stats, releases, builds, projects) {
  if (othersRaf) cancelAnimationFrame(othersRaf);
  var root = document.getElementById("game-root");
  root.textContent = "";
  document.title = p.name + " — Patch ID";
  var ready = p.status === "ready";
  var pub = releases.filter(function (r) { return r.published; })
    .sort(function (a, b) { return String(b.released_at || "").localeCompare(String(a.released_at || "")); });
  var latest = pub[0] || null;

  var hero = el("div", "gp-hero");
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
    img.src = p.cover_url ? (p.cover_url.indexOf("assets/") === 0 ? "../" + p.cover_url : p.cover_url) : "../assets/" + p.slug + ".jpg";
    img.alt = "Sampul " + p.name;
    hero.appendChild(img);
    root.appendChild(hero);
  }

  var nameRow = el("div", "title-row");
  var RECENT_UPDATES = { "popolocrois": "2027-01-02" };
  var hasUpdate = RECENT_UPDATES[p.slug] && new Date() < new Date(RECENT_UPDATES[p.slug] + "T23:59:59+09:00");
  if (!hasUpdate) {
    var dot = el("span", ready ? "dot-ready" : "dot-pending");
    nameRow.appendChild(dot);
  }
  nameRow.appendChild(el("h3", null, p.name));
  if (hasUpdate) nameRow.appendChild(el("span", "update-label", "UPDATE"));
  root.appendChild(nameRow);

  var btns = el("div", "btn-duo gp-btns");
  if (ready && latest && latest.download_url) {
    var lp = el("a", "btn", "Link patch"); lp.href = latest.download_url; btns.appendChild(lp);
  }
  if (GAME_LINKS[p.slug]) {
    var lg = el("a", "btn", "Link game"); lg.href = GAME_LINKS[p.slug]; lg.target = "_blank"; lg.rel = "noopener noreferrer"; btns.appendChild(lg);
  }
  if (ready) {
    var lb = el("button", "btn", "Lapor bug"); lb.type = "button";
    lb.addEventListener("click", function () {
      var box = document.querySelector(".gp-comments");
      if (box) box.classList.add("open");
    });
    btns.appendChild(lb);
  }
  root.appendChild(btns);



  var STORIES = {
    "mystic-chronicles": "Lux, pemuda yatim yang dibesarkan neneknya di Desa Selka, bergabung dengan Serikat Holos yang bertugas membasmi kejahatan. Pertemuan tak terduga dengan seorang gadis menyeretnya ke perjalanan besar yang membuka masa lalunya yang misterius — dan kemampuan langkanya memanggil Guardian Beast, makhluk penjaga yang dulu menyelamatkan dunia dari Klan Kegelapan.",
    "persona-3-portable": "Kamu pindah ke kota Iwatodai dan bergabung dengan SEES, kelompok siswa yang memburu Bayangan di Jam Gelap — jam tersembunyi di antara hari ini dan besok. Siang hari jalani kehidupan sekolah dan pertemanan, malam hari daki menara Tartarus dan panggil Persona-mu untuk bertarung.",
    "crimson-gem-saga": "Killian von Rohcoff, ksatria muda yang baru lulus akademi dan selalu sial, terseret ke perburuan Wicked Stone — artefak kuno berkekuatan besar yang diam-diam diburu banyak pihak di negeri Latein. Bersama Spinel, pemburu harta karun yang licik, dan kawan-kawan seperjalanan, ia memburu batu itu sambil dikejar gereja dan pihak-pihak yang menginginkannya.",
    "star-ocean-second-evolution": "Claude, perwira muda Federasi, terlempar ke planet Expel yang jauh dari rumah. Di sana ia bertemu Rena, gadis desa dengan kekuatan penyembuh misterius, dan bersama-sama mereka menyelidiki Sorcery Globe — meteor yang jatuh dan membuat monster-monster di planet itu menjadi ganas.",
    "lunar-silver-star-harmony": "Alex, pemuda desa Burg, bermimpi menjadi Dragonmaster seperti pahlawan idolanya, Dyne. Bersama sahabatnya Ramus, peri terbang Nall, dan penyanyi Luna, ia berangkat bertualang melintasi dunia Lunar — dan perlahan terseret ke dalam ancaman yang mengincar Dewi Althena sendiri.",
    "brave-story-new-traveler": "Tatsuya, bocah biasa dari dunia kita, terseret ke Vision — dunia fantasi tempat keinginan terdalam seseorang bisa dikabulkan oleh Dewi Takdir. Demi menyelamatkan sahabatnya, Miki, yang koma karena penyakit misterius, ia berkelana sebagai Traveler, ditemani Yuno dan kawan-kawan seperjalanan, memburu lima permata untuk menghadap sang Dewi. Tapi Vision menyimpan rahasia gelap, dan setiap keinginan selalu punya harga.",
    "brandish-the-dark-revenant": "Ares Toraernos, pendekar pedang yang dikejar-kejar penyihir pendendam Dela, jatuh ke reruntuhan bawah tanah yang dalam. Satu-satunya jalan keluar adalah naik menembus lebih dari 40 lantai labirin penuh monster, jebakan, dan teka-teki menuju permukaan — sementara Dela terus memburunya dari belakang.",
    "7th-dragon-2020": "Tahun 2020, Tokyo diserang naga-naga raksasa yang muncul entah dari mana dan mengubah kota menjadi medan perang. Kamu memimpin regu pemburu naga pilihanmu sendiri, merekrut anggota dari berbagai kelas, dan merebut kembali distrik demi distrik dari cengkeraman para naga.",
    "popolocrois": "Pietro, pangeran kecil kerajaan PoPoLoCrois, berangkat menyelamatkan ibunya yang jiwanya terperangkap di dunia kegelapan. Ditemani penyihir kecil Narcia dan kawan-kawan, ia berkelana melintasi negeri dongeng yang hangat — menghadapi Raja Es dan kekuatan gelap yang mengancam kerajaannya.",
    "ys-the-oath-in-felghana": "Adol Christin tiba di Felghana, tanah kelahiran sahabatnya Dogi, dan mendapati negeri itu dilanda monster yang makin ganas serta tambang yang ditutup paksa oleh penguasa setempat. Dengan pedang di tangan, Adol menelusuri reruntuhan kuno dan mengungkap rahasia di balik kekacauan Felghana.",
    "trails-in-the-sky": "Estelle Bright yang ceria dan Joshua, saudara angkatnya yang tenang, baru saja lulus jadi bracer — penolong rakyat yang berkeliling Kerajaan Liberl menyelesaikan permintaan warga. Perjalanan pertama mereka terasa seperti petualangan biasa, sampai ayah mereka menghilang dan negeri yang damai itu ternyata menyimpan konspirasi besar.",
    "ragnarok-tactics": "Semenanjung Grantria diperebutkan dua negara: Kekaisaran Branshaldo dan Republik Aura, yang perdamaiannya rapuh sejak lama. Kamu anggota Milisi Toren yang terseret ke tengah ketegangan itu — dan harus memilih berpihak ke Kekaisaran, ke Republik, atau tetap bersama milisi. Setiap pilihan mengubah jalan cerita dan akhir perang, dengan lima akhir berbeda menanti di ujungnya.",
    "monster-hunter-freedom-unite": "Kamu pemburu baru yang diserang Tigrex di Pegunungan Bersalju sampai jatuh dari tebing, lalu diselamatkan dan dibawa ke Pokke Village. Desa itu baru ditinggal pemburu lamanya yang pensiun karena Tigrex yang sama, jadi keamanan Pokke kini ada di tanganmu. Ambil Quest dari kepala desa dan Guild, buru monster raksasa, lalu tempa bagian tubuhnya jadi senjata dan armor yang lebih kuat untuk menghadapi buruan yang lebih berbahaya.",
    "monster-kingdom-jewel-summoner": "Dulu manusia dan monster hidup berdampingan, sampai Bencana Besar mengubah monster menjadi jewel — batu berisi kekuatan yang kemudian dipakai manusia sebagai sumber energi. Kini monster liar bernama Abomination mulai menyerang manusia. Vice, pemburu monster yang bisa memanggil monster dari jewel tanpa latihan, mencari Abomination bersayap yang membunuh ibunya, lalu bergabung dengan the Order dan menjalankan misi bersama dua Summoner lain.",
    "shiren-the-wanderer-4-plus": "Shiren, pengembara yang ditemani Koppa si musang yang bisa bicara, terdampar di pulau tropis setelah kapalnya karam. Di sana ia bertemu gadis misterius yang dikejar-kejar penduduk pulau, dan terseret ke misteri Mata Dewa dan Pusar Iblis. Setiap dungeon berubah bentuk setiap kali dimasuki, dan kekalahan berarti kehilangan semua item yang dibawa.",
    "la-pucelle-ragnarok": "Prier dan adiknya, Culotte, adalah anggota baru La Pucelle, kelompok pemburu iblis dari Gereja Gadis Suci di kerajaan Paprica. Legenda mengatakan Pangeran Kegelapan akan bangkit membawa kehancuran, dan hanya Gadis Cahaya yang bisa melawannya. Prier bertekad menjadi Gadis Cahaya itu, tapi tugas pertamanya justru menyeretnya ke intrik gereja saingan yang gelap.",
    "tales-of-eternia": "Reid Hershel, pemburu muda dari desa Rasheans, dan sahabatnya Farah menemukan Meredy, gadis dari Celestia — dunia yang menggantung berhadapan dengan Inferia, dipisahkan Orbus Barrier. Meredy datang membawa peringatan Grand Fall: kedua dunia itu perlahan ditarik saling mendekat dan akan bertabrakan. Bersama Keele, sahabat mereka yang mempelajari bahasa Meredy, Reid dan Farah berangkat mencari cara menghentikan kehancuran dua dunia.",
    "hexyz-force": "Di Berge, dewi Norvia menciptakan kehidupan dari Force di Holy Vessel, lalu para Hexyz mengorbankan diri menyegel Delgaia, dewa kehancuran, dengan syarat suatu hari dunia harus memilih jalan penciptaan atau kehancuran. Saat Monolith penyegelnya mulai dihancurkan, Cecilia, pendeta Palfina yang malas, dan Levant, kesatria Cerulean yang dituduh berkhianat, menjalani dua cerita berbeda menuju Hour of Judgment yang sama.",
    "growlanser-wayfarer-of-time": "Di benua Noievarl yang terpecah menjadi empat negara yang saling berperang, Crevanille, tentara bayaran muda Arten Schwart, menyaksikan malaikat bersayap enam di langit Pulau Lamplast. Dua ribu tahun lalu, malaikat seperti itu hampir memusnahkan peradaban manusia yang maju. Kapten Dixon mempercayakan penelitiannya kepada Crevanille: menemukan cara mengalahkan para malaikat sebelum mereka kembali menghancurkan umat manusia.",
    "jeanne-darc": "Di tengah Perang Seratus Tahun, Jeanne, gadis desa Domrémy, menemukan Armlet misterius dan mendengar suara yang memerintahkannya menyelamatkan Prancis. Desanya dibakar tentara Inggris yang bersekutu dengan iblis, dan Jeanne berangkat bersama sahabatnya, Roger dan Liane, untuk membebaskan negerinya. Armlet itu memberinya kekuatan berubah menjadi kesatria berzirah — tapi iblis kuno yang dulu disegel lima Armlet kini bangkit lagi melalui Raja Henry VI.",
    "phantom-kingdom-portable": "Pram si Peramal meramalkan kehancuran Netherworld milik Overlord Zetta. Zetta pergi ke Perpustakaan Terlarang dan menemukan Sacred Tome, buku yang mengendalikan kenyataan — tapi ramalan di dalamnya justru menyalahkan kebodohan Zetta sendiri. Marah, ia membakar buku itu, lalu sadar kehancuran bukunya berarti kehancuran dunianya. Ia mengurung jiwanya ke dalam Sacred Tome dan berkelana meminta para Overlord lain menuliskan keinginan di halamannya untuk menulis ulang dunianya. Versi PSP menambah Petta, putri Zetta dari masa depan, dan skenario Papa Is the Strongest Overlord.",
    "innocent-life": "Di Heartflame Island, pulau berbentuk hati dengan gunung berapi di tengahnya, Dr. Hope Grain menciptakan Life, anak android yang ditugaskan menjadi peternak. Life tinggal dan bertani di reruntuhan Easter Ruins, dibantu robot, sambil menjelajahi pulau dan membuka segel-segel kuno. Di balik kehidupan bertani itu, gunung berapi terancam meletus dan menghancurkan pulau — dan hanya dengan menenangkan roh-roh penjaga pulau, terutama Roh Api dan Roh Air, Life bisa menyelamatkan rumah barunya.",
    "shining-ark": "Fried tinggal di Arcadia, pulau terpencil penuh reruntuhan kuno. Suatu hari ia menemukan Panis, gadis bersayap satu yang terdampar di pantai tanpa ingatan. Kehadiran Panis membuka misteri pulau itu dan kekuatan kuno yang mulai bangkit.",
    "wild-arms-xf": "Clarissa Arwin dan kakak angkatnya, Felius, datang ke Kerajaan Elesius memburu Rupert Dandridge, pembunuh ibu Clarissa yang merebut pedang Iskender Bey. Elesius sedang kacau: rajanya sakit, Putri Alexia dikabarkan tewas, dan dewan penguasa menindas rakyat lewat Martial Guard. Karena wajahnya mirip sang putri, Clarissa menyatakan diri sebagai Alexia dan memimpin Chevalet Blanc melawan dewan demi merebut kembali kerajaan itu.",
    "princess-crown": "Gradriel, ratu Valendia yang baru naik takhta pada usia tiga belas tahun menggantikan ibunya, Elfaran, menyelinap keluar istana untuk melihat sendiri keadaan rakyatnya. Dua puluh lima tahun setelah ibunya mengalahkan iblis, kekuatan jahat kembali mengganggu Valendia: grimoire hidup yang merasuki manusia berusaha merebut mahkota ajaib Valendia dan kerajaan tetangga Volga untuk membangkitkan raja iblis Lalva. Dalam perjalanan melintasi kota dan dungeon Valendia, Gradriel bertemu kesatria Edward, bajak laut Portgus, dan penyihir magang Proserpina — yang kisahnya masing-masing terbuka setelah kisah Gradriel selesai."
  };
  if (STORIES[p.slug]) {
    root.appendChild(el("h4", "gp-h", "Sinopsis"));
    root.appendChild(el("div", "gp-blk", STORIES[p.slug]));
  }

  var TRANSLATED = {
    "star-ocean-second-evolution": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item dan skill"],
    "persona-3-portable": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item, skill, dan Social Link"],
    "lunar-silver-star-harmony": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item dan skill"],
    "brandish-the-dark-revenant": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item dan skill"],
    "mystic-chronicles": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item, skill, dan misi"],
    "crimson-gem-saga": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item dan skill"],
    "popolocrois": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item dan skill"],
    "brave-story-new-traveler": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item dan skill"],
    "7th-dragon-2020": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi skill, item, dan misi"],
    "ys-the-oath-in-felghana": ["Dialog cerita dan percakapan NPC", "Menu, jurnal, dan petunjuk permainan", "Deskripsi item dan museum"],
    "trails-in-the-sky": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item, quartz, dan misi", "Buku Carnelia dan Liberl News"],
    "ragnarok-tactics": ["Dialog cerita dan percakapan NPC", "Menu dan petunjuk permainan", "Deskripsi item dan skill"],
    "monster-hunter-freedom-unite": ["Dialog dan percakapan penduduk desa", "Menu, tutorial, dan pesan sistem", "Deskripsi item, senjata, armor, dan monster", "479 Quest"],
    "monster-kingdom-jewel-summoner": ["Dialog cerita dan percakapan NPC", "Menu dan pesan sistem", "Deskripsi item dan skill"],
    "shiren-the-wanderer-4-plus": ["Dialog cerita dan percakapan NPC", "Menu dan pesan sistem", "Deskripsi item dan skill"],
    "hexyz-force": ["Dialog cerita Cecilia dan Levant", "Menu, quest, dan sinopsis bab", "Deskripsi item dan skill"],
    "la-pucelle-ragnarok": ["Dialog cerita bab 1-12 dan bonus", "Menu, tempur, toko, dan Dark World", "Deskripsi item, magic, title, dan skill"],
    "tales-of-eternia": ["Dialog cerita dan percakapan", "Menu, toko, dan pesan sistem", "Deskripsi item, masakan, dan gelar", "Mantra dan teks pertarungan"],
    "growlanser-wayfarer-of-time": ["Dialog cerita, pilihan, dan percakapan NPC", "Menu teks dan pesan sistem", "Deskripsi item dan skill"],
    "jeanne-darc": ["Dialog cerita dan percakapan NPC", "Menu, perintah tempur, dan pesan sistem", "Deskripsi item dan skill"],
    "phantom-kingdom-portable": ["Dialog cerita dan percakapan NPC", "Menu dan pesan sistem", "Deskripsi item, skill, dan karakter"],
    "innocent-life": ["Dialog cerita", "Deskripsi item dan alat", "Menu dan pesan sistem"],
    "princess-crown": ["Dialog cerita dan narasi", "Deskripsi item", "Menu, tempur, dan pesan sistem"],
    "shining-ark": ["Dialog cerita dan percakapan kota/toko", "Menu, tutorial, dan pesan tempur", "Deskripsi item, senjata, misi, dan objektif"],
    "wild-arms-xf": ["Dialog cerita dan tutorial tempur", "Menu, sistem, dan bantuan", "Deskripsi skill, item, kelas, dan syarat quest"]
  };
  if (TRANSLATED[p.slug]) {
    root.appendChild(el("h4", "gp-h", "Yang diterjemahkan"));
    var tBox = el("div", "gp-blk gp-translated");
    TRANSLATED[p.slug].forEach(function (line) { tBox.appendChild(el("div", "gp-tline", "✓ " + line)); });
    root.appendChild(tBox);
  }


  if (ready) {
    root.appendChild(el("h4", "gp-h", "Cara Pasang Patch"));
    var pasang = el("div", "gp-blk gp-pasang");
    var ol = el("ol", "gp-steps");
    var li1 = el("li");
    li1.appendChild(document.createTextNode("Download patch dari Link patch, lalu buka "));
    var ua = el("a", "gp-uni-link", "UniPatcher");
    ua.href = "https://play.google.com/store/apps/details?id=org.emunix.unipatcher";
    ua.target = "_blank"; ua.rel = "noopener noreferrer";
    li1.appendChild(ua);
    li1.appendChild(document.createTextNode(" dan pilih file .xdelta pada Patch file."));
    ol.appendChild(li1);
    ol.appendChild(el("li", null, "Pilih file ISO yang didownload dari Link game pada ROM file."));
    ol.appendChild(el("li", null, "Tentukan nama file hasil pada Output file, lalu ketuk tombol simpan di kanan bawah."));
    var li4 = el("li");
    li4.appendChild(document.createTextNode("Buka file hasil patch di "));
    var pa = el("a", "gp-uni-link", "PPSSPP");
    pa.href = "https://play.google.com/store/apps/details?id=org.ppsspp.ppsspp";
    pa.target = "_blank"; pa.rel = "noopener noreferrer";
    li4.appendChild(pa);
    li4.appendChild(document.createTextNode(" dan mulai bermain."));
    ol.appendChild(li4);
    pasang.appendChild(ol);
    root.appendChild(pasang);
  }

  if (ready) {
    var sup = el("p", "support-line");
    sup.appendChild(el("span", "support-note", "Semua patch disini gratis, terima kasih sudah jadi bagian dari proyek ini."));
    var sa = el("a", "support-link", "Beri Dukungan"); sa.href = "https://saweria.co/patchid"; sa.target = "_blank"; sa.rel = "noopener";
    sup.appendChild(sa);
    root.appendChild(sup);
  }


  var cBox = el("div", "gp-comments gp-bug-modal");
  var cClose = el("button", "gp-bug-close", "×"); cClose.type = "button"; cClose.setAttribute("aria-label", "Tutup");
  cClose.addEventListener("click", function () { cBox.classList.remove("open"); });
  cBox.appendChild(cClose);
  cBox.appendChild(el("h4", "gp-h", "Lapor bug"));
  cBox.appendChild(el("p", "gp-bug-sub", "Menemukan bug di patch ini? Laporkan di sini, laporanmu sangat membantu proyek ini."));
  var cText = el("textarea", "gp-bug-text"); cText.rows = 3; cText.maxLength = 500; cText.placeholder = "Tulis laporan bug…";
  cBox.appendChild(cText);
  var cHoney = el("input", "gp-bug-honey"); cHoney.type = "text"; cHoney.tabIndex = -1; cHoney.autocomplete = "off";
  cBox.appendChild(cHoney);
  var cRow = el("div", "gp-bug-row");
  var kind = "bug";
  var cFile = el("input", "gp-bug-file"); cFile.type = "file"; cFile.accept = "image/jpeg,image/png,image/webp"; cFile.hidden = true;
  var cShot = el("button", "gp-shot-btn", "+ Screenshot"); cShot.type = "button";
  cShot.addEventListener("click", function () { cFile.click(); });
  var cPreview = el("img", "gp-shot-preview"); cPreview.alt = ""; cPreview.hidden = true;
  cFile.addEventListener("change", function () {
    var f = cFile.files && cFile.files[0];
    if (f && ["image/jpeg", "image/png", "image/webp"].indexOf(f.type) >= 0) { cPreview.src = URL.createObjectURL(f); cPreview.hidden = false; cShot.textContent = "Ganti screenshot"; }
  });
  var cBtn = el("button", "gp-bug-btn", "Kirim"); cBtn.type = "button";
  cRow.appendChild(cShot); cRow.appendChild(cBtn);
  cBox.appendChild(cFile); cBox.appendChild(cPreview);
  cBox.appendChild(cRow);
  var cStatus = el("p", "gp-bug-status");
  cBox.appendChild(cStatus);
  var cOpenedAt = Date.now(); var cSending = false; var cOffset = 0;
  cBtn.addEventListener("click", function () {
    var message = cText.value.trim();
    var name = "Pengunjung";
    function fail(msg) { cStatus.textContent = msg; cStatus.className = "gp-bug-status err"; cSending = false; }
    if (cSending) return;
    if (message.length < 3 || message.length > 2000) { fail("Tulis laporan bugnya dulu ya (minimal 3 huruf)."); return; }
    if (/https?:\/\/|www\./i.test(message) || /https?:\/\/|www\./i.test(name)) { fail("Laporan tidak boleh berisi tautan ya."); return; }
    if (/(anjing|bangsat|kontol|memek|ngentot|bajingan|tolol|goblok)/i.test(message + " " + name)) { fail("Laporanmu mengandung kata yang tidak pantas."); return; }
    var last = 0; try { last = +localStorage.getItem("patchid-last-comment") || 0; } catch (e) {}
    if (Date.now() - last < 30000) { fail("Tunggu sebentar sebelum mengirim lagi ya."); return; }
    if (cHoney.value || Date.now() - cOpenedAt < 2000) {
      cStatus.textContent = "Terima kasih! Laporan bugmu sudah terkirim."; cStatus.className = "gp-bug-status ok"; return;
    }
    cSending = true;
    cStatus.textContent = "Mengirim…"; cStatus.className = "gp-bug-status";
    var shotFile = cFile.files && cFile.files[0];
    var upload = Promise.resolve(null);
    if (shotFile) {
      if (shotFile.size > 2097152) { fail("Screenshot terlalu besar (maksimal 2 MB)."); return; }
      var extByType = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
      var ext = extByType[shotFile.type];
      if (!ext) { fail("Screenshot harus JPG, PNG, atau WebP ya."); return; }
      var path = p.slug + "/" + Date.now() + "-" + Math.random().toString(36).slice(2, 8) + "." + ext;
      upload = fetch(SUPABASE_URL + "/storage/v1/object/bug-screenshots/" + path, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": shotFile.type },
        body: shotFile
      }).then(function (r) { if (!r.ok) throw new Error("upload"); return SUPABASE_URL + "/storage/v1/object/public/bug-screenshots/" + path; });
    }
    upload.then(function (imageUrl) {
      return fetch(SUPABASE_URL + "/rest/v1/game_comments", {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify({ project_slug: p.slug, display_name: name, kind: kind, message: message, image_url: imageUrl })
      });
    }).then(function (res) {
      if (!res.ok) throw new Error("http " + res.status);
    }).then(function () {
      try { localStorage.setItem("patchid-last-comment", String(Date.now())); } catch (e) {}
      cStatus.textContent = "Terima kasih! Laporan bugmu sudah terkirim dan akan diperiksa.";
      cStatus.className = "gp-bug-status ok";
      cText.value = ""; cFile.value = ""; cPreview.hidden = true; cShot.textContent = "+ Screenshot"; cSending = false;
    }).catch(function () { fail("Gagal mengirim. Periksa koneksimu lalu coba lagi ya."); });
  });
  root.appendChild(cBox);


  if (ready) {
    var mq = el("div", "support-marquee"); mq.hidden = true;
    var mqTrack = el("div", "support-marquee-track");
    mq.appendChild(mqTrack);
    root.appendChild(mq);
    if (!document.getElementById("support-marquee-style")) {
      var st = document.createElement("style"); st.id = "support-marquee-style";
      st.textContent = ".support-marquee{overflow:hidden;margin:14px 2px 4px;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}" +
        ".support-marquee-track{display:inline-block;white-space:nowrap;color:#aeb6c9;font-size:15px;animation:support-scroll 40s linear infinite}" +
        ".support-marquee:active .support-marquee-track{animation-play-state:paused}" +
        "@keyframes support-scroll{from{transform:translateX(0)}to{transform:translateX(-50%)}}";
      document.head.appendChild(st);
    }
    fetch(SUPABASE_URL + "/rest/v1/supporters?select=name&order=created_at.desc&limit=50", { headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY } })
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (rows) {
        var names = (rows || []).map(function (x) { return String(x.name || "").trim(); }).filter(Boolean);
        if (!names.length) return;
        var text = "Terima kasih untuk para pendukung: " + names.join("  \u2022  ") + "  \u2022  ";
        mqTrack.textContent = text + text;
        mq.hidden = false;
      }).catch(function () {});
  }

  var others = !ready ? [] : projects.filter(function (x) { return x.slug !== p.slug && GAME_PAGES[x.slug] && x.status === "ready"; });
  if (others.length) {
    root.appendChild(el("h4", "gp-h", "Patch lainnya"));
    var view = el("div", "gp-others-view");
    var oc = el("div", "gp-others");
    others.concat(others).forEach(function (x) {
      var a = el("a", "gp-oc"); a.href = "../" + GAME_PAGES[x.slug]; a.draggable = false;
      var im = el("img"); im.src = "../assets/" + x.slug + ".jpg"; im.alt = x.name; im.loading = "lazy"; im.draggable = false;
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
    function stepX() { wrapX(); if (!reduced && !dragging && Date.now() > resumeAt) mx -= 0.4; oc.style.transform = "translateX(" + mx + "px)"; othersRaf = requestAnimationFrame(stepX); }
    stepX();
    view.addEventListener("pointerdown", function (e) { dragging = true; moved = 0; startX = e.clientX; startPos = mx; try { view.setPointerCapture(e.pointerId); } catch (err) {} });
    view.addEventListener("pointermove", function (e) { if (!dragging) return; var d = e.clientX - startX; moved = Math.max(moved, Math.abs(d)); mx = startPos + d; wrapX(); });
    function endDrag() { if (!dragging) return; dragging = false; resumeAt = Date.now() + 1500; }
    view.addEventListener("pointerup", endDrag);
    view.addEventListener("pointercancel", endDrag);
    view.addEventListener("click", function (e) { if (moved > 8) { e.preventDefault(); e.stopPropagation(); } }, true);
  }
}
function ensureShiningArk(parts) {
  if (!parts[0].some(function (x) { return x.slug === "shining-ark" || x.id === 29; })) {
    parts[0] = parts[0].concat([{ id: 29, slug: "shining-ark", name: "Shining Ark", status: "ready", cover_url: "../assets/shining-ark.jpg" }]);
    parts[1] = parts[1].concat([{ project_id: 29, total_raw: 19066, total_in_scope: 13072, translated: 13072, coverage_pct: 100, final_count: 0, draft_count: 13072, review_count: 0, untranslated: 0, held_count: 5994 }]);
    parts[2] = parts[2].concat([{ project_id: 29, published: true, released_at: "2026-12-28T04:39:00.000Z", version_label: "v1", download_url: "https://github.com/nihmit/patchid/releases/download/shining-ark-v1/ShiningArk_ID_v1.xdelta" }]);
  }
  return parts;
}
function ensureWildArmsXF(parts) {
  if (!parts[0].some(function (x) { return x.slug === "wild-arms-xf" || x.id === 30; })) {
    parts[0] = parts[0].concat([{ id: 30, slug: "wild-arms-xf", name: "Wild Arms XF", status: "working", cover_url: "../assets/wild-arms-xf.jpg" }]);
    parts[1] = parts[1].concat([{ project_id: 30, total_raw: 16531, total_in_scope: 16531, translated: 16531, coverage_pct: 100, final_count: 0, final_pct: 0, draft_count: 16531, review_count: 0, untranslated: 0, held_count: 0 }]);
  }
  return parts;
}
function ensureLaPucelle(parts) {
  if (!parts[0].some(function (x) { return x.slug === "la-pucelle-ragnarok" || x.id === 24; })) {
    parts[0] = parts[0].concat([{ id: 24, slug: "la-pucelle-ragnarok", name: "La Pucelle: Ragnarok", status: "working", cover_url: "../assets/la-pucelle-ragnarok.jpg?v=2" }]);
  }
  return parts;
}
function ensureGrowlanser(parts) {
  if (!parts[0].some(function (x) { return x.slug === "growlanser-wayfarer-of-time" || x.id === 25; })) {
    parts[0] = parts[0].concat([{ id: 25, slug: "growlanser-wayfarer-of-time", name: "Growlanser: Wayfarer of Time", status: "ready", cover_url: "../assets/growlanser-wayfarer-of-time.jpg" }]);
    parts[2] = parts[2].concat([{ project_id: 25, published: true, released_at: "2026-12-26T09:07:00.000Z", version_label: "v4", download_url: "https://github.com/nihmit/patchid/releases/download/growlanser-v4/Growlanser_ID_v4.xdelta" }]);
  }
  return parts;
}
function ensurePhantomKingdom(parts) {
  if (!parts[0].some(function (x) { return x.slug === "phantom-kingdom-portable" || x.id === 26; })) {
    parts[0] = parts[0].concat([{ id: 26, slug: "phantom-kingdom-portable", name: "Phantom Kingdom Portable", status: "ready", cover_url: "../assets/phantom-kingdom-portable.jpg" }]);
    parts[2] = parts[2].concat([{ project_id: 26, published: true, released_at: "2026-12-23T12:00:00.000Z", version_label: "v9", download_url: "https://github.com/nihmit/patchid/releases/download/phantom-kingdom-v9/Phantom_ID_v9.xdelta" }]);
  }
  return parts;
}
function ensurePrincessCrown(parts) {
  if (!parts[0].some(function (x) { return x.slug === "princess-crown" || x.id === 28; })) {
    parts[0] = parts[0].concat([{ id: 28, slug: "princess-crown", name: "Princess Crown", status: "ready", cover_url: "../assets/princess-crown.jpg" }]);
    parts[2] = parts[2].concat([{ project_id: 28, published: true, released_at: "2026-12-25T06:44:00.000Z", version_label: "v1", download_url: "https://github.com/nihmit/patchid/releases/download/princess-crown-v1/PrincessCrown_ID_v1.xdelta" }]);
    parts[1] = parts[1].concat([{ project_id: 28, total_raw: 7105, total_in_scope: 7105, translated: 7102, coverage_pct: 99.96, final_count: 0, final_pct: 0, draft_count: 7102, review_count: 0, untranslated: 3, held_count: 0 }]);
  }
  return parts;
}
function ensureInnocentLife(parts) {
  if (!parts[0].some(function (x) { return x.slug === "innocent-life" || x.id === 27; })) {
    parts[0] = parts[0].concat([{ id: 27, slug: "innocent-life", name: "Innocent Life", status: "ready", cover_url: "../assets/innocent-life.jpg" }]);
    parts[2] = parts[2].concat([{ project_id: 27, published: true, released_at: "2026-12-24T17:48:00.000Z", version_label: "v1", download_url: "https://github.com/nihmit/patchid/releases/download/innocent-life-v1/InnocentLife_ID_v1.xdelta" }]);
  }
  return parts;
}
function renderParts(parts) {
  parts = ensureWildArmsXF(ensureShiningArk(ensurePrincessCrown(ensureInnocentLife(ensurePhantomKingdom(ensureGrowlanser(ensureLaPucelle(parts)))))));
  var projects = parts[0];
  var p = projects.filter(function (x) { return x.slug === SLUG; })[0];
  if (!p) return false;
  var stats = parts[1].filter(function (s) { return s.project_id === p.id; })[0] || null;
  var releases = parts[2].filter(function (r) { return r.project_id === p.id; });
  var builds = parts[3].filter(function (b) { return b.project_id === p.id; });
  document.getElementById("game-root").textContent = "";
  render(p, stats, releases, builds, projects);
  return true;
}
var FALLBACK_PARTS = [[{"id":2,"slug":"persona-3-portable","name":"Persona 3 Portable","status":"ready","cover_url":"assets/persona-3-portable.jpg"},{"id":1,"slug":"mystic-chronicles","name":"Mystic Chronicles","status":"ready","cover_url":"assets/mystic-chronicles.jpg"},{"id":4,"slug":"crimson-gem-saga","name":"Crimson Gem Saga","status":"ready","cover_url":"assets/crimson-gem-saga.jpg"},{"id":5,"slug":"star-ocean-second-evolution","name":"Star Ocean - Second Evolution","status":"ready","cover_url":"assets/star-ocean-second-evolution.jpg"},{"id":6,"slug":"lunar-silver-star-harmony","name":"Lunar - Silver Star Harmony","status":"ready","cover_url":"assets/lunar-silver-star-harmony.jpg"},{"id":14,"slug":"ys-the-oath-in-felghana","name":"Ys - The Oath in Felghana","status":"ready","cover_url":"assets/ys-the-oath-in-felghana.jpg"},{"id":11,"slug":"7th-dragon-2020","name":"7th Dragon 2020","status":"testing","cover_url":"assets/7th-dragon-2020.jpg"},{"id":15,"slug":"trails-in-the-sky","name":"Trails in the Sky","status":"ready","cover_url":"assets/trails-in-the-sky.jpg"},{"id":18,"slug":"monster-hunter-freedom-unite","name":"Monster Hunter Freedom Unite","status":"working","cover_url":"assets/monster-hunter-freedom-unite.jpg"},{"id":19,"slug":"monster-kingdom-jewel-summoner","name":"Monster Kingdom - Jewel Summoner","status":"working","cover_url":"assets/monster-kingdom-jewel-summoner.jpg"},{"id":20,"slug":"hexyz-force","name":"Hexyz Force","status":"working","cover_url":"assets/hexyz-force.jpg"},{"id":21,"slug":"jeanne-darc","name":"Jeanne d'Arc","status":"ready","cover_url":"assets/jeanne-darc.jpg"},{"id":7,"slug":"brave-story-new-traveler","name":"Brave Story - New Traveler","status":"ready","cover_url":"assets/brave-story-new-traveler.jpg"},{"id":22,"slug":"tales-of-eternia","name":"Tales of Eternia","status":"ready","cover_url":"assets/tales-of-eternia.jpg"},{"id":10,"slug":"brandish-the-dark-revenant","name":"Brandish - The Dark Revenant","status":"ready","cover_url":"assets/brandish-the-dark-revenant.jpg"},{"id":16,"slug":"ragnarok-tactics","name":"Ragnarok Tactics","status":"ready","cover_url":"assets/ragnarok-tactics.jpg"},{"id":23,"slug":"shiren-the-wanderer-4-plus","name":"Shiren the Wanderer 4 Plus","status":"ready","cover_url":"assets/shiren-the-wanderer-4-plus.jpg"},{"id":13,"slug":"popolocrois","name":"PoPoLoCrois","status":"ready","cover_url":"assets/popolocrois.jpg"}],[{"project_id":19,"total_raw":11408,"total_in_scope":11408,"translated":8540,"coverage_pct":75,"final_count":0,"final_pct":0,"draft_count":8540,"review_count":0,"untranslated":2868,"held_count":0,"health_score":52,"readiness_score":72,"distribution_ready":false,"synced_at":"2026-12-15T10:07:33.691652+00:00"},{"project_id":20,"total_raw":111363,"total_in_scope":111363,"translated":93851,"coverage_pct":84,"final_count":0,"final_pct":0,"draft_count":93851,"review_count":0,"untranslated":17512,"held_count":0,"health_score":52,"readiness_score":73,"distribution_ready":false,"synced_at":"2026-12-15T18:22:15.503535+00:00"},{"project_id":16,"total_raw":35248,"total_in_scope":31654,"translated":31654,"coverage_pct":100,"final_count":30719,"final_pct":97,"draft_count":1000,"review_count":0,"untranslated":0,"held_count":3594,"health_score":90,"readiness_score":75,"distribution_ready":false,"synced_at":"2026-12-16T03:54:23.453593+00:00"},{"project_id":21,"total_raw":13468,"total_in_scope":13468,"translated":10503,"coverage_pct":78,"final_count":0,"final_pct":0,"draft_count":10499,"review_count":0,"untranslated":2969,"held_count":0,"health_score":49,"readiness_score":69,"distribution_ready":false,"synced_at":"2026-12-17T07:16:32.874072+00:00"},{"project_id":22,"total_raw":30072,"total_in_scope":30072,"translated":15092,"coverage_pct":50,"final_count":0,"final_pct":0,"draft_count":15092,"review_count":0,"untranslated":14980,"held_count":0,"health_score":30,"readiness_score":69,"distribution_ready":false,"synced_at":"2026-12-17T08:27:49.944411+00:00"},{"project_id":23,"total_raw":18381,"total_in_scope":10845,"translated":8949,"coverage_pct":83,"final_count":0,"final_pct":0,"draft_count":8949,"review_count":0,"untranslated":1896,"held_count":7536,"health_score":32,"readiness_score":62,"distribution_ready":false,"synced_at":"2026-12-17T08:34:01.49707+00:00"},{"project_id":1,"total_raw":18660,"total_in_scope":18660,"translated":18660,"coverage_pct":100,"final_count":18660,"final_pct":100,"draft_count":0,"review_count":0,"untranslated":0,"held_count":0,"health_score":100,"readiness_score":75,"distribution_ready":false,"synced_at":"2026-12-12T09:08:50.466445+00:00"},{"project_id":4,"total_raw":6083,"total_in_scope":6083,"translated":6083,"coverage_pct":100,"final_count":6083,"final_pct":100,"draft_count":0,"review_count":0,"untranslated":0,"held_count":0,"health_score":100,"readiness_score":75,"distribution_ready":true,"synced_at":"2026-12-12T09:10:21.258745+00:00"},{"project_id":7,"total_raw":14510,"total_in_scope":13556,"translated":13556,"coverage_pct":100,"final_count":13556,"final_pct":100,"draft_count":0,"review_count":0,"untranslated":0,"held_count":954,"health_score":94,"readiness_score":75,"distribution_ready":true,"synced_at":"2026-12-12T09:13:16.243498+00:00"},{"project_id":10,"total_raw":2653,"total_in_scope":2653,"translated":2653,"coverage_pct":100,"final_count":2653,"final_pct":100,"draft_count":0,"review_count":0,"untranslated":0,"held_count":0,"health_score":100,"readiness_score":75,"distribution_ready":false,"synced_at":"2026-12-12T09:14:40.068442+00:00"},{"project_id":13,"total_raw":51381,"total_in_scope":39413,"translated":39413,"coverage_pct":100,"final_count":38247,"final_pct":97,"draft_count":0,"review_count":1166,"untranslated":0,"held_count":11968,"health_score":64,"readiness_score":72,"distribution_ready":true,"synced_at":"2026-12-13T06:41:12.179264+00:00"},{"project_id":14,"total_raw":15485,"total_in_scope":3252,"translated":2813,"coverage_pct":87,"final_count":2807,"final_pct":86,"draft_count":0,"review_count":6,"untranslated":439,"held_count":12233,"health_score":30,"readiness_score":73,"distribution_ready":true,"synced_at":"2026-12-13T15:39:18.542771+00:00"},{"project_id":11,"total_raw":12779,"total_in_scope":11921,"translated":11921,"coverage_pct":100,"final_count":11721,"final_pct":98,"draft_count":0,"review_count":200,"untranslated":0,"held_count":858,"health_score":87,"readiness_score":70,"distribution_ready":false,"synced_at":"2026-12-14T11:37:35.538036+00:00"},{"project_id":15,"total_raw":66317,"total_in_scope":63143,"translated":55326,"coverage_pct":88,"final_count":55326,"final_pct":88,"draft_count":0,"review_count":0,"untranslated":7817,"held_count":3174,"health_score":81,"readiness_score":74,"distribution_ready":true,"synced_at":"2026-12-14T11:58:51.427003+00:00"},{"project_id":6,"total_raw":14530,"total_in_scope":13663,"translated":13663,"coverage_pct":100,"final_count":13663,"final_pct":100,"draft_count":0,"review_count":0,"untranslated":0,"held_count":867,"health_score":95,"readiness_score":75,"distribution_ready":true,"synced_at":"2026-12-14T13:09:22.881369+00:00"},{"project_id":2,"total_raw":132870,"total_in_scope":129231,"translated":129229,"coverage_pct":100,"final_count":129229,"final_pct":100,"draft_count":0,"review_count":0,"untranslated":2,"held_count":3639,"health_score":98,"readiness_score":84,"distribution_ready":true,"synced_at":"2026-12-14T14:37:24.199994+00:00"},{"project_id":5,"total_raw":139912,"total_in_scope":131545,"translated":131545,"coverage_pct":100,"final_count":131545,"final_pct":100,"draft_count":0,"review_count":0,"untranslated":0,"held_count":8367,"health_score":90,"readiness_score":75,"distribution_ready":false,"synced_at":"2026-12-14T17:07:00.546231+00:00"},{"project_id":18,"total_raw":20903,"total_in_scope":20903,"translated":19202,"coverage_pct":92,"final_count":0,"final_pct":0,"draft_count":19202,"review_count":0,"untranslated":1701,"held_count":0,"health_score":61,"readiness_score":74,"distribution_ready":false,"synced_at":"2026-12-15T07:37:29.142053+00:00"}],[{"project_id":22,"published":true,"released_at":"2026-12-19T09:51:00+00:00","version_label":"v2","download_url":"https://github.com/nihmit/patchid/releases/download/tales-eternia-v2/TalesEternia_ID_v2.xdelta"},{"project_id":23,"published":true,"released_at":"2026-12-18T11:25:00+00:00","version_label":"v4","download_url":"https://github.com/nihmit/patchid/releases/download/shiren-v4/Shiren4_ID_v4.xdelta"},{"project_id":16,"published":true,"released_at":"2026-12-17T10:54:36.319+00:00","version_label":"v5","download_url":"https://github.com/nihmit/patchid/releases/download/ragnarok-v5/Ragnarok_ID_v5.xdelta"},{"project_id":6,"published":true,"released_at":"2026-12-14T00:00:00+00:00","version_label":"v7","download_url":"https://github.com/nihmit/patchid/releases/download/lunar-v7/Lunar_ID_v7.xdelta"},{"project_id":15,"published":true,"released_at":"2026-12-14T00:00:00+00:00","version_label":"v3","download_url":"https://github.com/nihmit/patchid/releases/download/trails-v3/Trails_ID_v3.xdelta"},{"project_id":2,"published":true,"released_at":"2026-12-14T00:00:00+00:00","version_label":"v7","download_url":"https://github.com/nihmit/patchid/releases/download/persona3-v7/Persona3_ID_v7.xdelta"},{"project_id":14,"published":true,"released_at":"2026-12-14T00:00:00+00:00","version_label":"v3","download_url":"https://github.com/nihmit/patchid/releases/download/ys-felghana-v3/Ys_Felghana_ID_v3.xdelta"},{"project_id":13,"published":true,"released_at":"2026-12-28T00:00:00+00:00","version_label":"v11","download_url":"https://github.com/nihmit/patchid/releases/download/popolocrois-v11/PoPoLoCrois_ID_v11.xdelta"},{"project_id":7,"published":true,"released_at":"2026-12-11T16:35:21.783+00:00","version_label":"v6","download_url":"https://github.com/nihmit/patchid/releases/download/brave-v6/Brave_ID_v6.xdelta"},{"project_id":5,"published":true,"released_at":"2026-12-11T12:07:50.07+00:00","version_label":"v12","download_url":"https://github.com/nihmit/patchid/releases/download/star-ocean-v12/StarOceanSE_ID_v12.xdelta"},{"project_id":4,"published":true,"released_at":"2026-12-11T04:34:53.133+00:00","version_label":"v14","download_url":"https://github.com/nihmit/patchid/releases/download/crimson-v14/Crimson_ID_v14.xdelta"},{"project_id":1,"published":true,"released_at":"2026-12-08T13:28:58+00:00","version_label":"v11","download_url":"https://github.com/nihmit/patchid/releases/download/mystic-v11/Mystic_ID_v11.xdelta"},{"project_id":10,"published":true,"released_at":"2026-12-08T06:57:25+00:00","version_label":"v8","download_url":"https://github.com/nihmit/patchid/releases/download/brandish-v8/Brandish_ID_v8.xdelta"}],[{"project_id":6,"built_at":"2026-12-04T05:36:19.1+00:00","version_label":"v1"},{"project_id":5,"built_at":"2026-12-03T07:43:36.368+00:00","version_label":"v1"},{"project_id":7,"built_at":"2026-12-11T16:35:21.783+00:00","version_label":"v6"},{"project_id":11,"built_at":"2026-12-12T01:31:04.658+00:00","version_label":"v5"},{"project_id":13,"built_at":"2026-12-10T04:53:40.083+00:00","version_label":"v2"},{"project_id":6,"built_at":"2026-12-04T08:27:23.978+00:00","version_label":"v3"},{"project_id":6,"built_at":"2026-12-04T06:42:19.794+00:00","version_label":"v2"},{"project_id":14,"built_at":"2026-12-12T07:22:41.381+00:00","version_label":"v2"},{"project_id":1,"built_at":"2026-11-30T12:43:16.674+00:00","version_label":"v4"},{"project_id":2,"built_at":"2026-12-01T12:31:19.436+00:00","version_label":"v3"},{"project_id":2,"built_at":"2026-11-30T10:10:30.68+00:00","version_label":"v2"},{"project_id":7,"built_at":"2026-12-04T15:13:25.274+00:00","version_label":"v3"},{"project_id":7,"built_at":"2026-12-04T12:55:50.762+00:00","version_label":"v2"},{"project_id":2,"built_at":"2026-11-30T10:10:30.902+00:00","version_label":"v1"},{"project_id":4,"built_at":"2026-12-01T12:31:19.478+00:00","version_label":"v9"},{"project_id":5,"built_at":"2026-12-11T12:07:50.07+00:00","version_label":"v12"},{"project_id":14,"built_at":"2026-12-12T01:52:56.534+00:00","version_label":"v1"},{"project_id":4,"built_at":"2026-12-10T19:09:25.653+00:00","version_label":"v13"},{"project_id":5,"built_at":"2026-12-05T18:50:58.709+00:00","version_label":"v8"},{"project_id":10,"built_at":"2026-12-07T18:51:57.627+00:00","version_label":"v11"},{"project_id":1,"built_at":"2026-12-06T18:08:55.97+00:00","version_label":"v11"},{"project_id":7,"built_at":"2026-12-06T01:54:03.656+00:00","version_label":"v5"},{"project_id":11,"built_at":"2026-12-11T14:42:05.176+00:00","version_label":"v3"},{"project_id":11,"built_at":"2026-12-12T09:33:52.808+00:00","version_label":"v7"},{"project_id":15,"built_at":"2026-12-13T07:49:44.519+00:00","version_label":"v1"},{"project_id":4,"built_at":"2026-12-11T04:34:53.133+00:00","version_label":"v14"},{"project_id":5,"built_at":"2026-12-11T10:45:21.817+00:00","version_label":"v9"},{"project_id":7,"built_at":"2026-12-04T16:15:02.631+00:00","version_label":"v4"},{"project_id":7,"built_at":"2026-12-04T12:34:59.057+00:00","version_label":"v1"},{"project_id":5,"built_at":"2026-12-05T18:12:28.461+00:00","version_label":"v7"},{"project_id":10,"built_at":"2026-12-08T05:34:47.098+00:00","version_label":"v13"},{"project_id":5,"built_at":"2026-12-14T16:59:28.966+00:00","version_label":"v13"},{"project_id":18,"built_at":"2026-12-15T07:28:23.041+00:00","version_label":"v1"},{"project_id":1,"built_at":"2026-12-06T11:07:50.788+00:00","version_label":"v9"},{"project_id":5,"built_at":"2026-12-11T11:17:14.002+00:00","version_label":"v10"},{"project_id":1,"built_at":"2026-12-06T10:53:04.218+00:00","version_label":"v8"},{"project_id":5,"built_at":"2026-12-05T14:07:01.215+00:00","version_label":"v3"},{"project_id":6,"built_at":"2026-12-07T12:30:51.743+00:00","version_label":"v4"},{"project_id":13,"built_at":"2026-12-10T03:34:36.986+00:00","version_label":"v1"},{"project_id":1,"built_at":"2026-12-06T11:54:13.339+00:00","version_label":"v10"},{"project_id":1,"built_at":"2026-12-06T07:01:09.049+00:00","version_label":"v7"},{"project_id":1,"built_at":"2026-12-06T04:22:28.156+00:00","version_label":"v6"},{"project_id":1,"built_at":"2026-12-06T01:50:06.731+00:00","version_label":"v5"},{"project_id":13,"built_at":"2026-12-12T13:38:28.034+00:00","version_label":"v5"},{"project_id":10,"built_at":"2026-12-08T06:05:49.386+00:00","version_label":"v14"},{"project_id":2,"built_at":"2026-12-07T03:44:13.695+00:00","version_label":"v4"},{"project_id":5,"built_at":"2026-12-11T11:47:57.411+00:00","version_label":"v11"},{"project_id":11,"built_at":"2026-12-12T03:20:59.034+00:00","version_label":"v6"},{"project_id":5,"built_at":"2026-12-05T15:50:07.622+00:00","version_label":"v6"},{"project_id":5,"built_at":"2026-12-05T15:18:29.996+00:00","version_label":"v5"},{"project_id":13,"built_at":"2026-12-13T05:31:45.311+00:00","version_label":"v6"},{"project_id":2,"built_at":"2026-12-07T10:34:37.854+00:00","version_label":"v6"},{"project_id":2,"built_at":"2026-12-07T04:00:46.716+00:00","version_label":"v5"},{"project_id":5,"built_at":"2026-12-05T14:43:13.444+00:00","version_label":"v4"},{"project_id":5,"built_at":"2026-12-05T13:01:30.256+00:00","version_label":"v2"},{"project_id":11,"built_at":"2026-12-14T11:30:08.679+00:00","version_label":"v9"},{"project_id":6,"built_at":"2026-12-14T12:18:37.113+00:00","version_label":"v7"},{"project_id":5,"built_at":"2026-12-14T19:02:55.246+00:00","version_label":"v14"},{"project_id":19,"built_at":"2026-12-15T09:55:11.66+00:00","version_label":"v1"},{"project_id":11,"built_at":"2026-12-09T07:57:18.007+00:00","version_label":"v1"},{"project_id":13,"built_at":"2026-12-10T10:22:47.563+00:00","version_label":"v3"},{"project_id":11,"built_at":"2026-12-13T02:52:45.873+00:00","version_label":"v8"},{"project_id":1,"built_at":"2026-12-08T07:40:52.628+00:00","version_label":"v13"},{"project_id":1,"built_at":"2026-12-08T07:05:01.714+00:00","version_label":"v12"},{"project_id":14,"built_at":"2026-12-12T08:52:56.138+00:00","version_label":"v3"},{"project_id":5,"built_at":"2026-12-14T19:08:49.089+00:00","version_label":"v15"},{"project_id":10,"built_at":"2026-12-07T18:26:21.345+00:00","version_label":"v10"},{"project_id":16,"built_at":"2026-12-16T17:04:09.883+00:00","version_label":"v3"},{"project_id":23,"built_at":"2026-12-17T08:26:41.416+00:00","version_label":"v1"},{"project_id":10,"built_at":"2026-12-07T18:11:09.296+00:00","version_label":"v9"},{"project_id":10,"built_at":"2026-12-07T16:46:25.929+00:00","version_label":"v8"},{"project_id":11,"built_at":"2026-12-09T10:29:52.078+00:00","version_label":"v2"},{"project_id":20,"built_at":"2026-12-15T18:17:06.988+00:00","version_label":"v1"},{"project_id":4,"built_at":"2026-12-10T18:31:42.99+00:00","version_label":"v12"},{"project_id":4,"built_at":"2026-12-10T16:42:22.163+00:00","version_label":"v11"},{"project_id":4,"built_at":"2026-12-10T14:20:35.347+00:00","version_label":"v10"},{"project_id":13,"built_at":"2026-12-10T11:09:58.57+00:00","version_label":"v4"},{"project_id":16,"built_at":"2026-12-15T05:39:36.589+00:00","version_label":"v1"},{"project_id":20,"built_at":"2026-12-16T19:35:48.305+00:00","version_label":"v3"},{"project_id":23,"built_at":"2026-12-18T06:51:08.113+00:00","version_label":"v4"},{"project_id":10,"built_at":"2026-12-08T02:34:49.38+00:00","version_label":"v12"},{"project_id":11,"built_at":"2026-12-11T19:43:27.872+00:00","version_label":"v4"},{"project_id":15,"built_at":"2026-12-13T10:38:21.584+00:00","version_label":"v2"},{"project_id":6,"built_at":"2026-12-14T08:42:40.815+00:00","version_label":"v5"},{"project_id":6,"built_at":"2026-12-14T10:07:21.132+00:00","version_label":"v6"},{"project_id":15,"built_at":"2026-12-13T11:36:37.939+00:00","version_label":"v3"},{"project_id":2,"built_at":"2026-12-14T13:49:51.321+00:00","version_label":"v7"},{"project_id":18,"built_at":"2026-12-16T03:32:55.962+00:00","version_label":"v2"},{"project_id":16,"built_at":"2026-12-16T03:40:30.912+00:00","version_label":"v2"},{"project_id":19,"built_at":"2026-12-16T03:46:20.28+00:00","version_label":"v2"},{"project_id":20,"built_at":"2026-12-16T03:53:28.709+00:00","version_label":"v2"},{"project_id":16,"built_at":"2026-12-16T17:16:38.866+00:00","version_label":"v4"},{"project_id":21,"built_at":"2026-12-17T06:56:17.69+00:00","version_label":"v1"},{"project_id":22,"built_at":"2026-12-17T08:03:20.828+00:00","version_label":"v1"},{"project_id":16,"built_at":"2026-12-16T19:20:05.83+00:00","version_label":"v5"}]];
var renderedCache = false;
try {
  var cached = localStorage.getItem("patchid-game-data");
  if (cached) renderedCache = renderParts(JSON.parse(cached));
} catch (e) {}
if (!renderedCache) { try { renderedCache = renderParts(FALLBACK_PARTS); } catch (e) {} }
Promise.all([
  rest("projects?select=id,slug,name,status,cover_url"),
  rest("project_statistics?select=project_id,total_raw,total_in_scope,translated,coverage_pct,final_count,final_pct,draft_count,review_count,untranslated,held_count"),
  rest("releases?select=project_id,published,released_at,version_label,download_url"),
  rest("patch_builds?select=project_id,built_at,version_label&order=built_at.desc&limit=500")
].map(function (path) { return rest(path).catch(function () { return []; }); })).then(function (parts) {
  parts = ensureWildArmsXF(ensureShiningArk(ensurePrincessCrown(ensureInnocentLife(ensurePhantomKingdom(ensureGrowlanser(ensureLaPucelle(parts)))))));
  var projects = parts[0];
  var p = projects.filter(function (x) { return x.slug === SLUG; })[0];
  if (!p) { document.getElementById("game-root").textContent = "Game tidak ditemukan."; return; }
  var stats = parts[1].filter(function (s) { return s.project_id === p.id; })[0] || null;
  var releases = parts[2].filter(function (r) { return r.project_id === p.id; });
  var builds = parts[3].filter(function (b) { return b.project_id === p.id; });
  try { localStorage.setItem("patchid-game-data", JSON.stringify(parts)); } catch (e) {}
  renderParts(parts);
}).catch(function () {
  if (!renderedCache) document.getElementById("game-root").textContent = "Data belum bisa dimuat. Coba segarkan halaman.";
});

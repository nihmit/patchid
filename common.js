"use strict";
/* Sumber bersama Patch ID: konstanta Supabase + GAME_LINKS + GAME_PAGES.
   Dimuat index.html sebelum app.js. game.js masih memuat salinannya sendiri
   karena 25 halaman game memuat game.js langsung; jaga keduanya sama
   (cek: node tools/check-shared.js). Link game tidak diubah di sini. */
var SUPABASE_URL = "https://bwjjikmoumacnkybpmvz.supabase.co";
var SUPABASE_KEY = "sb_publishable_zFK9s9Yi2jelI5gMr_XYfw_3Blygmvc";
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

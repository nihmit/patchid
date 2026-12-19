#!/usr/bin/env python3
"""(1) Pemeriksa sampul & halaman game baru — hanya membaca.

Memeriksa pola big: sampul kotak vertikal, halaman game ada Sinopsis,
tanpa label "Belum rilis", tanpa baris meta genre, halaman masuk sitemap,
tidak ada tautan kosong. Gagal (exit 1) bila ada yang beda dari pola.
"""
import glob
import os
import re
import struct
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
gagal = []

# Sampul lama yang memang persegi dan sudah diterima big.
SAMPUL_PENGECUALIAN = {"assets/mystic-chronicles.jpg"}


def jpeg_size(path):
    d = open(path, "rb").read()
    i = 2
    while i < len(d) - 9:
        if d[i] != 0xFF:
            i += 1
            continue
        m = d[i + 1]
        if m in (0xC0, 0xC1, 0xC2):
            h, w = struct.unpack(">HH", d[i + 5:i + 9])
            return w, h
        if m in (0xD8, 0x01) or 0xD0 <= m <= 0xD7:
            i += 2
            continue
        ln = struct.unpack(">H", d[i + 2:i + 4])[0]
        i += 2 + ln
    return None


# 1) Sampul utama (bukan screenshot) harus vertikal.
for p in sorted(glob.glob("assets/*.jpg")):
    if "-shot-" in p or p in SAMPUL_PENGECUALIAN:
        continue
    s = jpeg_size(p)
    if not s:
        gagal.append(f"Sampul tidak terbaca ukurannya: {p}")
    elif s[1] <= s[0]:
        gagal.append(f"Sampul tidak vertikal ({s[0]}x{s[1]}): {p}")

# 2) Halaman game: Sinopsis ada, tanpa label Belum rilis, tanpa baris meta.
sitemap = open("sitemap.xml", encoding="utf-8").read() if os.path.exists("sitemap.xml") else ""
halaman = sorted(d for d in glob.glob("*/index.html"))
for page in halaman:
    slug = page.split("/")[0]
    html = open(page, encoding="utf-8", errors="replace").read()
    if "Sinopsis" not in html:
        gagal.append(f"Halaman tanpa Sinopsis: {page}")
    if re.search(r'gp-badge"[^>]*>\s*Belum rilis', html):
        gagal.append(f"Label 'Belum rilis' di halaman Dalam proses: {page}")
    if re.search(r'class="gp-meta"[^>]*>[^<]*(RPG|Japan|USA|Europe)\s*·', html):
        gagal.append(f"Baris meta genre/region/tahun di halaman: {page}")
    if f"/{slug}/" not in sitemap:
        gagal.append(f"Halaman belum masuk sitemap: {page}")
    if 'href="#"' in html or "href='#'" in html:
        gagal.append(f"Tautan kosong di halaman: {page}")

# 3) game.js tidak boleh menambah label/meta khusus satu game.
if os.path.exists("game.js"):
    js = open("game.js", encoding="utf-8", errors="replace").read()
    if re.search(r'gp-badge[^"\']*["\']\s*Belum rilis', js):
        gagal.append("game.js menambah label 'Belum rilis'")

if gagal:
    print("Pemeriksa halaman game: ADA YANG BEDA DARI POLA")
    for g in gagal:
        print("-", g)
    sys.exit(1)
print(f"Pemeriksa halaman game: lolos ({len(halaman)} halaman, sampul vertikal, tanpa label/meta tambahan).")

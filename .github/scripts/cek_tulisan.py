#!/usr/bin/env python3
"""(4) Pemeriksa ejaan & tulisan website — hanya menandai, tidak mengubah.

Menolak frasa terlarang aturan big dan typo umum yang sudah dikenal.
Nama game/asing tidak ditandai (daftar kata diizinkan dirawat di sini).
"""
import glob
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)

TERLARANG = [
    (r"\buntuk umum\b", "frasa 'untuk umum' dilarang, pakai 'sudah rilis'/'Belum rilis'"),
    (r">\s*Komentar\s*<", "kolom Komentar sudah dihapus, cukup Lapor bug"),
]
TYPO = {
    "terjemahaan": "terjemahan", "unduhkan": "unduh", "halaman webiste": "halaman website",
    "webiste": "website", "patchh": "patch", "berandaa": "beranda",
    "selanjutnyaa": "selanjutnya", "statistk": "statistik", "riwayatt": "riwayat",
}

temuan = []
for path in sorted(glob.glob("*.html") + glob.glob("*.js") + glob.glob("*/index.html")):
    teks = open(path, encoding="utf-8", errors="replace").read()
    for no, baris in enumerate(teks.splitlines(), 1):
        for pola, pesan in TERLARANG:
            if re.search(pola, baris, re.IGNORECASE):
                temuan.append(f"{path}:{no}: {pesan}")
        rendah = baris.lower()
        for salah, benar in TYPO.items():
            if re.search(rf"\b{re.escape(salah)}\b", rendah):
                temuan.append(f"{path}:{no}: typo '{salah}', mungkin '{benar}'")

if temuan:
    print("Pemeriksa tulisan: ADA YANG PERLU DIPERBAIKI")
    for t in temuan:
        print("-", t)
    sys.exit(1)
print("Pemeriksa tulisan: lolos, tidak ada frasa terlarang/typo dikenal.")

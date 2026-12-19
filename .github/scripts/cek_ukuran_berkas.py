#!/usr/bin/env python3
"""(2) Pemeriksa ukuran berkas website — hanya membaca/memberi tahu.

Batas dari ukuran berkas kita sekarang (2026-12-19):
gambar <= 500 KB, video <= 3 MB, JS/HTML/CSS <= 150 KB.
Tidak menghapus/mengecilkan apa pun; perkecil gambar yang sudah jalan
tetap pasangannya.
"""
import glob
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)
BATAS = {
    ".jpg": 500_000, ".jpeg": 500_000, ".png": 500_000, ".webp": 500_000,
    ".mp4": 3_000_000, ".webm": 3_000_000,
    ".js": 150_000, ".html": 150_000, ".css": 150_000,
}
gagal = []
total = 0
for path in sorted(glob.glob("**/*", recursive=True)):
    if not os.path.isfile(path) or path.startswith(".git/"):
        continue
    ukuran = os.path.getsize(path)
    total += ukuran
    batas = BATAS.get(os.path.splitext(path)[1].lower())
    if batas and ukuran > batas:
        gagal.append(f"{path}: {ukuran/1e6:.2f} MB melewati batas {batas/1e6:.2f} MB")

print(f"Total ukuran repo website: {total/1e6:.1f} MB.")
if gagal:
    print("Pemeriksa ukuran berkas: ADA YANG TERLALU BESAR")
    for g in gagal:
        print("-", g)
    sys.exit(1)
print("Pemeriksa ukuran berkas: lolos, semua di bawah batas.")

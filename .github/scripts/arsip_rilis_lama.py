#!/usr/bin/env python3
"""Arsip rilis lama game yang sama, dibatasi supaya tidak menumpuk.

Aturan (usulan untuk big, 2026-12-19):
- Satu versi lama terdekat tetap terlihat publik sebagai prerelease,
  supaya pemain yang masih memakai versi sebelumnya tetap bisa mengunduh
  dan ada cadangan bila versi baru bermasalah.
- Versi yang lebih tua dari itu disembunyikan sebagai draft. Berkas,
  tag, dan catatan rilisnya tetap utuh, tidak ada yang dihapus, dan bisa
  ditampilkan lagi kapan pun dengan mengubah draft menjadi false.
- Catatan rilis tidak ditambahi keterangan apa pun: format big hanya
  "Checksum" dan "Yang diterjemahkan". Baris tanda versi lama dari versi
  skrip sebelumnya, bila sudah terlanjur ada, dibersihkan.
"""
import json, os, re, subprocess, sys

MAX_ARSIP_TERLIHAT = 1

tag_baru = sys.argv[1]
m = re.fullmatch(r"(.+)-v(\d+)", tag_baru)
if not m: sys.exit(f"tag tidak dikenal, dilewati: {tag_baru}")
prefix, versi_baru = m.group(1), int(m.group(2))
out = subprocess.check_output(["gh","api","--paginate",f"repos/{os.environ['GITHUB_REPOSITORY']}/releases?per_page=100"], text=True)
# gh --paginate menggabung array JSON berurutan; parse aman:
releases, dec, i = [], json.JSONDecoder(), 0
while i < len(out.strip()):
    obj, j = dec.raw_decode(out, i); releases += obj; i = j
    while i < len(out) and out[i].isspace(): i += 1
tanda = "> Versi lama — sudah digantikan versi yang lebih baru. Berkas tetap disimpan sebagai arsip."

lama = []
for r in releases:
    mm = re.fullmatch(r"(.+)-v(\d+)", r["tag_name"])
    if not mm or mm.group(1) != prefix or int(mm.group(2)) >= versi_baru: continue
    lama.append((int(mm.group(2)), r))
lama.sort(key=lambda x: x[0], reverse=True)

for urutan, (versi, r) in enumerate(lama):
    body = r.get("body") or ""
    args = ["gh","api","-X","PATCH",f"repos/{os.environ['GITHUB_REPOSITORY']}/releases/{r['id']}"]
    if urutan < MAX_ARSIP_TERLIHAT:
        # Arsip terdekat: tetap terlihat, ditandai prerelease.
        args += ["-F","prerelease=true","-F","draft=false"]
        label = "arsip terlihat (prerelease):"
    else:
        # Lebih tua: disembunyikan sebagai draft, berkas tetap disimpan.
        if r["draft"] and tanda not in body:
            continue
        args += ["-F","prerelease=true","-F","draft=true"]
        label = "arsip disembunyikan (draft):"
    if tanda in body:
        body = body.replace(tanda + "\n\n", "", 1).replace(tanda, "", 1).lstrip("\n")
        args += ["-f",f"body={body}"]
    subprocess.check_call(args)
    print(label, r["tag_name"])
print("selesai")

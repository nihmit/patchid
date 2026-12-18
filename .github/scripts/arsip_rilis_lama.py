#!/usr/bin/env python3
"""Tandai rilis lama game yang sama sebagai prerelease, jangan hapus.

Catatan rilis tidak ditambahi keterangan apa pun: format big hanya
"Checksum" dan "Yang diterjemahkan". Baris tanda versi lama dari versi
skrip sebelumnya, bila sudah terlanjur ada, dibersihkan.
"""
import json, os, re, subprocess, sys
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
for r in releases:
    mm = re.fullmatch(r"(.+)-v(\d+)", r["tag_name"])
    if not mm or mm.group(1) != prefix or int(mm.group(2)) >= versi_baru or r["draft"]: continue
    body = r.get("body") or ""
    args = ["gh","api","-X","PATCH",f"repos/{os.environ['GITHUB_REPOSITORY']}/releases/{r['id']}",
        "-F","prerelease=true"]
    if tanda in body:
        body = body.replace(tanda + "\n\n", "", 1).replace(tanda, "", 1).lstrip("\n")
        args += ["-f",f"body={body}"]
    subprocess.check_call(args)
    print("ditandai usang:", r["tag_name"])
print("selesai")

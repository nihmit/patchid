#!/usr/bin/env python3
"""Tandai rilis lama game yang sama sebagai usang (prerelease + catatan), jangan hapus."""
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
    if tanda not in body: body = tanda + "\n\n" + body
    subprocess.check_call(["gh","api","-X","PATCH",f"repos/{os.environ['GITHUB_REPOSITORY']}/releases/{r['id']}",
        "-F","prerelease=true","-f",f"body={body}"])
    print("ditandai usang:", r["tag_name"])
print("selesai")

#!/usr/bin/env python3
"""Susun catatan rilis format big: judul pendek, hanya Checksum + Yang diterjemahkan."""
import argparse, re, sys
p = argparse.ArgumentParser()
for a in ("game","versi","crc32_asli","region_versi","md5_asli","crc32_hasil","md5_patch","nama_patch","yang_diterjemahkan"):
    p.add_argument("--"+a, required=True)
x = p.parse_args()
def cek(pola, nilai, nama):
    if not re.fullmatch(pola, nilai.strip(), re.I): sys.exit(f"{nama} tidak valid: {nilai}")
cek(r"[0-9a-f]{8}", x.crc32_asli, "CRC32 asli"); cek(r"[0-9a-f]{8}", x.crc32_hasil, "CRC32 hasil")
cek(r"[0-9a-f]{32}", x.md5_asli, "MD5 asli"); cek(r"[0-9a-f]{32}", x.md5_patch, "MD5 patch")
if not x.nama_patch.endswith(".xdelta"): sys.exit("nama patch harus .xdelta")
items = [re.sub(r"^[-*✓\s]+", "", s).strip() for s in x.yang_diterjemahkan.replace("\\n","\n").splitlines()]
items = [s for s in items if s]
if not items: sys.exit("Yang diterjemahkan kosong")
judul = f"{x.game.strip()} {x.versi.strip()}"
body = ("## Checksum\n"
 f"- CRC32 ISO asli ({x.region_versi.strip()}): `{x.crc32_asli.lower()}`\n"
 f"- MD5 ISO asli: `{x.md5_asli.lower()}`\n"
 f"- CRC32 ISO hasil patch: `{x.crc32_hasil.lower()}`\n"
 f"- MD5 patch ({x.nama_patch.strip()}): `{x.md5_patch.lower()}`\n\n"
 "## Yang diterjemahkan\n" + "\n".join(f"- {s}" for s in items) + "\n")
open("judul-rilis.txt","w").write(judul+"\n"); open("catatan-rilis.md","w").write(body)
print(judul); print(body)

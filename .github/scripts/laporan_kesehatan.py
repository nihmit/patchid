#!/usr/bin/env python3
"""(6) Laporan kesehatan website mingguan — pendek, hanya data publik.

Menulis markdown ke stdout: halaman, ukuran repo, rilis & unduhan publik,
umur sinkron terakhir. TIDAK memuat pengunjung/laporan privat.
"""
import glob
import json
import os
import re
import urllib.request
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)


def ambil_json(url, headers=None):
    req = urllib.request.Request(url, headers=headers or {"User-Agent": "PatchID-LaporanKesehatan"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode())


halaman = sorted(glob.glob("*/index.html"))
total = sum(os.path.getsize(p) for p in glob.glob("**/*", recursive=True)
            if os.path.isfile(p) and not p.startswith(".git/"))
print("## Laporan kesehatan website Patch ID")
print(f"- Halaman game: {len(halaman)} + beranda")
print(f"- Ukuran repo website: {total/1e6:.1f} MB")

try:
    headers = {"Accept": "application/vnd.github+json", "User-Agent": "PatchID-LaporanKesehatan"}
    if os.environ.get("GH_TOKEN"):
        headers["Authorization"] = f"Bearer {os.environ['GH_TOKEN']}"
    rilis = ambil_json("https://api.github.com/repos/nihmit/patchid/releases?per_page=100", headers)
    publik = [r for r in rilis if not r["draft"] and not r["prerelease"]]
    unduhan = sum(a["download_count"] for r in publik for a in r["assets"])
    print(f"- Rilis publik: {len(publik)} game, total unduhan versi terbaru: {unduhan}")
    teratas = sorted(
        ((sum(a["download_count"] for a in r["assets"]), r["name"]) for r in publik),
        reverse=True)[:3]
    for n, nama in teratas:
        print(f"  - {nama}: {n}")
except Exception as e:
    print(f"- Rilis/unduhan: tidak terbaca ({e})")

try:
    js = open("app.js", encoding="utf-8").read()
    url = re.search(r"https://[a-z0-9]+\.supabase\.co", js).group(0)
    key = re.search(r"sb_publishable_[A-Za-z0-9_-]+|eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+", js).group(0)
    rows = ambil_json(f"{url}/rest/v1/sync_status?select=last_sync_at&id=eq.1",
                      {"apikey": key, "Authorization": f"Bearer {key}"})
    last = rows[0]["last_sync_at"]
    umur = (datetime.now(timezone.utc)
            - datetime.fromisoformat(last.replace("Z", "+00:00"))).days
    print(f"- Sinkron manual terakhir: {last} ({umur} hari lalu)")
except Exception as e:
    print(f"- Sinkron terakhir: tidak terbaca ({e})")
print("- Pemeriksa lain minggu ini: lihat tab Actions (tautan, halaman game, keamanan, ukuran, tulisan).")

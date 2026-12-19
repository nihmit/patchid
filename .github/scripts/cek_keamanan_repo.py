#!/usr/bin/env python3
"""(5) Pemeriksa keamanan repo — hanya membaca, tidak pernah menampilkan rahasia.

Memindai berkas teks untuk pola token/kunci. Laporan hanya menyebut
berkas:baris dan jenisnya, TIDAK PERNAH isi nilainya.
Kunci anon Supabase (publik, memang ada di app.js) diizinkan;
JWT dengan role service_role ditolak.
"""
import base64
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
os.chdir(ROOT)

POLA = [
    ("token GitHub", re.compile(r"\bgh[pousr]_[A-Za-z0-9]{20,}\b")),
    ("token GitHub fine-grained", re.compile(r"\bgithub_pat_[A-Za-z0-9_]{20,}\b")),
    ("kunci API sk-", re.compile(r"\bsk-[A-Za-z0-9_-]{20,}\b")),
    ("kunci AWS", re.compile(r"\bAKIA[0-9A-Z]{16}\b")),
    ("kunci privat", re.compile(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----")),
    ("token Slack", re.compile(r"\bxox[baprs]-[A-Za-z0-9-]{10,}\b")),
]
JWT = re.compile(r"\beyJ[A-Za-z0-9_-]{10,}\.([A-Za-z0-9_-]{10,})\.[A-Za-z0-9_-]{10,}\b")

temuan = []
for path in sorted(glob.glob("**/*", recursive=True)):
    if not os.path.isfile(path) or path.startswith(".git/"):
        continue
    if os.path.basename(path) in (".env",) or path.endswith((".env", ".pem", ".key")):
        temuan.append(f"{path}: berkas rahasia tidak boleh ada di repo publik")
        continue
    if os.path.splitext(path)[1].lower() in (".jpg", ".png", ".mp4", ".gif", ".webp", ".ico"):
        continue
    try:
        teks = open(path, encoding="utf-8", errors="strict").read()
    except (UnicodeDecodeError, OSError):
        continue
    for no, baris in enumerate(teks.splitlines(), 1):
        for jenis, pola in POLA:
            if pola.search(baris):
                temuan.append(f"{path}:{no}: pola {jenis} terdeteksi (isi tidak ditampilkan)")
        for m in JWT.finditer(baris):
            try:
                payload = m.group(1) + "=" * (-len(m.group(1)) % 4)
                role = json.loads(base64.urlsafe_b64decode(payload)).get("role")
            except Exception:
                role = None
            if role == "service_role":
                temuan.append(f"{path}:{no}: JWT service_role terdeteksi (isi tidak ditampilkan)")
            # role anon = kunci publik website, diizinkan.

if temuan:
    print("Pemeriksa keamanan repo: ADA TEMUAN — segera periksa & ganti token terkait")
    for t in temuan:
        print("-", t)
    sys.exit(1)
print("Pemeriksa keamanan repo: bersih, tidak ada pola rahasia (kunci anon publik diizinkan).")

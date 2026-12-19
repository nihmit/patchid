#!/usr/bin/env python3
"""(3) Pengingat sinkron manual — hanya membaca, TIDAK menjalankan sinkron.

Membaca last_sync_at dari Supabase (kunci anon publik di app.js).
Exit 2 bila sinkron terakhir lebih tua dari batas hari (perlu diingatkan),
exit 0 bila masih segar. Workflow membuat satu issue pengingat.
"""
import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
BATAS_HARI = float(os.environ.get("BATAS_HARI", "7"))


def konfigurasi():
    url = os.environ.get("SUPABASE_URL")
    key = os.environ.get("SUPABASE_ANON_KEY")
    if url and key:
        return url.rstrip("/"), key
    js = open(os.path.join(ROOT, "app.js"), encoding="utf-8").read()
    m_url = re.search(r"https://[a-z0-9]+\.supabase\.co", js)
    m_key = re.search(r"sb_publishable_[A-Za-z0-9_-]+|eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+", js)
    if not (m_url and m_key):
        raise SystemExit("URL/kunci anon Supabase tidak ditemukan di app.js")
    return m_url.group(0), m_key.group(0)


def main():
    url, key = konfigurasi()
    req = urllib.request.Request(
        f"{url}/rest/v1/sync_status?select=last_sync_at&id=eq.1",
        headers={"apikey": key, "Authorization": f"Bearer {key}"},
    )
    with urllib.request.urlopen(req, timeout=30) as r:
        rows = json.loads(r.read().decode())
    last = rows[0]["last_sync_at"]
    waktu = datetime.fromisoformat(last.replace("Z", "+00:00"))
    umur = (datetime.now(timezone.utc) - waktu).total_seconds() / 86400
    print(f"Sinkron manual terakhir: {last} ({umur:.1f} hari lalu, batas {BATAS_HARI:g} hari).")
    if umur > BATAS_HARI:
        print("PERLU SINKRON MANUAL: data website mungkin sudah tertinggal dari Studio.")
        return 2
    print("Masih segar, tidak perlu pengingat.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

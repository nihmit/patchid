#!/usr/bin/env python3
"""Pengingat label UPDATE kedaluwarsa. Exit 2 bila ada entri lewat tanggal."""
import datetime, re, sys, pathlib
today = datetime.date.fromisoformat(sys.argv[1]) if len(sys.argv) > 1 else datetime.date.today()
expired = []
for name in ("app.js", "game.js"):
    p = pathlib.Path(name)
    if not p.exists(): continue
    m = re.search(r"RECENT_UPDATES\s*=\s*\{([^}]*)\}", p.read_text())
    if not m: continue
    for slug, date in re.findall(r'"([^"]+)":\s*"(\d{4}-\d{2}-\d{2})"', m.group(1)):
        if datetime.date.fromisoformat(date) < today:
            expired.append(f"{slug} (kedaluwarsa {date}, di {name})")
if expired:
    print("Label UPDATE kedaluwarsa masih ada:\n- " + "\n- ".join(sorted(set(expired))))
    sys.exit(2)
print("Tidak ada label UPDATE kedaluwarsa.")

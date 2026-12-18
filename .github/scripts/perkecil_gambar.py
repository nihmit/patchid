#!/usr/bin/env python3
"""Perkecil gambar dengan batas kualitas: maks 1600px, JPEG q85, hanya bila hemat >=10%."""
import io, pathlib, sys
from PIL import Image
MAKS_PX, KUALITAS, MIN_HEMAT, MIN_UKURAN = 1600, 85, 0.10, 300_000
berubah = []
for nama in sys.argv[1:]:
    p = pathlib.Path(nama)
    if p.suffix.lower() not in (".jpg", ".jpeg") or not p.exists() or p.stat().st_size < MIN_UKURAN: continue
    im = Image.open(p).convert("RGB")
    if max(im.size) > MAKS_PX: im.thumbnail((MAKS_PX, MAKS_PX), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, "JPEG", quality=KUALITAS, optimize=True, progressive=True)
    if len(buf.getvalue()) <= p.stat().st_size * (1 - MIN_HEMAT):
        lama = p.stat().st_size; p.write_bytes(buf.getvalue()); berubah.append(f"{p}: {lama} -> {p.stat().st_size} B, {im.size}")
print("\n".join(berubah) if berubah else "Tidak ada gambar yang perlu diperkecil.")

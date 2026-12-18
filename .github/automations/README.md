# Otomatisasi Patch ID

1. **Draf catatan rilis** (`draf-catatan-rilis.yml`) — manual, hanya membuat
   draf rilis: judul pendek, hanya Checksum (4 baris) + Yang diterjemahkan
   (butir biasa, tanpa ✓). Tidak menerbitkan; gerbang uji main + persetujuan
   big tetap. Berkas xdelta dilampirkan manual saat menerbitkan.
2. **Pemberitahuan laporan** (`pemberitahuan-laporan.yml`) — isi bug/request
   tetap privat di Supabase, tidak pernah masuk repo publik. Agar otomatis,
   webhook Supabase perlu memanggil `repository_dispatch` jenis
   `laporan-bug-baru`/`request-game-baru` (token dibuat big sendiri di
   Supabase; jangan simpan di repo). Job sengaja gagal supaya pemilik repo
   dapat email GitHub. Sampai webhook dipasang, pemicu manual hanya untuk uji.
3. **Pengingat label UPDATE** — harian 09.00 WIT; membuka satu issue bila
   entri `RECENT_UPDATES` lewat tanggal (Lunar/Trails/Persona 3: 21 Des 2026).
4. **Arsip rilis lama** — saat rilis baru terbit, rilis lama game yang sama
   ditandai prerelease + catatan "Versi lama", tidak dihapus.
5. **Perkecil gambar** — pada PR yang menyentuh `assets/*.jpg`: maks 1600px,
   kualitas JPEG 85, hanya bila hemat ≥10% dan berkas ≥300 KB; hasil
   di-commit balik ke branch PR.

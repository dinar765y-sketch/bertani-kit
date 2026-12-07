# Bertani KIT — paket upload GitHub

Repo render untuk "Petani Pertama" versi Animated Shorts Kit (Remotion + Three.js).
Isi zip ini = isi repo (layout repo-root: `package.json` di root, `src/`, `public/`,
`scripts/`, `.github/workflows/`).

## 1. Buat repo baru (sekali saja)

- Akun: **dinar765y-sketch** (sama seperti Bertani v3 kemarin).
- Nama repo yang disarankan: **`bertani-kit`** (baru, kosong, PUBLIC — repo publik
  dapat runner GitHub Actions gratis tanpa batas menit, seperti v3 kemarin).
- Jangan pakai repo `bridge-short` yang lama — itu modul bridge-short (v1–v3),
  bukan kit ini.

## 2. Upload (via browser, seperti v3 kemarin)

1. Buka https://github.com/dinar765y-sketch/bertani-kit (setelah repo dibuat).
2. **Add file → Upload files**, lalu drag SEMUA isi folder hasil extract zip ini
   (termasuk folder tersembunyi `.github` — pastikan ikut ter-upload;
   cek di repo: `.github/workflows/render-bertani-kit.yml` harus ada).
   Alternatif: `git clone` repo kosong ini lalu `cp -r` isi zip ke dalamnya,
   `git add . && git commit -m "Bertani KIT v1" && git push`.
3. Commit dengan pesan mis. `Bertani KIT v1`.
4. JANGAN upload `node_modules/` dan `out/` (tidak ada di zip ini).

## 3. Test dulu (wajib sebelum full)

1. Tab **Actions** → workflow **"Render Bertani KIT chunks"** → **Run workflow**.
2. Pilih `mode: test` (default), `scale: 1`, `chunk_set: all` → **Run workflow**.
3. Tunggu ~2–5 menit. Download artifact **`bertani-kit-test`**, buka frame 30:
   harus **sower close-up + plakat "12.000 TAHUN LALU"**, BUKAN biru polos.
   Kalau blank, kabari Al — jangan lanjut ke full.

## 4. Full render (kalau test lolos)

1. **Run workflow** lagi → `mode: full`, `scale: 1`, `chunk_set: all`.
2. 13 job paralel (c01–c13, ~141 frame tiap chunk, total **1836 frame**),
   total dinding ~20–30 menit.
3. Download ke-13 artifact **`bertani-kit-c01` … `bertani-kit-c13`**.
4. Serahkan ke Al untuk stitch (30 fps) + mux `vo_track.mp3` (61,19 dtk) + QA Rule 26.

## 5. Yang perlu diketahui

- Komposisi: `Video` 1080×1920 @30fps, 1836 frame (durasi narasi terukur 61,19 dtk).
  Story `02_bertani` dipilih lewat env `VIDEO=02_bertani` (sudah di-set di workflow).
- `scale: 1.3333` = 2K (1440×2560): jalankan `chunk_set: a` dulu, download 7 artifact,
  HAPUS artifact gelombang A, lalu `chunk_set: b` — JANGAN `all` untuk 2K.
- Mode `stills`: render 1 rentang frame apa pun (input `frames`, mis. `998-1129`
  untuk shot harvest) — untuk QA stills tanpa render penuh.
- Total artifact 1080p ~350–450 MB (di bawah jatah 500 MB akun Free).
- Narasi (`public/bertani/vo_track.mp3`) sudah termasuk di repo, tapi TIDAK dipakai
  saat render frame — hanya dipakai saat stitch lokal.
- TIDAK ada mining/crypto — ini render video biasa (Remotion + Three.js).

# one9irl

Halaman landing untuk aplikasi Android TV buatan one9irl: DesktopTV, Class-XP, dan Q'Box.

Situs statis (HTML, CSS, JS), tanpa build. Aktifkan dengan Settings, Pages, Source: branch `main`, folder `/ (root)`.

## Mengubah isi
- Teks produk: `index.html` (satu `<article class="product">` per produk).
- Produk dengan atribut `data-repo="pemilik/repo-rilis"` otomatis menampilkan versi terbaru dan jumlah unduhan, dan tombol Unduh menunjuk ke APK rilis terbaru.
- Class-XP sementara diunduh lewat sfile. Saat sudah ada rilis GitHub publik: tambahkan `data-repo` dan atribut `data-dl` pada tombol Unduh.

Copyright © 2026 one9irl

## Halaman produk
- `index.html`: beranda satu halaman untuk semua produk.
- `qbox/index.html`: halaman Q'Box. DesktopTV dan Class-XP punya halaman sendiri di akun masing-masing (tautan "Info dan panduan" dan "Info dan fitur").

## Struktur gambar
```
assets/
  desktoptv/   icon.png, hero.jpg, ...
  class-xp/    icon.png, hero.jpg, ...
  qbox/        icon.png, hero.jpg, ...
  brand/       logo.png, banner.jpg, favicon-64.png, apple-touch-icon.png, og-image.jpg
```
Satu folder per produk. `icon.png` (192x192) dan `hero.jpg` (lebar sekitar 1100 px, di bawah 300 KB) dipakai di kartu produk. Nama berkas huruf kecil tanpa spasi. Repo ini publik: jangan unggah gambar yang menampilkan PIN, IP, kode perangkat, atau QR yang bisa dipindai.

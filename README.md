# one9irl

Halaman landing untuk aplikasi Android TV buatan one9irl: DesktopTV, Class-XP, dan Q'Box.

Situs statis (HTML, CSS, JS), tanpa build. Aktifkan dengan Settings, Pages, Source: branch `main`, folder `/ (root)`.

## Mengubah isi
- Teks produk: `index.html` (satu `<article class="product">` per produk).
- Produk dengan atribut `data-repo="pemilik/repo-rilis"` otomatis menampilkan versi terbaru dan jumlah unduhan, dan tombol Unduh menunjuk ke APK rilis terbaru.
- Class-XP sementara diunduh lewat sfile. Saat sudah ada rilis GitHub publik: tambahkan `data-repo` dan atribut `data-dl` pada tombol Unduh.

Copyright © 2026 one9irl

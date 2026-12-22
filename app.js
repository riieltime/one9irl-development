// Mengambil versi terbaru dan jumlah unduhan dari GitHub Releases untuk produk yang punya data-repo.
// Bila gagal (offline, batas permintaan), teks bawaan di HTML tetap dipakai.
(function () {
  document.querySelectorAll('.product[data-repo]').forEach(function (el) {
    var repo = el.getAttribute('data-repo');
    fetch('https://api.github.com/repos/' + repo + '/releases', { headers: { Accept: 'application/vnd.github+json' } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (list) {
        var rel = list.filter(function (x) { return !x.draft && !x.prerelease; })[0];
        if (!rel) return;
        var ver = el.querySelector('[data-stat="version"]');
        if (ver) ver.textContent = rel.tag_name;
        var total = 0;
        list.forEach(function (x) { (x.assets || []).forEach(function (a) { total += a.download_count || 0; }); });
        var dl = el.querySelector('[data-stat="downloads"]');
        if (dl && total > 0) { dl.textContent = total + ' unduhan'; dl.hidden = false; }
        var apk = (rel.assets || []).filter(function (a) { return /\.apk$/.test(a.name); })[0];
        var btn = el.querySelector('[data-dl]');
        if (btn && apk) btn.href = apk.browser_download_url;
      })
      .catch(function () {});
  });
})();

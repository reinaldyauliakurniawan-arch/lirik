/* Perbaikan id lagu bawaan yang dulu salah nama: "That's What Friends Are For"
   (Dionne Warwick) dulu memakai id seed-always-bon-jovi, padahal itu id lagu
   Bon Jovi. Id diganti saat halaman dimuat, pustaka yang sudah tersimpan ikut
   diperbaiki, dan tautan lama diarahkan ke id barunya. */
(function () {
  var RENAME = { 'seed-always-bon-jovi': 'seed-that-s-what-friends-are-for-dionne-warwick' };

  if (Array.isArray(window.LirikSeed)) {
    window.LirikSeed.forEach(function (song) {
      if (song && RENAME[song.id]) song.id = RENAME[song.id];
    });
  }

  try {
    var raw = localStorage.getItem('lirik:v2');
    if (raw) {
      var saved = JSON.parse(raw);
      if (saved && Array.isArray(saved.songs)) {
        var changed = false;
        saved.songs.forEach(function (song) {
          if (song && RENAME[song.id]) { song.id = RENAME[song.id]; changed = true; }
        });
        if (changed) localStorage.setItem('lirik:v2', JSON.stringify(saved));
      }
    }
  } catch (e) {}

  try {
    var match = /^#\/song\/([^/?#]+)$/.exec(location.hash || '');
    var id = match ? decodeURIComponent(match[1]) : '';
    if (id && RENAME[id]) location.hash = '#/song/' + encodeURIComponent(RENAME[id]);
  } catch (e) {}
})();

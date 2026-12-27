/* Lagu yang sudah dihapus dari aplikasi dibuang juga dari pustaka yang tersimpan:
   "Rude" (MAGIC!), "Save The Last Dance For Me" (Michael Bublé) dihapus 2026-12-26,
   "To The Sky" (Owl City) dihapus 2026-12-27. */
(function () {
  var HAPUS = {
    'seed-rude-magic': true,
    'seed-save-the-last-dance-for-me-michael-buble': true,
    'seed-to-the-sky-owl-city': true
  };
  if (Array.isArray(window.LirikSeed)) {
    window.LirikSeed = window.LirikSeed.filter(function (song) { return !(song && HAPUS[song.id]); });
  }
  try {
    var raw = localStorage.getItem('lirik:v2');
    if (raw) {
      var saved = JSON.parse(raw);
      if (saved && Array.isArray(saved.songs)) {
        var before = saved.songs.length;
        saved.songs = saved.songs.filter(function (song) { return !(song && HAPUS[song.id]); });
        if (saved.songs.length !== before) localStorage.setItem('lirik:v2', JSON.stringify(saved));
      }
    }
  } catch (e) {}
})();

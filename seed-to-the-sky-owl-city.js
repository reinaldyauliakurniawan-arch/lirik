/* "To The Sky" (Owl City) dihapus dari aplikasi 2026-12-27.
   Skrip ini membuangnya dari seed dan dari pustaka yang sudah tersimpan. */
(function () {
  var HAPUS = { 'seed-to-the-sky-owl-city': true };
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

/* Perbaikan id lagu bawaan yang dulu salah nama: "That's What Friends Are For"
   (Dionne Warwick) dulu memakai id seed-always-bon-jovi, padahal itu id lagu
   Bon Jovi. Id diganti saat halaman dimuat, pustaka yang sudah tersimpan ikut
   diperbaiki, dan tautan lama diarahkan ke id barunya. */
(function () {
  var RENAME = { 'seed-always-bon-jovi': 'seed-that-s-what-friends-are-for-dionne-warwick' };
  /* Akor Verse 3 "In A Rush" (Blackstreet) dilengkapi dari tab versi 2 di
     Ultimate Guitar (kunci Db), ditranspos +1 semitone ke kunci D seperti
     tab yang dipakai situs. */
  var LIRIK_LAMA = "[Verse 3]\nAnd when I say inside, I mean deep\nYou fill my soul with something I cannot explain\nWhat's over me";
  var LIRIK_BARU = "[Verse 3]\nGm             C7              D\nAnd when I say inside, I mean deep\nC7                FM7\nYou fill my soul with something I cannot explain\nEm7    A\nWhat's over me";

  function perbaikiAkor(song) {
    if (song && song.id === 'seed-in-a-rush-blackstreet' && typeof song.text === 'string') {
      var baru = song.text.replace(LIRIK_LAMA, LIRIK_BARU);
      if (baru !== song.text) { song.text = baru; return true; }
    }
    return false;
  }

  if (Array.isArray(window.LirikSeed)) {
    window.LirikSeed.forEach(function (song) {
      if (song && RENAME[song.id]) song.id = RENAME[song.id];
      perbaikiAkor(song);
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
          if (perbaikiAkor(song)) changed = true;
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

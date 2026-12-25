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

  /* Akor "Cheek to Cheek" (Tony Bennett & Lady Gaga) ditulis ulang: progresi tab
     Ultimate Guitar sebelumnya tidak cocok dengan rekaman (kunci C). */
  var CHEEK_ID = 'seed-cheek-to-cheek-tony-bennett-lady-gaga';
  var CHEEK_CIRI = 'N.C.  A7 Am7  B7';
  var CHEEK_BARU = `Cheek to Cheek - Tony Bennett & Lady Gaga

Tuning: E A D G B E Key: C Capo: No capo

[Intro]
C        Dm7   G7        C        Dm7   G7
Heaven......, I'm in heaven...
C                         Dm7       G7
And my heart beats so, that I can hardly speak.
Em7        A7        Dm7       G7
And I seem to find the happiness, I seek..
Dm7          G7                 C
When we're out together dancing cheek to cheek.

[Verse 1]
C        Dm7   G7        C        Dm7   G7
Heaven,  I'm in heaven.
C                                      Dm7       G7
And the cares that hung around me through the week.
C                       Em7            A7
Seem to vanish, like a gambler's lucky streak.
Dm7                  G7                 C
When we're out together dancing, cheek to cheek.

[Verse 2]
Dm7        G7           C
Oh, I love to climb a mountain.
Dm7          G7         C
And reach the highest peak. (Me too)
Dm7           G7           C          Am7
But it doesn't thrill me half as much,
Dm7       G7        C
as dancing cheek to cheek.

[Verse 3]
Dm7          G7        C
And I love to go out fishing.
Dm7       G7        C
In a river or a creek.
Dm7           G7         C
But I don't enjoy it half as much.
Dm7       G7           C
As dancing cheek to cheek.

[Chorus]
Cm7                        F7     F#dim
Dance with me, I want my arm about you.
Fm7
The charm about you.
     Am7   Dm7   G9
Will carry me through.
   C       Dm7
To heaven. (Heaven)
     G7     C      Dm7
Yes, I'm in heaven (I'm in heaven..)
G7     C              Dm7           Em7    A7
And my heart beats so that I can hardly speak...
Dm7   G7                   C      A7
And I seem to find the happiness I seek.
Dm7           G7               C
When we're out together dancing cheek to cheek.

[Break]
| C Dm7 G7 | C | C Dm7 G7 | C |
  Go          Whoo uhu
| Em7 A7 | Dm7 G7 | C | C |
| C Dm7 G7 | C | C Dm7 G7 | C |

[Chorus]
Cm7                        F7     F#dim
Dance with me, I want my arm about you.
Fm7
The charm about you.
     Am7   Dm7   G9
Will carry me through.
   C       Dm7
To heaven. (Heaven)
     G7     C      Dm7
Yes, I'm in heaven (I'm in heaven..)
G7     C              Dm7           Em7    A7
And my heart beats so that I can hardly speak...
Dm7   G7                   C      A7
And I seem to find the happiness I seek.
Dm7           G7               C
When we're out together dancing cheek to cheek.

[Outro]
Dm7          G7               C
Out together dancing cheek to cheek...
| C | Dm7 G7 | C |
Parroopap, parroopap, parroopap, parroopap, paroopappa, papperoopap, pap..`;

  /* Link video "Iris" (Goo Goo Dolls) diganti ke video resmi 4K remaster. */
  var VIDEO_FIX = { 'seed-iris-goo-goo-dolls': 'NdYWuo9OFAw' };
  function perbaikiVideo(song) {
    if (!song || !VIDEO_FIX[song.id]) return false;
    if (song.video === VIDEO_FIX[song.id]) return false;
    song.video = VIDEO_FIX[song.id];
    return true;
  }

  function perbaikiAkor(song) {
    if (!song || typeof song.text !== 'string') return false;
    if (song.id === 'seed-in-a-rush-blackstreet') {
      var baru = song.text.replace(LIRIK_LAMA, LIRIK_BARU);
      if (baru !== song.text) { song.text = baru; return true; }
    }
    if (song.id === CHEEK_ID && song.text.indexOf(CHEEK_CIRI) !== -1 && song.text !== CHEEK_BARU) {
      song.text = CHEEK_BARU;
      return true;
    }
    return false;
  }

  if (Array.isArray(window.LirikSeed)) {
    window.LirikSeed.forEach(function (song) {
      if (song && RENAME[song.id]) song.id = RENAME[song.id];
      perbaikiVideo(song);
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
          if (perbaikiVideo(song)) changed = true;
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

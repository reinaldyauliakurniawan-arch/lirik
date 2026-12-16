window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-they-cant-take-that-away-from-me-ella-fitzgerald",
  "title": "They Can't Take That Away From Me",
  "artist": "Ella Fitzgerald",
  "video": "oeSkP-xcK8U",
  "text": `They Can't Take That Away From Me - Ella Fitzgerald

[Verse]
                      Gmaj7   Am7 
The way you wear your hat
 Bm7         Gdim     Am7  D9 
The way you sip your tea
           D11    Gmaj7    G7 
The memory of all that
        Cmaj7           E7         A7 
No they can't take that away from me

[Verse]
             Dsus         Gmaj    Am7 
The way your smile just beams
 Bm7         Gdim     Am7  D9 
The way you sing off key
            D11      G      Gmaj7 
The way you haunt my dreams
 G7  G6      Cmaj7           D7        G 
No, no they can't take that away from me

[Middle 8]
 Gbsus  Bm    Gb7   Bm   Gb7            Bm7    E7  A7 D    Dbm7b5 
We may never never meet again, on that bumpy road to love
 Gbsus      Bm      Gb7    Bm       E7     A7   Dsus 
Still I'll always, always keep the memory of

[Verse]
                      Gmaj7     Am7 
The way you hold your knife
 Bm7        Gdim    Am7  D9 
The way we danced till three
            D11        Gmaj7    G7 
The way you changed my life
            C               E7         A7 
No, no they can't take that away from me
 F7       G          Abdim  Am   D13   G 
No, they can't take that   away from  me`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-they-cant-take-that-away-from-me-ella-fitzgerald'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

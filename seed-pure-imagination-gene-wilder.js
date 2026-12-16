window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-pure-imagination-gene-wilder",
  "title": "Pure Imagination",
  "artist": "Gene Wilder",
  "video": "1y8aYd9uqFY",
  "text": `Pure Imagination - Gene Wilder

[Verse]
          Dm7           G7      Cmaj7              A7
Come with me and you'll be in a world of pure imagination
       Dm7              G7      Cmaj7
Take a look and you'll see into your imagination
       Dm7          G7            Cmaj7                 A7
We'll begin with a spin traveling in the world of my creation
           Dm7      G7
What we'll see will defy
Emaj7
explanation

[Chorus]
Fmaj7                  Em7   Dm           G7        C
If you want to view paradise simply look around and view it
D9                    Em
Anything you want to, do it
A7
Wanna change the world?
Dm              G7
There's nothing to it

[Verse]
         Dm7       G7      Cmaj7              A7
There is no life I know to compare with pure imagination
       Dm7               G7
Living there, you'll be free
       Bm7   G7      Cmaj7
If you truly wish to be

[Chorus]
Fmaj7                  Em7   Dm           G7        C
If you want to view paradise simply look around and view it
D9                    Em
Anything you want to, do it
A7
Wanna change the world?
Dm              G7
There's nothing to it

[Outro]
         Dm7       G7      Cmaj7              A7
There is no life I know to compare with pure imagination
       Dm7               G7
Living there, you'll be free
       Bm7   G7      Cmaj7
If you truly wish to be`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-pure-imagination-gene-wilder'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

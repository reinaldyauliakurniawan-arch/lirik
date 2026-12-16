window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-one-last-cry-brian-mcknight",
  "title": "One Last Cry",
  "artist": "Brian McKnight",
  "video": "sz-NhGanOAE",
  "text": `One Last Cry - Brian McKnight

Capo on the 6th fret

[Intro]
C  Dm  Em  F  G  Am  F G

[Verse]
C            Dm                Em
My shattered dreams and broken heart
     F      G    C
are mending on a shelf.
      Dm          Em
I saw you holding hands
          F       G       C
standing close to someone else.
       Dm       Em
Now I sit all alone
        Emaj7                  Am
wishing all my feelings were gone.
           Dm
I gave my best to you.
            G
Nothing for me to do.

[Chorus]
                  C             Em
But I've one last cry. One last cry
           F          Em
before I leave it all behind.
            F                 Emaj7         Am
I've gotta put you out of my mind this time.

Stop living a lie.
   Dm        G                C      F
I guess I'm down to my last cry.
 G
Cry

[Verse]
C     Dm             Em
I was here, you were there
          F     G      C
guess we never could agree.
          Dm            Em
While the sun shines on you
            F       G        C
I need some love to rain on me.
        Dm       Em
Still I sit all alone
       Emaj7                   Am
wishing all my feelings were gone.
             Dm
I gotta get over you.
           G
Nothing for me to do~

[Chorus]
                  C             Em
But I've one last cry. One last cry
           F          Em
before I leave it all behind.
            F                 Emaj7         Am
I've gotta put you out of my mind this time.

Stop living a lie.

[Bridge]
     Dm                Em
I know I've gotta be strong
      Fm                 Gm
Coz 'round me life goes on and on
      Ab        Gb Ab
and on... and on.

[Interlude]
C - Dm - Em - F - G - Am

           Dm
I'm gonna dry my eyes
              G
Right after I have my...

[Chorus]
                  C             Em
But I've one last cry. One last cry
           F          Em
before I leave it all behind.
            F                 Emaj7                   Am
I've gotta put you out of my mind for the very last time.

Been living a lie.
  F        G
I guess I'm down
       F    Em
I guess I'm down
  Dm        G                C
I guess I'm down to my last cry.`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-one-last-cry-brian-mcknight'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

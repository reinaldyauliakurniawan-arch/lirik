window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-one-last-breath-creed",
  "title": "One Last Breath",
  "artist": "Creed",
  "video": "qnkuBUAwfe0",
  "text": `One Last Breath - Creed

[Intro]

D A Bm G (x2)


[Verse 1]

D               A                 Bm
Please come now, I think I'm falling
                 G                   D
I'm holding on to all I think is safe
             A                      Bm
I seem to've found the road to nowhere
         G               D
and I'm trying to escape
            A                    Bm
I yelled back when I heard thunder
         G                      D
but I'm down to one last breath
      A             Bm          G
and with it let me say, let me say


[Chorus]

D          F#
Hold me now
        Bm              G                  D
I'm six feet from the edge and I'm thinkin'
           F#         Bm       G
maybe six feet ain't so far down


[Instrumental]

D A Bm G (x2)


[Verse 2]

D           A                   Bm
I'm looking down, now that it's over
               G                 D
reflecting on all of my mistakes
               A                 Bm
I thought I found the road to somewhere,
 G                      D
somewhere in His grace
          A              Bm
I cried out "Heaven save me!"
         G                      D
but I'm down to one last breath
       A          Bm           G
and with it let me say, let me say


[Chorus]

D          F#
Hold me now
        Bm              G                  D
I'm six feet from the edge and I'm thinkin'
           F#         Bm       G
maybe six feet ain't so far down

D          F#
Hold me now
        Bm              G                  D
I'm six feet from the edge and I'm thinkin'
           F#         Bm       G
maybe six feet ain't so far down

    Bm       G

    Bm       G
I'm so far down


[Bridge]

Em       G        D
Sad eyes follow me
                A                 Bm               G
'cause I still believe there's something left for me
Em             G          D
so please come stay with me
              A                   Bm              G
'cause I still believe there's something left for you and me

for you and me, for you and me


[Violin Interlude]

D           F#
Hold me now
        Bm              G
I'm six feet from the edge and I'm thinkin' (thinkin')


[Chorus]

D          F#
Hold me now
        Bm              G                  D
I'm six feet from the edge and I'm thinkin'
           F#         Bm       G
maybe six feet ain't so far down

D          F#
Hold me now
        Bm              G                  D
I'm six feet from the edge and I'm thinkin'
           F#         Bm       G
maybe six feet ain't so far down


[Outro]

D               A                 Bm
Please come now, I think I'm falling
                 G                   D
I'm holding on to all I think is safe`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-one-last-breath-creed'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

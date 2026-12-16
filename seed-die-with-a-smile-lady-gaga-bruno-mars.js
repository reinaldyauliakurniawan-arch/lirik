window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-die-with-a-smile-lady-gaga-bruno-mars",
  "title": "Die With A Smile",
  "artist": "Lady Gaga & Bruno Mars",
  "video": "kPa7bsKwL-c",
  "text": `Die With A Smile - Lady Gaga & Bruno Mars

[Verse 1]
Amaj7                    Dmaj7
      Ooh ooh

Amaj7                    Dmaj7
I, I just woke up from a dream
                               Amaj7
Where you and I had to say goodbye
                             Dmaj7
And I don't know what it all means
                           Dmaj7
But since I survived, I realized

[Pre-Chorus 1]
                                   Amaj7
Wherever you go, that's where I'll follow
                    C#m7
Nobody's promised tomorrow
                                           F#sus4
So I'ma love you every night like it's the last night
              F# N.C.    F#
Like it's the last night

[Chorus 1]
       Bm7               Bm7/E                C#m7  F#m
If the world was ending, I'd wanna be next to you
       Bm7                Bm7/E                 C#m7    F#m
If the party was over and our time on Earth was through
          Bm7                 Bm7/E     A  E/G#        F#m   C#m7
I'd wanna hold you just for a while and die---- with a smile
       Bm7               E9sus4  N.C.             Amaj7     Dmaj7
If the world was ending, I'd     wanna be next to you,  ooh ooh

[Verse 2]
     Amaj7                           Dmaj7
Ooh, lost, lost in the words that we scream
                              Amaj7
I don't even wanna do this anymore
                                         Dmaj7
'Cause you already know what you mean to me
                                           Dmaj7
And our love's the only war worth fighting for

[Pre-Chorus 2]
                                   Amaj7
Wherever you go, that's where I'll follow
                    C#m7
Nobody's promised tomorrow
                                           F#sus4
So I'ma love you every night like it's the last night
              F# N.C.    F#
Like it's the last night

[Chorus 2]
       Bm7               Bm7/E                C#m7  F#m
If the world was ending, I'd wanna be next to you
       Bm7                Bm7/E                 C#m7    F#m
If the party was over and our time on Earth was through
          Bm7                 Bm7/E     A  E/G#        F#m   C#m7
I'd wanna hold you just for a while and die---- with a smile
       Bm7               E9sus4  N.C.             Bm   Bm/E
If the world was ending, I'd     wanna be next to you

[Bridge]
              C#m7  F#m
Right next to you
        Bm7  Bm7/E
Next to you
              C#m7  F#m
Right next to you,       oh-oh

[Interlude]
Bm9  E13  C#m7  F#m
Bm9  E13  C#m7  F#m

[Chorus 3]
       Bm7               Bm7/E                C#m7  F#m
If the world was ending, I'd wanna be next to you
       Bm7                Bm7/E                 C#m7    F#m
If the party was over and our time on Earth was through
          Bm7                 Bm7/E     A  E/G#        F#m   C#m7
I'd wanna hold you just for a while and die---- with a smile
       Bm7               C#7                  F#m  B7
If the world was ending, I'd wanna be next to you
       Bm7               E9sus4  N.C.             Amaj7     Dmaj7
If the world was ending, I'd     wanna be next to you,  ooh-ooh

[Outro]
                     Amaj7
I'd wanna be next to you`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-die-with-a-smile-lady-gaga-bruno-mars'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

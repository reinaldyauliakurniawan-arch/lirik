window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-live-high-jason-mraz",
  "title": "Live High",
  "artist": "Jason Mraz",
  "video": "qrlZ-IBohbg",
  "text": `Live High - Jason Mraz

[Intro]
A C#m7 (Cm7) Bm7 Dm7

[Verse 1]
                A
I try to picture a girl
                  C#m7
Through a looking glass
                         D
See her as a carbon atom
                Dm7
See her eyes and stare back at them
           A
See that girl
        C#m7
As her own new world
                        D                               Dm7      A
Though a home is on the surface, she is still a universe
                                C#m7
Glory God, oh God is peeking through the blinds
             D
Are we all here standing naked
            Dm7                              A
Taking guesses at the actual date and time
                        C#m7
Oh my, justifying reasons why
        D                               Dm7
Is an absolutely insane resolution to live by

[Chorus]
        A
Live high
         C#m7
Live mighty
Cm7   Bm7
Live righteously
Dm7
     Taking it easy
        A           C#m7
Live high, live mighty
Cm7   Bm7            Dm7
Live righteously

[Verse 2]
                          A
     Try to picture the man
                    C#m7
To always have an open hand
                D
See him as a giving tree
                Dm7
See him as matter
                        A
Matter fact he's not a beast
               C#m7
No not the devil either
                D
Always a good deed doer
        Dm7                                  A
And it's laughter that we're making after all
                                C#m7
The call of the wild is still an order nationwide
        D
In the order of the primates
        Dm7                 A
All our politics are too late
                     C#m7
Oh my, the congregation in my mind
        D
Is this assembly singing of gratitude
Dm7
Practicing their loving for you

[Chorus]
            A
Live high
           C#m7
Live mighty
Cm7     Bm7
Live righteously
Dm7
     Taking it easy
        A           C#m7
Live high, live mighty
Cm7   Bm7
Live righteously

[Bridge]
              Dmaj7
Sing it out
             Dm7
And just take it easy
        C#m7                    F#m
And celebrate the malleable reality
Bm
Nothing is ever as it seems
        Dm7
This life is but a dream

[Solo]
A  C#m7 (Cm7) Bm7 Dm7  (x2)
Live high

[Chorus]
            A
Live high
           C#m7
Live mighty, mighty, mighty
Cm7     Bm7
Oh,     Live righteously
Dm7
     Taking it easy
          A         C#m7
Live high,        live mighty
   Cm7    Bm7
Oh, live righteously
Dm7             A
      Just taking it easy
           C#m7
Oh, live mighty, mighty
    Cm7    Bm7
Oh, live righteously
                Dm7
And sing it out
                   A
Just take it easy.
             C#m7
I say live high!
        Cm7  Bm7
Oh! Live righteously!
Dm7
       Just take it easy…`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-live-high-jason-mraz'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

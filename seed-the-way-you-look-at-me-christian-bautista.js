window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-the-way-you-look-at-me-christian-bautista",
  "title": "The Way You Look at Me",
  "artist": "Christian Bautista",
  "video": "9_9ADpx5FHE",
  "text": `The Way You Look at Me - Christian Bautista

Tuning: E A D G B E
Capo: 1st fret

[Verse]

C           G               Am
No one ever saw me like you do
C                   G              Am
All the things that I could add up to
  F               Em               Dm
I never knew just what a smile was worth
         Em       F              Dm           G
But your eyes say everything without a single word


[Chorus]

             C                  G               F
’Cause there’s something in the way you look at me
        C           G                        F
It’s as if my heart knows you’re the missing piece
              Am                G                D
You make me believe that there’s nothing in this world I can’t be
    F                   Em
I’d never know what you see
             F               G               C
But there’s something in the way you look at me


[Instrumental]

G   F   G


[Verse]

C           G               Am
If I could freeze the moment in my mind
C                   G              Am
Be the second that you touch your lips to mine
  F               Em               Dm
I’d like to stop the clock make time stand still
         Em       F              Dm           G
Coz baby this is just the way I always wanna feel


[Chorus]

             C                  G               F
’Cause there’s something in the way you look at me
        C           G                        F
It’s as if my heart knows you’re the missing piece
              Am                G                D
You make me believe that there’s nothing in this world I can’t be
    F                   Em
I’d never know what you see
             F               G               C
But there’s something in the way you look at me


[Instrumental]

Em


[Bridge]

Am
I don’t know how or why
Em                   F   G
I feel different in your eyes
Am                                  F   G
All I know is that it happens every time


[Chorus]

             C                  G               F
’Cause there’s something in the way you look at me
        C           G                        F
It’s as if my heart knows you’re the missing piece
            Am                 G                 D
You make me believe that there’s nothing in this world I can’t be
    F                   Em
I’d never know what you see
             F               G               C
But there’s something in the way you look at me


[Instrumental]

G F G

                    C
The way you look at me.`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-the-way-you-look-at-me-christian-bautista'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-i-wanna-grow-old-with-you-westlife",
  "title": "I Wanna Grow Old With You",
  "artist": "Westlife",
  "video": "1WCIrw85zbQ",
  "text": `I Wanna Grow Old With You - Westlife

I Wanna Grow Old With You
Westlife
Key: G
BPM: 59

Video is in key of Bb (Guitar can use capo 3):
http://www.youtube.com/watch?v=5zE1gBYVaVk

Intro: | G | CM7 | G | CM9 |

Verse 1:
        G                CM7
Another day without your smile
        G               CM7
Another day just passes by
          G                CM7
But now I know how much it means
           G                    CM7
For you to stay Right here with me

Pre-Chorus 1:
            Am               G                  D       D4
The time we spent apart will make our love grow stronger
       Am                  G/B         D     D4
But it hurt so bad I can't take it any longer

Chorus 1:
             G
I wanna grow old with you
            CM7
I wanna die lying in your arms
             G
I wanna grow old with you
           CM7
I wanna be looking in your eyes
           Em           D/F#
I wanna be there for you
        G    D/F#      C
Sharing everything you do
             G           CM7
I wanna grow old with you

Verse 2:
           G                CM7
A thousand miles between us now
          G            CM7
It causes me to wonder how
         G                  CM7
Our love tonight remains so strong
             G              CM7
It makes our risk right all along

Pre-Chorus 2:
            Am               G                  D       D4
The time we spent apart will make our love grow stronger
       Am                  G/B         D     D4
But it hurt so bad I can't take it any longer

Chorus 1:
             G
I wanna grow old with you
            CM7
I wanna die lying in your arms
             G
I wanna grow old with you
           CM7
I wanna be looking in your eyes
           Em           D/F#
I wanna be there for you
        G    D/F#      C
Sharing everything you do
             G           CM7
I wanna grow old with you

Bridge:
Am                  D
Things can come and go I know but
G    D/F# Em D
Baby I believe
C
Something's burning strong between us
D                 E
Makes it clear to me

Chorus 3:
             A
I wanna grow old with you
            DM7
I wanna die lying in your arms
             A
I wanna grow old with you
           DM7
I wanna be looking in your eyes
           F#m          E/G#
I wanna be there for you
        A    E/G#      D
Sharing everything you do
             A
I wanna grow old with you
            DM7
I wanna die lying in your arms
             A
I wanna grow old with you
           DM7
I wanna be looking in your eyes
           F#m          E/G#
I wanna be there for you
        A    E         D
Sharing everything you do
             A           DM7 E AM9
I wanna grow old with you`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-i-wanna-grow-old-with-you-westlife'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

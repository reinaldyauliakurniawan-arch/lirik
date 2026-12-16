window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-our-love-is-here-to-stay-frank-sinatra",
  "title": "Our Love Is Here To Stay",
  "artist": "Frank Sinatra",
  "video": "Wi6f5YO6om0",
  "text": `Our Love Is Here To Stay - Frank Sinatra

[Verse 1]
           Em7    A7                 D     F#m7  Fm7
It's very clear, our love is here to stay
           Em7  A7              F#     B7
Not for a year. But, ever and a day
       A  B7      Em7       A7       D     B7      Em7      F#
The radio and the telephone and the movies that we know
    Bm                E7                G       A
May be passin' fancies, and in time may go...
               Em7   A7                  D     F#m7 Fm7
But, ooooh my dear, our love is here to stay
          Em7     A7                F#    B7
Together we're - goin' a long, long way
             A           B7         Em7          A7
In time The Rockies may crumble - Gibraltar may tumble
D             B7     Em7     Fdim
They're only made of clay
    F#m7  B7     Em7  A7  D
But, our love is here to stay...

[Verse 2]
       A   B7     Em7        A7     D       B7      Em7      F#
The radio and the telephone and the movies that we know
    Bm                E7               G       A
May be passin' fancies and in time may go...

               Em7  A7                  D      F#m7 Fm7
But, Ooooh my dear, our love is here to stay
          Em7     A7                F#     B7
Together we're - goin' a long, long way
            A            B7               Em7              A7
In time The Rockies may crumble and that Gibraltar it may tumble
D             B7      Em7     Fdim
They're only made of clay
     F#m7  B7    Em7  A7  D
But, our love is here to stay`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-our-love-is-here-to-stay-frank-sinatra'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

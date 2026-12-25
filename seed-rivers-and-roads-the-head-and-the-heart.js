window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-rivers-and-roads-the-head-and-the-heart",
  "title": "Rivers and Roads",
  "artist": "The Head and the Heart",
  "video": "jwC06Izp1a8",
  "text": `Rivers and Roads - The Head and the Heart

[Intro]

C      Am   C
Am   F   C      x2


[Verse 1]

  C                   Am     C
a year from now we'll all be gone
        Am           F    C
all our friends will move away
            Am       F      C
and they're going to better places
        Am           F       C
but our friends will be gone away

C             Am     C
nothing is as it has been
      Am        F         C
and I miss your face like hell
      Am         F       C
and I guess it's just as well
      Am        F         C
but I miss your face like hell


[Chorus]

C        Am     C
ohhhhh   ohhhh  oh
Am    F     C
ohhhhhhhhh  ohhhhh

C        Am     C
ohhhhh   ohhhh  oh
Am    F     C
ohhhhhhhhh  ohhhhh


[Verse 2]

     C                Am         C      C
been talking bout the way things change
       Am      F         C        C     C
and my family lives in a different state
           Am         F       C
and if you don't know what to make of this
     Am      F   C
then we will not relate
          Am         F       C
so if you don't know what to make of this
     Am      F   C
then we will not relate


[Chorus]

C        Am     C
ohhhhh   ohhhh  oh
Am    F     C
ohhhhhhhhh  ohhhhh

C        Am     C
ohhhhh   ohhhh  oh
Am    F     C
ohhhhhhhhh  ohhhhh

C        Am     C
ohhhhh   ohhhh  oh
Am    F     C
ohhhhhhhhh  ohhhhh

C        Am     C
ohhhhh   ohhhh  oh
Am    F     C
ohhhhhhhhh  ohhhhh


[Outro]

C
rivers and roads
Am         C
rivers and roads
Am          F       C
rivers 'til I reach you

C
rivers and roads
Am         C
rivers and roads
Am          F       C
rivers 'til I reach you

(add in the ohhhhhhhh's)

C
rivers and roads
Am         C
rivers and roads
Am          F       C
rivers 'til I reach you

C
rivers and roads
Am         C
rivers and roads
Am          F       C
rivers 'til I reach you

C
rivers and roads
Am         C
rivers and roads
Am          F       C
rivers 'til I reach you

C
rivers and roads
Am         C
rivers and roads
Am          F       C
rivers 'til I reach you`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-rivers-and-roads-the-head-and-the-heart'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

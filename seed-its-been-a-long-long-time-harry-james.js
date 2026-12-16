window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-its-been-a-long-long-time-harry-james",
  "title": "It's Been A Long, Long Time",
  "artist": "Harry James and His Orchestra",
  "video": "Chs2bmqzyUs",
  "text": `It's Been A Long, Long Time - Harry James and His Orchestra

[Verse]
C        Em7   F
Never thought that you would be
G7       C
Standing here so close to me
C7       F
There's so much I want to say
G7       C
But the words just slip away

[Verse]
C        Em7   F
Never thought that you would be
G7       C
Standing here so close to me
C7       F
There's so much I want to say
G7       C
But the words just slip away

[Chorus]
C                   F
It's been a long, long time
G7                  C
It's been a long, long time
C7                  F
It's been a long, long time
G7                  C
It's been a long, long time

[Verse]
C        Em7   F
Never thought that you would be
G7       C
Standing here so close to me
C7       F
There's so much I want to say
G7       C
But the words just slip away

[Outro]
C                   F
It's been a long, long time
G7                  C
It's been a long, long time
C                   F
It's been a long, long time
G7                  C
It's been a long, long time`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-its-been-a-long-long-time-harry-james'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-winter-song-the-head-and-the-heart",
  "title": "Winter Song",
  "artist": "The Head and the Heart",
  "video": "2rGrR6T72Ic",
  "text": `Winter Song - The Head and the Heart

[Verse 1]

D         D/C#               D/B          D/A
  Tell me something, give me hope for the night,
G          G/F#         Em       A
  We don’t know how we feel
D             D/C#              D/B        D/A
  We’re just praying that we’re doing this right
G               G/F#            Em        A
  Though that’s not the way it seems

[Verse 2]

D         D/C#               D/B          D/A
  Summer’s gone, now winter’s on its way
G          G/F#         Em       A
  I will miss the days we had
D         D/C#               D/B          D/A
  The days we had
G          G/F#         Em       A
  I will miss the days we had
D         D/C#               D/B          D/A
  The days we had
G          G/F#         Em       A
  Oh I’ll miss the days we had

[Verse 3]

D         D/C#               D/B          D/A
  Loving, leaving, it’s too late for this now
G          G/F#         Em       A
  Such esteem for each has gone
D         D/C#               D/B          D/A
  Has time driven our season away?
G          G/F#         Em       A
  Cause that’s the way it seems

[Verse 4]

D         D/C#               D/B          D/A
  In the world of the speech that is new
G          G/F#         Em       A
  I’ll be back again to stay
D         D/C#               D/B          D/A
  Again to stay
G          G/F#         Em       A
  I’ll be back again to stay
D         D/C#               D/B          D/A
  Again to stay
G          G/F#         Em       A
  I’ll be back again to stay`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-winter-song-the-head-and-the-heart'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

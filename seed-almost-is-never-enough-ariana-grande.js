window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-almost-is-never-enough-ariana-grande",
  "title": "Almost Is Never Enough",
  "artist": "Ariana Grande",
  "video": "b87dBaL4qI0",
  "text": `Almost Is Never Enough - Ariana Grande

Capo 3

[Verse]
              G
We had everything
      Em
And we knew it was real
         C
We had everything
      D
But we let it slip away
              G
We had everything
      Em
And we knew it was real
         C
We had everything
      D
But we let it slip away

[Chorus]
          G
Almost, almost is never enough
          Em
So close to being in love
          C
If I would have known that you wanted me the way I wanted you
       D
Then maybe we wouldn't be two worlds apart
          G
But right now I'm grieving 'cause I'm leaving
          Em
And I know that you're in need
          C
And I know that you're in need
          D
But I can't be the one to make you see

[Verse]
          G
Almost, almost is never enough
          Em
So close to being in love
          C
If I would have known that you wanted me the way I wanted you
       D
Then maybe we wouldn't be two worlds apart
          G
But right now I'm grieving 'cause I'm leaving
          Em
And I know that you're in need
          C
And I know that you're in need
          D
But I can't be the one to make you see

[Outro]
          G
Almost is never enough
          Em
So close to being in love
          C
If I would have known that you wanted me the way I wanted you
       D
Then maybe we wouldn't be two worlds apart
          G
Almost is never enough
          Em
So close to being in love
          C
If I would have known that you wanted me the way I wanted you
       D
Then maybe we wouldn't be two worlds apart`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-almost-is-never-enough-ariana-grande'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

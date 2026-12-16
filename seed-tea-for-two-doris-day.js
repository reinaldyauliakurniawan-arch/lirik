window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-tea-for-two-doris-day",
  "title": "Tea For Two",
  "artist": "Doris Day",
  "video": "a-wM9-Xp4xw",
  "text": `Tea For Two - Doris Day

[Verse]
C                      G7
Picture you upon my knee
                   C
Just tea for two and two for tea
               C7          F
Just me for you and you for me
              C
Alone

[Verse]
C                      G7
Nobody near us to see us or hear us
                   C
No friends or relations on weekend vacations
               C7          F
We won't have it known that we own a telephone
              C
Dear

[Chorus]
C                      G7
Picture you upon my knee
                   C
Just tea for two and two for tea
               C7          F
Just me for you and you for me
              C
Alone

[Verse]
C                      G7
Days will be sunny, we'll have a lot of fun
                   C
We'll make life a holiday every day
               C7          F
Just you and I, sharing our sorrows and joys
              C
Dear

[Outro]
C                      G7
Picture you upon my knee
                   C
Just tea for two and two for tea
               C7          F
Just me for you and you for me
              C
Alone`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-tea-for-two-doris-day'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

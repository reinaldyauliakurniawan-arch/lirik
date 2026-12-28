window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-my-favorite-things-julie-andrews",
  "title": "My Favorite Things",
  "artist": "Julie Andrews",
  "video": "0IagRZBvLtw",
  "text": `My Favorite Things - Julie Andrews

Tuning: E A D G B E
Capo: No capo

[Verse 1]
Em
Raindrops on roses and whiskers on kittens
Cmaj7
Bright copper kettles and warm woolen mittens
Am          D7       G            C
Brown paper packages tied up with strings
G           C         F#m7b5   B7
These are a few of my favorite things

[Verse 2]
Em
Cream colored ponies and crisp apple streudels
Cmaj7
Doorbells and sleigh bells and schnitzel with noodles
Am          D7       G            C
Wild geese that fly with the moon on their wings
G           C         F#m7b5   B7
These are a few of my favorite things

[Verse 3]
E
Girls in white dresses with blue satin sashes
A
Snowflakes that stay on my nose and eyelashes
Am          D7       G            C
Silver white winters that melt into springs
G           C         F#m7b5   B7
These are a few of my favorite things

[Refrain]
Em
When the dog bites
Am       B/D#
When the bee stings
Em               C
When I'm feeling sad
  C/G                Am7
I simply remember my favorite things
    G                  D7   G
And then I don't feel so bad`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-my-favorite-things-julie-andrews'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-now-i-know-sarah-kang",
  "title": "Now I Know",
  "artist": "Sarah Kang",
  "video": "KzI0tb4bZyY",
  "text": `Now I Know - Sarah Kang

Tuning: E A D G B E
Capo: No capo

[Intro]
C#M7

[Verse 1]
   C#M7
I thought it would be like poetry
      F#M7      G#7       C#M7
That feeling of when eyes meet
      C#M7
They said it would feel so easy
     F#M7       G#7          C#M7
Like how a bird takes to the trees


[Verse 2]
         C#M7
They've written the songs and films and books
   F#M7          G#7           Fm7    Bbm7
Of how it would take just one timely look
    F#M7     G#7       Fm7       Bbm7
To dance and fall your way into love
           F#M7       G#7           C#M7    C#M7 D#m7 Fm7
And that’s how you'll know she's the one


[Chorus 1]
   F#M7       G#7 Fm7  Bbm7
It feels like way back when
  F#M7       G#7      D#M7
I wish I had known it then
        F#M7    G#7        Fm7 Bbm7
There’s no such thing as a soulmate
       F#M7    G#7      Fm7     Bbm7
'Cause love is what you make of it
  F#M7       G#7    Fm7     Bbm7
I think I've got a taste of it

[Refrain]
  F#M7       G#7          Fm7  Bbm7
I wish I had known all of this before
  F#M7       F#mM7         G#7
I wish I had known, but at least
      C#M7
Now I know

[Intro]
C#M7

[Verse 3]
   C#M7
I thought summer vacation would never end (never end)
     F#M7       G#7     Fm7         Bbm7
That feeling of sinking toes in the sand
     F#M7      G#7       Fm7    Bbm7
They said to enjoy it while you can
    F#M7          G#7           C#M7    C#M7 D#m7 Fm7
But those words never seemed to land


[Chorus 2]
   F#M7       G#7 Fm7  Bbm7
It feels like way back when
  F#M7       G#7      D#M7
I wish I had known it then
     F#M7        G#7         Fm7 Bbm7
That time is the quickest of thieves
    F#M7          G#7       Fm7 Bbm7
She won't ever be caught by nobody
       F#M7        G#7    Fm7 Bbm7
She'll run all the way to eternity

[Refrain]
  F#M7       G#7          Fm7  Bbm7
I wish I had known all of this before
  F#M7       F#mM7         G#7
I wish I had known, but at least
      C#M7
Now I know


[Interlude]
| F#M7 • G#7 • | Fm7 • Bbm7 • | (8 bars)


[Chorus 3]
   F#M7       G#7 Fm7  Bbm7
It feels like way back when
  F#M7       G#7      D#M7
I wish I had known it then
     F#M7          G#7         Fm7   Bbm7
That soon we'll be gone with a final breath
    F#M7           G#7          Fm7     Bbm7
And there won't be time to hold onto regrets
    F#M7           G#7              Fm7   Bbm7
But I know there's something on the other end

[Refrain]
  F#M7       G#7          Fm7  Bbm7
I wish I had known all of this before
  F#M7       F#mM7         G#7
I wish I had known, but at least
      C#M7
Now I know
  F#M7       F#mM7         G#7
I wish I had known, but at least
      C#M7
Now I know

[Outro]
C#M7`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-now-i-know-sarah-kang'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

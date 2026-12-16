window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-all-of-me-frank-sinatra",
  "title": "All Of Me",
  "artist": "Frank Sinatra",
  "video": "JMPs6K0x564",
  "text": `All Of Me - Frank Sinatra

[Verse]
C        Em7         F           Fm
All of me, why not take all of me?
C        A7        Dm        G7
Can't you see, I'm no good without you
C          Em7           F          Fm
Take my lips, I want to lose them
C        A7        Dm       G7
Take my arms, I'll never use them

[Chorus]
C        Em7         F           Fm
Your goodbye left me with eyes that cry
C        A7        Dm        G7
How can I go on dear without you?
C        Em7         F           Fm
You took the part that once was my heart
C        A7        Dm        G7
So why not take all of me?

[Verse]
C        Em7         F           Fm
All of me, why not take all of me?
C        A7        Dm        G7
Can't you see, I'm no good without you
C          Em7           F          Fm
Take my lips, I want to lose them
C        A7        Dm       G7
Take my arms, I'll never use them

[Chorus]
C        Em7         F           Fm
Your goodbye left me with eyes that cry
C        A7        Dm        G7
How can I go on dear without you?
C        Em7         F           Fm
You took the part that once was my heart
C        A7        Dm        G7
So why not take all of me?

[Outro]
C        Em7         F           Fm
All of me, why not take all of me?
C        A7        Dm        G7
Can't you see, I'm no good without you
C        Em7         F           Fm
Take my lips, I want to lose them
C        A7        Dm       G7
Take my arms, I'll never use them
C        Em7         F           Fm
Your goodbye left me with eyes that cry
C        A7        Dm        G7
How can I go on dear without you?
C        Em7         F           Fm
You took the part that once was my heart
C        A7        Dm        G7
So why not take all of me?`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-all-of-me-frank-sinatra'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

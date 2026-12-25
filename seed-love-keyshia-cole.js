window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-love-keyshia-cole",
  "title": "Love",
  "artist": "Keyshia Cole",
  "video": "9PBZy9j3H3I",
  "text": `Love - Keyshia Cole

[Verse 1]
  Amaj7
I used to think that I wasn't fine enough
      A7
And I used to think that I wasn't wild enough
    Bm
But I won't waste my time tryin' to figure out
D
Why you playing games, what's this all about
       Amaj7
And I can't believe you're hurting me
  A7
I met your girl, what a difference
         Bm
What you see in her you ain't seen in me
      D
But I guess it was all just make-believe

[Chorus]
    Amaj7
Oh, love
      A7
Never knew what I was missing
      Bm
But I knew once we start kissin'
   D
I found...
Amaj7
Love
      A7
Never knew what I was missin'
      Bm
But I knew once we start kissin'
   D             Amaj7
I found..... found you.....

[Verse 2]
                 A7
Now you're gone, what am I gonna do
   Bm                               D
So empty my heart, my soul can't go on
              Amaj7
Go on without you...
                    A7
My rainy days fade away when you
                             Bm
Come around, please tell me, baby
                   D
Why you go so far away

Why you go...

[Chorus]
Amaj7
Love
      A7
Never knew what I was missing
      Bm
But I knew once we start kissin'
   D
I found...
Amaj7
Love
      A7
Never knew what I was missin'
      Bm
But I knew once we start kissin'
   D               Amaj7
I found..... I found you.....`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-love-keyshia-cole'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

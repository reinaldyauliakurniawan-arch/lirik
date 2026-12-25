window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-four-strong-winds-neil-young",
  "title": "Four Strong Winds",
  "artist": "Neil Young",
  "video": "85haYlPbPmA",
  "text": `Four Strong Winds - Neil Young

Tuning: E A D G B E
Key: C
Capo: No capo

[Intro]

| C   | Dm  | G   | C   |
| C   | Dm  | G   | G


[Verse 1]

              C        Dm
Think I'll go out to Alberta
          G                  C
Weather's good there in the fall
           C                     Dm            G
I got some friends that I could go to working for
         C                      Dm
Still I wish you'd change your mind
     G                 C
If I ask you one more time
          Dm                   F                G
But we've been through this a hundred times or more


[Chorus 1]

         C                  Dm
Four strong winds that blow lonely
      G             C
Seven seas that run high
          C                 Dm
All those things that don't change,
          G
come what may
       C                  Dm
If the good times are all gone
         G                C
Then I'm bound for moving on
          Dm              F             G
I'll look for you if I'm ever back this way


[Verse 2]

     C                    Dm
If I get there before the snow flies
       G                   C
And if things are looking good
          C             Dm                G
You could meet me if I send you down the fare
       C                 Dm
But by then it would be winter
     G                   C
Not too much for you to do
          Dm               F                 G
And those winds sure can blow cold way out there


[Chorus 2]

         C                  Dm
Four strong winds that blow lonely
      G              C
Seven seas that run high
          C                 Dm
All those things that don't change,
          G
come what may
    C                  Dm
The good times are all gone
       G                C
So I'm bound for moving on
          Dm              F             G
I'll look for you if I'm ever back this way


[Instrumental]

| C   | Dm  | G   | C   |
| C   | Dm  | G   | G


[Verse 3]

        C                       Dm
Still I wish you'd change your mind
     G                 C
If I ask you one more time
          Dm                   F                G
But we've been through that a hundred times or more


[Chorus 3]

         C                  Dm
Four strong winds that blow lonely
      G              C
Seven seas that run high
          C                 Dm
All those things that don't change,
          G
come what may
       C                  Dm
If the good times are all gone
         G                C
Then I'm bound for moving on
          Dm              F             G
I'll look for you if I'm ever back this way

          Dm              F             G
I'll look for you if I'm ever back this way`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-four-strong-winds-neil-young'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-risk-it-all-bruno-mars",
  "title": "Risk It All",
  "artist": "Bruno Mars",
  "video": "lY5V4hSLWY8",
  "text": `Risk It All - Bruno Mars

[Intro]
Dm7 G7 Cmaj7 A7
Dm7 G7

[Verse 1]
             Dm7                G7
For just the chance to win your heart
                  Cmaj7          A     A7
You could set the bar beyond the stars
        Dm7       G7                     Em7 Gm A7
I'll do anything, anything you ask me to

[Pre-Chorus]
                 Dm7
Say you want the Moon
                  Fm7
Watch me learn to fly
                            Em7
Ain't no mountain you could point to
           A7
I wouldn't climb

[Chorus]
                     Dm7
It's crazy, but it's true
                        G
There's nothing I won't do
            Cmaj7
I'd risk it all for you

[Verse 2]
             Dm7               G
To hold your hand and call you mine
                  C                   A    A7
I'm tryna be your man 'til the end of time
            Dm7       G                   Em7 Gm A7
Oh, I'll do anything, anything you ask me to
                      Dm7
I would run through a fire
                    Fm6
Just to be by your side
                      Em7
If your hearts on the line
               A7
You could take mine

[Chorus]
                     Dm7
It's crazy, but it's true
                        G
There's nothing I won't do
            Cmaj7
I'd risk it all for you

[Bridge]
        Fm                          Bb7
I would swim across the sea just to show you
     Gm7                   Abmaj7
Sacrifice my life just to hold you
           Dbmaj7
I could go on and on
                  G7                Cmaj7
To prove that you belong here in my arms

[Instrumental]
Dm7 G C Am7 A7
Dm7 G Em7 Gm A7

[Pre-Chorus]
                 Dm7
Say you want the Moon
                  Fm7
Watch me learn to fly
                            Em7
Ain't no mountain you could point to
           A7
I wouldn't climb

[Chorus]
                     Dm7
It's crazy, but it's true
                        G
There's nothing I won't do
            Em7 Gm  A7
I'd risk it all for you
                     Dm7
It's crazy, but it's true
                        G
There's nothing I won't do
            Cmaj7
I'd risk it all for you`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-risk-it-all-bruno-mars'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

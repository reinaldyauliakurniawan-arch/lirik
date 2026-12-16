window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-save-the-last-dance-for-me-michael-buble",
  "title": "Save The Last Dance For Me",
  "artist": "Michael Bublé",
  "video": "LAjfB0XfjkA",
  "text": `Save The Last Dance For Me - Michael Bublé

Artist: Michael Buble
Song: Save The Last Dance For Me

Capo 1st fret


[Intro]

D  G  A  D  G  A  D  G  A  D  G  A


[Verse 1]

         D                                                             A
You can dance, every dance with the guy who gives you the eye, let him hold you tight.
       A                                                             D
You can smile, every smile for the man who held your hand 'neath the pale moonlight.


[Chorus]

D            G                                                  D
But don't forget who's takin' you home and in whose arms you're gonna be.
   A                               D
So darlin' save the last dance for me.


[Verse 2]

 D                                                          A
Oh I know, that the music's fine like sparklin' wine go and have your fun.
 A                                                             D
Laugh and sing, but while we're apart don't give your heart to anyone.


[Chorus]

D            G                                                  D
But don't forget who's takin' you home and in whose arms you're gonna be.
   A                               D
So darlin' save the last dance for me.


[Bridge]

                      A
Baby don't you know I love you so,
                          D
Can't you feel it when we touch.
                  A
I will never ever let you go,
                       D
'Cause I love you oh so much


[Verse 3]

        Eb                                                     Bb
You can dance, go and carry on 'til the night is gone and it's time to go.
Bb                                                             Eb
If he asks if you're all alone, can he walk you home, you must tell him no


[Chorus]

Eb              Ab                                                 Eb
'Cause don't forget who's taking you home and in whose arms you're gonna be
Bb                      Eb
Save the last dance for me.


[Interlude]

Bb   Eb  Bb  Eb


[Verse 4]

      Eb                                                    Bb
Oh I know, that the music's fine like sparklin' wine go and have your fun.
Bb                                                             Eb
Laugh and sing, but while we're apart don't give your heart to anyone.


[Chorus]

Eb           Ab                                                Eb
So don't forget who's takin' you home and in whose arms you're gonna be.
     Bb                              Eb
sooo darlin' save the last dance for me.


[Outro]

Eb           Ab                                                          Eb
So don't forget who's takin' you home.......... and in whose arms you're gonna be.
     Bb                              Eb
sooo darlin' save the last dance for me.
   Bb                                      Eb
Oh baby, won't you save the last dance for me
Bb                                                           Eb
Ooh, you make a promise, that you'll save the last dance for me
Bb
Save the last dance, the very last dance.....
    Eb  Eb  Eb  Eb
For me`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-save-the-last-dance-for-me-michael-buble'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

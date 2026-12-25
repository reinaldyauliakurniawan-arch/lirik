window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-emotion-destiny-s-child",
  "title": "Emotion",
  "artist": "Destiny's Child",
  "video": "fNG0mmplBdc",
  "text": `Emotion - Destiny's Child

[Intro]
C
Hey, yeah, yeah
Hey, yeah, yeah, yeah, yeah
G9sus
Ooh yeah

[Verse 1]
C
It's over and done
                             Em   A7
But the heartache lives on inside
    Dm7
And who is the one you're clinging to
G9sus      G    C
Instead of me tonight?

[Pre-chorus]
                  Dm7
And where are you now
           Cmaj7
Now that I need you?
            Dm7
Tears on my pillow
             Cmaj7
Wherever you go, go
              Dm7
I'll cry me a river
                   Cmaj7
That leads to your ocean
                    G7
You'll never see me fall apart

[Chorus]
       G9sus
In the words of a broken heart
             Am              Em
It's just emotions taking me over
             Am                  Em
Caught up in sorrow, lost in the song
                 F
But if you don't come back
     Em          Am7
Come home to me, darling
                       C/G                          G7
Don't you know there's nobody left in this world to hold me tight
                           G9sus                     G7
And don't you know there's nobody left in this world kiss goodnight
C
Goodnight
G9sus
Goodnight

[Verse 2]
C
I'm there at your side
                             Em   A7
A part of all the things you are
    Dm7
But you got a part of someone else
G9sus      G    C
You gotta go find your shining star

[Pre-chorus]
                  Dm7
And where are you now
           Cmaj7
Now that I need you?
            Dm7
Tears on my pillow
             Cmaj7
Wherever you go, go
              Dm7
I'll cry me a river
                   Cmaj7
That leads to your ocean
                    G7
You'll never see me fall apart

[Chorus]
       G9sus
In the words of a broken heart
             Am              Em
It's just emotions taking me over (taking me over)
             Am                  Em
Caught up in sorrow, lost in the song (yeah, yeah, yeah, yeah, yeah)
                 F
But if you don't come back
     Em          Am7
Come home to me, darling
                       C/G                          G7
Don't you know there's nobody left in this world to hold me tight
                           G9sus                     G7        C
Don't you know there's nobody left in this world kiss goodnight

[Pre-chorus]
                  Dm7
And where are you now
           Cmaj7
Now that I need you?
            Dm7
Tears on my pillow
             Cmaj7
Wherever you go, go
              Dm7
I'll cry me a river
                   Cmaj7
That leads to your ocean
                    G7
You'll never see me fall apart

[Chorus]
       G9sus
In the words of a broken heart
             Am              Em
It's just emotions taking me over
             Am                  Em
Caught up in sorrow, lost in the song
                 F
But if you don't come back
     Em          Am7
Come home to me, darling
                       C/G                          G7
Don't you know there's nobody left in this world to hold me tight
                           G9sus                     G7
And don't you know there's nobody left in this world kiss goodnight
C
Goodnight
G9sus
Goodnight`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-emotion-destiny-s-child'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

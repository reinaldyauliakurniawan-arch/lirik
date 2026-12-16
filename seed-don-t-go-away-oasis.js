window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-don-t-go-away-oasis",
  "title": "Don't Go Away",
  "artist": "Oasis",
  "video": "Ab1nJg4RKw0",
  "text": `Don't Go Away - Oasis

[Intro]
Am   G   Fadd9   Dm Fadd9
Am   G   Fadd9   Dm Fadd9


[Verse 1]
  Am                               G
A cold and frosty morning, there's not a lot to say
           Fadd9               Dm  Fadd9
About the things caught in my mind
    Am                         G
And as the day was dawning my plane flew away
              Fadd9               Dm  Fadd9
With all the things caught in my mind


[Pre-Chorus]
D7sus4                               Fadd9
   I don't wanna be there when you're coming down
D7sus4                              Fadd9
    I don't wanna be there when you hit the ground


[Chorus]
   G          C                 G
So don't go away, say what you say
                     Am                  G
But say that you'll stay, forever and a day
                   F                        G
In the time of my life, 'cause I need more time
                  Am           G          F
Yes, I need more time just to make things right


[Verse 2]
Am                        G
Damn my situation and the games I have to play
             Fadd9                Dm  Fadd9
With all the things caught in my mind
Am                         G
Damn my education, I can't find the words to say
             Fadd9                Dm  Fadd9
With all the things caught in my mind


[Pre-Chorus]
D7sus4                               Fadd9
   I don't wanna be there when you're coming down
D7sus4                             Fadd9
   I don't wanna be there when you hit the ground


[Chorus]
   G          C                 G
So don't go away, say what you say
                     Am                  G
But say that you'll stay, forever and a day
                   F                        G
In the time of my life, 'cause I need more time
                  Am           G          F
Yes, I need more time just to make things right


[Bridge/Instrumental]
Fm
   Me and you, what's going on

C G Am

F                               Fm
All we seem to know is how to show the feelings that are wrong

C G Am G F   G


[Chorus]
              C                 G
So don't go away, say what you say
                     Am                  G
But say that you'll stay, forever and a day
                   F                        G
In the time of my life, 'cause I need more time
                  Am           G          F
Yes, I need more time just to make things right

              C                G
So don't go away, say what you say
                     Am                  G
But say that you'll stay, forever and a day
                   F                        G
In the time of my life, 'cause I need more time
                  Am           G          F
Yes, I need more time just to make things right


[Outro]
                  Am           G          F
Yes, I need more time just to make things right
                  Am           G          F
Yes, I need more time just to make things right
G               C
  So don't go away`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-don-t-go-away-oasis'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

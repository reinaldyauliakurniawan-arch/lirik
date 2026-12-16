window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-treasure-bruno-mars",
  "title": "Treasure",
  "artist": "Bruno Mars",
  "video": "nPvuNsRccVw",
  "text": `Treasure - Bruno Mars

Standard Tuning
CAPO: 1st Fret

[Verse 1]
G                                                    Em
Give me all, give me all, give me all your attention baby
A                                           D
I got to tell you a little something about yourself
G                                              Em
You're wonderful, flawless, ooh you're a sexy lady
 A                                                 D
But you walk around here like you wanna be someone else

[Bridge]
   G       Em                                        A   (or A* D* A* )
Oh whoa, I know that you don't know it, but you're fine, so fine
  A   ( D*  A* )
(fine, so fine) 
   G         Em                                  A   (or  A*   D*   A* )
Oh whoa, Oh girl I'm gonna show you when you're mine, oh mine
  A  ( D*  A* )
(mine, oh mine)

[Chorus]
G          Em               A
Treasure, that is what you are
         Em      A     G
Honey you're my golden star
                 Em                 A
You know you can make my wish come true
       Em       A       G
If you let me treasure you
               Em       A*  D*  G*
If you let me treasure you-ou-ou

[Verse 2]
                                                      Em
Pretty girl, pretty girl, pretty girl you should be smiling
   A                                  D
A girl like you should never live so blue
           G        Em
You're everything I see in my dreams
     A                                  D
I wouldn't say that to you if it wasn't true

[Bridge]
   G       Em                                        A   (or A* D* A* )
Oh whoa, I know that you don't know it, but you're fine, so fine
  A   ( D*  A* )
(fine, so fine) 
   G         Em                                  A   (or  A*   D*   A* )
Oh whoa, Oh girl I'm gonna show you when you're mine, oh mine
  A  ( D*  A* )
(mine, oh mine)

[Chorus]
G          Em               A
Treasure, that is what you are
         Em      A     G
Honey you're my golden star
                 Em                 A
You know you can make my wish come true
       Em       A       G
If you let me treasure you
               Em       A*  D*  G*
If you let me treasure you-ou-ou

[Middle 8]
G                    Em
You are my treasure, you are my treasure
A                           A*  Em*  G*  D*  D*
You are my treasure, yeah, you you you, you are
G                     Em
You are my treasure, you are my treasure
A                           A*  Em*  G*  D*  D*
You are my treasure, yeah, you you you, you are

[Chorus]
G          Em               A
Treasure, that is what you are
         Em      A     G
Honey you're my golden star
                 Em                 A
You know you can make my wish come true
       Em       A       G
If you let me treasure you
               Em       A*  D*  G*
If you let me treasure you-ou-ou

(You can either end at the chorus or do this outro:)

[Outro]
G  Em  A  D  A
G  Em  A*  D*  G*`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-treasure-bruno-mars'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

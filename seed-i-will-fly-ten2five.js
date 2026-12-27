window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-i-will-fly-ten2five",
  "title": "I Will Fly",
  "artist": "Ten2Five",
  "video": "8g_ERvGhyw8",
  "text": `I Will Fly - Ten2Five

Tuning: E A D G B E
Capo: No capo

[Intro]
C Em Dm G
C Em Dm G

[Verse I]
C                            Em
You know all the things I've said
                             Dm
You know all the things that we have done
    G
The things I gave to you
 C                           Em
Is there a chance for me to say
                     Dm
How precious you are in my life
    G                Em
And you know that is true

*
    Am               Dm        G       Em
To be with you is all that I need, coz with you
    Am
my life seems brighter
    Dm                       G
and these are all the things I wanna say

[Chorus]
 C            Em              Dm                   G
I will fly into you arms and be with you till the end of time
 C              Em                      Dm                      G
Why are you so far away, you know it's very hard for me to get myself close
   C
to you

[Intro]
 C Em Dm G

[Verse II]
 C                       Em
You're the reason why I stay
                          Dm
You're the one who cannot believe
    G
Our love will never end
 C                Em
Is it only in my dream
                          Dm
You're the one who cannot see this
    G                Em
How could you be so blind

*
    Am               Dm        G       Em
To be with you is all that I need, coz with you
    Am
my life seems brighter
    Dm                       G
and these are all the things I wanna say

[Chorus]
 C            Em              Dm                   G
I will fly into you arms and be with you till the end of time
 C              Em                      Dm                      G
Why are you so far away, you know it's very hard for me to get myself close
   D
to you

key change to D
 D F#m Em A

[Bridge]
 D                        F#m                          Em    A
I wanna get, I wanna get, I wanna get myself close to you
 D                        F#m                          Em    A
I wanna get, I wanna get, I wanna get myself close to you

[Chorus x2]
D            F#m              Em                   A
I will fly into you arms and be with you till the end of time
D              F#m                      Em                      A
Why are you so far away, you know it's very hard for me to get myself close
   D
to you
D            F#m             Em                   A
I will fly into you arms and be with you till the end of time
D              F#m                      Em                      A
Why are you so far away, you know it's very hard for me to get myself close
   D
to you

   F#m       Em      A
oh oh oh oh ooo.......

D                        F#m                          Em    A
I wanna get, I wanna get, I wanna get myself close to you
                             D
I wanna get myself close to you`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-i-will-fly-ten2five'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

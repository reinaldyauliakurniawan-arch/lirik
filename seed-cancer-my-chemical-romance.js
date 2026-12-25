window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-cancer-my-chemical-romance",
  "title": "Cancer",
  "artist": "My Chemical Romance",
  "video": "wc2s9skF_58",
  "text": `Cancer - My Chemical Romance

Tuning: E A D G B E
Key: E
Capo: No capo

E         B
Turn away
                      C#m
If you could get me a drink
                   Am                   
Of water 'cause my lips are chapped and faded
        E          B
Call my Aunt Marie
                       C#m
Help her gather all my things
               Am
And bury me in all my favorite colors
    A           A#dim         B
My sisters and my brothers still,
    Cdim       C#m     Am
I will not kiss you
           F#m              B               E
'Cause the hardest part of this is leavin' you

    E         B
Now turn away
                         C#m
'Cause I'm awful just to see
                      Am
'Cause all my hair's abandoned all my body
      E      B
Oh my agony
                       C#m
Know that I will never marry
               Am
Baby, I'm just soggy from the chemo
    A                  A#dim   B
But countin' down the days to go
     Cdim        C#m
It just ain't livin'
          Am
And I just hope you know

     E
That if you say
    Eaug
Goodbye today
    C#m           C#
I'd ask you to be true
           F#m               B              C#m  C   B  F#
'Cause the hardest part of this is leavin' you
           F#m               B              E
'Cause the hardest part of this is leavin' you`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-cancer-my-chemical-romance'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-first-love-nikka-costa",
  "title": "First Love",
  "artist": "Nikka Costa",
  "video": "BGpwMimsqco",
  "text": `First Love - Nikka Costa

[Intro] 

G Cm 


[Verse]

G              Am
Every one can see
D                    G
There's a change in me 
 Em                      Am
They all say I'm not the same
 A             D
Kid I used to be
 G                 Am
Don't go out and play
 D                G
I just dream all day
 Em                              Am
They don't know what's wrong with me
 A                  D
And I'm too shy to say


[Refrain]

           G
It's my first love
B
What I'm dreamin' of
Em
When I go to bed
Dm                    G         C
When I lay my head upon my pillow
Am                  D
Don't know what to do
       G
My first love
B
Thinks that I'm too young
 Em
She doesn't even know
 Dm                     G     
Wish that I could show her
         C         
What I'm feelin'
Am         D             G
'cause I'm feelin' my first love
 

[Instrumental]

G Cm


[Verse]

 G            Am
Mirror on the wall
D                G
Does she care at all
Em             Am
Will she ever notice me
A                D
Could she ever fall
G              Am
Tell me teddy bear
D               G
Why love is so unfair
Em                 Am
Will I ever find a way
A                    D
An answer to my prayer
 

[Refrain]

            G
For my first love
B
What I'm dreamin' of
Em
When I go to bed
Dm                  G          C
When I lay my head upon my pillow
Am                 D
Don't know what to do
       G
My first love
B
Thinks that I'm to young
Em
She doesn't even know
Dm                           G           C
Wish that I could show her what I'm feelin'
Am                 D          G
'cause I'm feelin' my first love
Cm          G
My first love`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-first-love-nikka-costa'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

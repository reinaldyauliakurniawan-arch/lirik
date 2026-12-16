window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-fireflies-david-choi",
  "title": "Fireflies",
  "artist": "David Choi",
  "video": "psuRGfAaju4",
  "text": `Fireflies - David Choi

[Verse]
F            C
You would not believe your eyes
G              Am
If ten million fireflies lit up the world as i fell asleep
       F               C
'Cause they'd fill the open air
    G                    Am
And leave teardrops everywhere
               F                 C
You'd think me rude but I'd just stand and stare

Repeat through every verse

[Chorus]
F            C             G
 I'd like to make myself believe
            F     C     G    Am
That planet Earth turns slowly
     F                    C            G               Am
It's hard to say that I'd rather stay awake when I'm asleep
        F            C           D
'Cause everything is never as it seems

[Verse]
F                 C            G                  Am
 'Cause I'd get a thousand hugs from ten thousand lightning bugs
F                 C               G    Am
 As they tried to teach me how to dance
F           C
 A foxtrot above my head
G            Am
 A sockhop beneath my bed
  F             C                 G     Am
A disco ball is just hanging by a thread

[Chorus]
F            C             G
 I'd like to make myself believe
            F     C     G    Am
That planet Earth turns slowly
     F                    C            G               Am
It's hard to say that I'd rather stay awake when I'm asleep
        F            C           D
'Cause everything is never as it seems`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-fireflies-david-choi'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

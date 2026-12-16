window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-sh-boom-the-chords",
  "title": "Sh-Boom",
  "artist": "The Chords",
  "video": "pGfYwI6omHk",
  "text": `Sh-Boom - The Chords

    F             Dm        Gm
Oh, life could be dream (sh-boom)
           C7              F           Dm        Gm
If I could take you up in paradise up above (sh-boom)
             C7               F                 Dm
If you would tell me I'm the only one that you love
Gm              C7         F
Life could be a dream sweetheart
          Dm           Gm             C7       F
Hello hello 'gain, sh-boom and hopin' meet a-boo-ba
F            Dm         Gm         C7         F
Hey nonny ding dong, alang alang alang (ah-'oom)
    Dm     Gm             C7
Ba-bib, ba-boo ba-doe-ba-dib

    F             Dm        Gm
Oh, life could be dream (sh-boom)
Gm        C7              F                  Dm
If only all my precious plans would come true (sh-boom)
Gm             C7               F               Dm
If you would let me spend my whole life lovin' you
Gm            C7       F             Bb    C7 Am F
Life could be dream sweetheart(do-da-do-do-do-sh-boom)

A
Now every time I look at you
D7
Something is on my mind (dat-dat-dat-dat-dat-duh)
G
If you do what I want you to
Gm               C7
Baby, we'd be so fine

    F               Dm        Gm
Oh, life could be dream (sh-boom)
           C7              F           Dm        Gm
If I could take you up in paradise up above (ah-boom)
             C7              F                 Dm
If you would tell me I'm the only one that you love
Gm              C7         F
Life could be a dream sweetheart
          Dm           Gm             C7        F
Hello hello 'gain, sh-boom and hopin' meet a-boo-ba
F            Dm         Gm         C7         F
Hey nonny ding dong, alang alang alang (ah-'oom)
    Dm     Gm             C7
Ba-bib, ba-boo ba-doe-ba-dim
   F              Dm     Gm            C7        F
Oh life could be dream, life could be dream sweetheart

F Dm Gm C7
(Sax Solo)

    F               Dm        Gm
Oh, life could be dream (sh-boom)
           C7              F           Dm        Gm
If I could take you up in paradise up above (ah-boom)
             C7              F                 Dm
If you would tell me I'm the only one that you love
Gm              C7         F
Life could be a dream sweetheart
          Dm           Gm             C7        F
Hello hello 'gain, sh-boom and hopin' meet a-boo-ba
F            Dm         Gm         C7         F
Hey nonny ding dong, alang ala 'lang ala 'lang ala (ah-o)
    Dm     Gm             C7
Bo-bib, a-bib-a-bo-a-dim
   F              Dm     Gm            C7       F      
Oh life could be dream, life could be dream sweetheart 
      Bb    C7  Am F
do-do-do-do-bim-sh-boom`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-sh-boom-the-chords'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

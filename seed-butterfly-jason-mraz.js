window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-butterfly-jason-mraz",
  "title": "Butterfly",
  "artist": "Jason Mraz",
  "video": "_4-0dnvknOY",
  "text": `Butterfly - Jason Mraz

Capo 1st fret

Intro
Am7 Bm7 Em7

Em7                                                 Am7
    Taking a moment just imagining I'm dancing with you
                                          Bm7
I'm your pole and all your wearing is you shoes
                                    Cmaj7
you got soul, you know what to do to turn me on
                  B7II          Em7
until I write a song about you
                                 Am7
and you have your own engaging style
                         Bm7
and you have a nac to vivify

and you make my slacks a little tight
        Cmaj7
you may unfacing them if you like
             B7II
thats if you crash and spend the night

              Am7            Bm7
but you don't fold you don't fade
        Em7                             Am7
you got everything you need ecspecially me
Bm7                  Em7
sister you've got it all
             Am7             Bm7
you make the call to make my day
        Em7
in your message say me name
            Am7
you talk is all the talk
Bm7                  Em7
sister you've got it all

Breakdown
Am7 Bm7 Em7

                Am7                           Bm7
curl your upper lip up and let me look around
                             Em7                      Cmaj7
ride your toungue along your bottom lip and bite down
                                B7I
and bend you back and ask those hips if I can touch
     B7II
cuz there a perfect jump at our point

getting closer to your

      Em7
Butterfly
               Am7
we'll float on by
   Bm7                    Em7
oh kiss me with you eyelashes tonight
   Cmaj7                 B7I
or eskimo your nose real close to mine
         B7II
and lets remove the lights and finally make it right

              Am7            Bm7
but you don't fold you don't fade
        Em7                             Am7
you got everything you need ecspeically me
Bm7                  Em7
sister you've got it all
             Am7             Bm7
you make the call to make my day
        Em7
in your message say me name
            Am7
you talk is all the talk
Bm7                  Em7
sister you've got it all

Repeat with Am7 Bm7 Em7
you've got it all, you've got it all, you've got it all
you've got it all, you've got it all, you've got it all
you've got it all, you've got it all, you've got it all
yeah you've got it all

Am7                             Cmaj7
all I need to see you pull your knee sockes up
               Gmaj7
let me feel you up-side down, slide in, slide out
   B7II
slide over here, climb into my mouth now

scat with the chords Am7 Bm7 Em7

the rest is basically the same`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-butterfly-jason-mraz'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-to-the-sky-owl-city",
  "title": "To The Sky",
  "artist": "Owl City",
  "video": "ukgvTE3A0Ic",
  "text": `To The Sky - Owl City

Capo 4

[Intro]
e|---------------------------------|
B|-----3-----3---3-----3-----3---3-|
G|---0-----0---------0-----0-------|
D|-5-----5-----5---5-----5-----5---|
A|---------------------------------|
E|---------------------------------|

G  D  C  D
"Da Da Da..."

G                     D
Shipwreck in a sea of faces
Em                    D
There's a dreamy world up there
G                     D
Dear friends in higher places
C
Carry me away from here
G                                D
Travel light, let the sun eclipse you
C
'Cause your flight is about to leave
D                        G
And there's more to this brave adventure
C                 D
Than you'd ever believe

G         D       Em                   C
Birds-eye view, awake the stars 'cause they're all around you
G    D                Em           C
Wide eyes will always brighten the blue
G          D             Em               C
Chase your dreams, and remember me, sweet bravery
       D               G                    C
'Cause after all those wings will take you, up so high
   D              G                    C
So bid the forest floor goodbye as you race the wind
   D
And take to the sky (you take to the sky)

G  D  C  D
"Da Da Da..."

G                       D
On the heels of war and wonder
Em                     D
There's a stormy world up there
G                       D
You can't whisper above the thunder
C
But you can fly anywhere
G                     D
Purple burst of paper birds
C
This picture paints a thousand words
D                        G
So take a breath of myth and mystery
C           D
And don't look back

G         D       Em                   C
Birds-eye view, awake the stars 'cause they're all around you
G    D                Em           C
Wide eyes will always brighten the blue
G          D             Em               C
Chase your dreams, and remember me, sweet bravery
       D               G                    C
'Cause after all those wings will take you, up so high
   D              G                    C
So bid the forest floor goodbye as you race the wind
   D
And take to the sky (you take to the sky)

C               G
There's a realm above the trees
D
Where the lost are finally found
C                   G
Touch your feathers to the breeze
D
And leave the ground

G         D       Em                   C
Birds-eye view, awake the stars 'cause they're all around you
G    D                Em           C
Wide eyes will always brighten the blue
G          D             Em               C
Chase your dreams, and remember me, sweet bravery
       D               G                    C
'Cause after all those wings will take you, up so high
   D              G                    C
So bid the forest floor goodbye as you race the wind
   D
And take to the sky (you take to the sky) x2`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-to-the-sky-owl-city'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

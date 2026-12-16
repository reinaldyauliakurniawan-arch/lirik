window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-when-i-see-you-smile-bad-english",
  "title": "When I See You Smile",
  "artist": "Bad English",
  "video": "cu6pclWsxzs",
  "text": "When I See You Smile - Bad English\n\n[Intro]\nGsus2\n\n[Verse 1]\nG                                 C\nSometimes I wonder how I'd ever make it through,\n                           Am                          D\nThrough this world without having you, I just wouldn't have a clue\nG                                             C\n'Cause sometimes it seems like this world's closing in on me,\n                      Am                                D\nAnd there's no way of breaking free, and then I see you reach for me\n\n[Pre-chorus]\nC                   G/B              Am                         G/B\nSometimes I wanna give up, I wanna give in, I wanna quit the fight\nC                     G/B       D                     D\nAnd then I see you, baby, and everything's alright, everything's alright\n\n[Chorus]\nG        D       C                     G         D            C\nWhen I see you smile, I can face the world, oh oh, you know I can do\n         D\nanything\nG        D       C                         G     D            C\nWhen I see you smile, I see a ray of light, oh oh, I see it shining right\n       D\nthrough the rain\n       Am             D                          G       Cadd9\nWhen I see you smile, baby when I see you smile at me\n\n[Verse 2]\nG                                     C\nBaby, there's nothing in this world that could ever do\n                     Am                             D\nWhat a touch of your hand can do, it's like nothing that I ever knew\n\n[Pre-chorus]\nC                      G/B              Am                               G/B\nAnd when the rain is falling, I don't feel it, 'cause you're here with me now\nC                     G/B      D                      D\nAnd one look at you baby, is all I'll ever need, is all I'll ever need\n\n[Chorus]\nG        D       C                     G         D            C\nWhen I see you smile, I can face the world, oh oh, you know I can do\n         D\nanything\nG        D       C                         G     D            C\nWhen I see you smile, I see a ray of light, oh oh, I see it shining right\n       D\nthrough the rain\n       Am                      D\nWhen I see you smile, baby ... Baby when I see you smile at me\n\n[Bridge]\nC                   G/B              Am                              G/B\nSometimes I wanna give up, I wanna give in, I wanna quit the fight\nC                  G/B           D                     D\nThen one look at you baby, and everything's alright, everything's alright\nEm\nSo right...\n\n[Solo]\n| Em | D/F# | Bm | E |\n\n[Chorus]\nA        E       D                     A         E            D\nWhen I see you smile, I can face the world, oh oh, you know I can do\n         E\nanything\nA        E       D                         A     E            D\nWhen I see you smile, I see a ray of light, oh oh, I see it shining right\n                    E\nthrough the rain, yeah\nA        E       D                          A         E            D\nWhen I see you smile, yeah I can face the world, oh oh, you know I can do\nanything now\n       Bm                E                         Asus2    D6sus2      A\nWhen I see you smile, oh yeah, baby when I see you   smile,    smile at me"
});

// Force a one-time re-merge for existing users so the new bundled song is picked up.
try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-when-i-see-you-smile-bad-english'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-look-what-you-ve-done-jet",
  "title": "Look What You've Done",
  "artist": "Jet",
  "video": "i77QVCt0D4U",
  "text": `Look What You've Done - Jet

[Verse 1]

C                     G
Take my photo off the wall
                 Am      Am/G     F
If it just won't sing for you
C                               G
'Cause all that's left has gone away
                    Am        Am/G           D
And there's nothing there for you to prove


[Chorus]

F                    G
Oh, look what you've done
              C    C/B    Am    Am/G
You've made a fool of everyone
F                            G
Oh well, it seems likes such fun
          C         C/B      Am   Am/G   D
Until you lose what you had won         hoo~


[Verse 2]

C                        G
Give me back my point of view
                    Am        Am/G     F
'Cause I just can't think for you
C                      G
I can hardly hear you say
                  Am   Am/G   D
What should I do, well you choose


[Chorus]

F                    G
Oh, look what you've done
              C    C/B    Am    Am/G
You've made a fool of everyone
F                            G
Oh well, it seems likes such fun
          C         C/B      Am   Am/G
Until you lose what you had won


[Bridge]

F                    G
Oh, look what you've done you've made a
   Ab  Bb      F
  fool of everyone
   Ab  Bb      F
A fool of everyone
   Ab  Bb      C
A fool of everyone


[Verse 3]

C                     G
Take my photo off the wall
                 Am      Am/G     F
If it just won't sing for you
C                               G
'Cause all that's left has gone away
                    Am        Am/G         D
And there's nothing there for you to do


[Chorus]

F                    G
Oh, look what you've done
              C    C/B    Am    Am/G
You've made a fool of everyone
F                            G
Oh well, it seems likes such fun
          C         C/B      Am   Am/G
Until you lose what you had won


[Outro]

F                    G
Oh, look what you've done you've made a
   Ab  Bb      F
  fool of everyone
   Ab  Bb      F
A fool of everyone
   Ab  Bb      C
A fool of everyone`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-look-what-you-ve-done-jet'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

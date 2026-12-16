window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-see-you-again-wiz-khalifa",
  "title": "See You Again",
  "artist": "Wiz Khalifa feat. Charlie Puth",
  "video": "RgKAFK5djSk",
  "text": `See You Again - Wiz Khalifa feat. Charlie Puth

Capo 3

[Intro]
Em    G    C    G (D)
Em    G    C    G

[Chorus]
            Em   G       C          G
It's been a long day without you my friend
         Em           G               C        G
And I'll tell you all about it when I see you again
             Em   G        C          G
We've come a long way from where we began
        Em           G               C        G
Oh I'll tell you all about it when I see you again
       C        G
When I see you again

[Verse]
Em    G                     C               G
      Damn who knew all the planes we flew, good things we've been through
Em                         G
That I'd be standing right here talking to you
       C              G
'Bout another path, I know we loved to hit the road and laugh
Em                      G
  But something told me that it wouldn't last
       C                 G
Had to switch up look at things different see the bigger picture
Em               G                          C              G
  Those were the days hard work forever pays now I see you in a better place
Em    G                C                     G
      Uh, How could we not talk about family when family's all that we got?
Em                        G
Everything I went through you were standing there by my side
    C                        G
And now you gonna be with me for the last ride

[Chorus]
            Em   G       C          G
It's been a long day without you my friend
         Em           G               C        G
And I'll tell you all about it when I see you again
             Em   G        C          G
We've come a long way from where we began
        Em           G               C        G
Oh I'll tell you all about it when I see you again
       C        G
When I see you again

[Interlude]
    Em    G       C        G
Aah oh... oh, aah oh-oh-oh-oh-oh
       Em       G
Wooooh-ooh-oh-oh-oh-oh
      C           G
oh-oh-oh-oh-oh-oh-oh-oh

[Verse 2]
Em    G            C                            G
        First, you both go out your way and the vibe is feeling strong
           Em                              G
And what's small turned to a friendship, a friendship turned to a bond
         C                              G
And that bond will never be broken, the love will never get lost
Em    G             C                         G
        And when brotherhood come first, then the line will never be crossed 
    Em                              G
Established it on our own when that line had to be drawn
         C                             G
And that line is what we reached, so remember me when I'm gone
Em    G              C                     G
        How could we not talk about family when family's all that we got?
Em                        G
Everything I went through you were standing there by my side
    C                        G
And now you gonna be with me for the last ride

[Bridge]
           Am    G          D
So let the light guide your way
Am           G             D
  Hold every memory as you go
          Am           G
And every road you take
G    Em C   G     D  C    D G
Will always lead you home uhhhhioooo

[Chorus]
            Em   G       C          G
It's been a long day without you my friend
         Em          G                C        G
And I'll tell you all about it when I see you again
             Em   G        C          G
We've come a long way from where we began
        Em           G               C        G
Oh I'll tell you all about it when I see you again
        C       G
When I see you again

[Outro]
    Em    G       C        G
Aah oh... oh, aah oh-oh-oh-oh-oh
       Em       G
Wooooh-ooh-oh-oh-oh-oh
      C           G
oh-oh-oh-oh-oh-oh-oh-oh

    Em    G       C        G
Aah oh... oh, aah oh-oh-oh-oh-oh
       Em       G
Wooooh-ooh-oh-oh-oh-oh
      C           G
oh-oh-oh-oh-oh-oh-oh-oh`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-see-you-again-wiz-khalifa'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

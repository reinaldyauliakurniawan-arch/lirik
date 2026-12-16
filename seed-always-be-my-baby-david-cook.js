window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-always-be-my-baby-david-cook",
  "title": "Always Be My Baby",
  "artist": "David Cook",
  "video": "roTsk2fP0kU",
  "text": `Always Be My Baby - David Cook

(Eb tuning)


[Verse 1]

G
We were as one babe
Em
For a moment in time
C9
And it seemed everlasting
Am                    D
That you would always be mine
G
Now you want to be free
Em
So I’ll letting you fly
C9
‘Cause I know in my heart
Am                  D
Our love will never die, no..


[Chorus]

G
You’ll always be a part of me
C9
I’m part of you indefinitely
Em
Girl don’t you know you can’t escape me
C9                        D            G
Ooh darling ‘cause you’ll always be my baby
G
And we’ll linger on
C9
Time can’t erase a feeling this strong
Em
No way you’re ever gonna shake me
C9                        D            Em
Oh darling, ‘cause you’ll always be my baby 


[Verse 2]

G
I ain't gonna cry now
Em
And I won't beg you to stay
C9
If you're determined to leave girl
Am                        D
I will not stand in your way
G                Em
But inevitably, you'll be back again
C
'Cause you know in your heart babe
Am             D
Our love will never end


[Chorus]

G
You’ll always be a part of me
C9
I’m part of you indefinitely
Em
Girl don’t you know you can’t escape me
C9                        D            G
Ooh darling ‘cause you’ll always be my baby
G
And we’ll linger on
C9
Time can’t erase a feeling this strong
Em
No way you’re ever gonna shake me
C9                        D            Em
Oh darling, ‘cause you’ll always be my baby


[Bridge]

Em           A     
I know that you'll be back girl
C                                                B
When your days and your nights get a little bit colder
Em           A
I know that you'll be right back baby
C                                         D
Oh baby believe me it's only a matter of time


[Chorus]

G
You’ll always be a part of me
C9
I’m part of you indefinitely
Em
Girl don’t you know you can’t escape me
C9                        D            G
Ooh darling ‘cause you’ll always be my baby
G
And we’ll linger on
C9
Time can’t erase a feeling this strong
Em
No way you’re ever gonna shake me
C9                        D           Em
Oh darling, ‘cause you’ll always be my - my baby

G
You’ll always be a part of me
C9
I’m part of you indefinitely
Em
Girl don’t you know you can’t escape me
C9                        D            G
Ooh darling ‘cause you’ll always be my baby
G
And we’ll linger on
C9
Time can’t erase a feeling this strong
Em
No way you’re ever gonna shake me
C9                        D            Em
Oh darling, ‘cause you’ll always be my baby
G             Em
'always be my baby`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-always-be-my-baby-david-cook'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

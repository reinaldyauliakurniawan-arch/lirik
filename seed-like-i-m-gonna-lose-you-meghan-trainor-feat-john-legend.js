window.LirikSeed = window.LirikSeed || [];
window.LirikSeed.push({
  "id": "seed-like-i-m-gonna-lose-you-meghan-trainor-feat-john-legend",
  "title": "Like I'm Gonna Lose You",
  "artist": "Meghan Trainor feat. John Legend",
  "video": "CoHMMQl9VkI",
  "text": `Like I'm Gonna Lose You - Meghan Trainor feat. John Legend

F    C/E    Dm7    F/G
-1-----0------1------1-
-1-----1------1------1-
-2-----0------2------2-
-3-----2------0--------
-----------------------
---------------------3-


[Verse]
C
I found myself dreaming
Em
In silver and gold
Am
Like a scene from a movie
      F     C/E     Dm7  F/G
That every broken heart knows

C
We were walking on moonlight
Em
And you pulled me close
Am
Split second and you disappeared
         F  C/E  Dm7 F/G
And then I was all alone

C
I woke up in tears 
With you by my side
Em
Breath of relief
            Am
And I realized
               F        G
No, we're not promised tomorrow


[Chorus]
     C                                                    Em
So I'm gonna love you like I'm gonna lose you

 Am                                
I'm gonna hold you 

 F             G
like I'm saying goodbye
                C
Wherever we're standing
                    Em
I won't take you for granted
                  Am                              
'Cause we'll never know when, 

       F             G
when we'll run out of time

             C                     
So I'm gonna love you like 
       
              Em
I'm gonna lose you
             Am                    
So I'm gonna love you 
              F    G
like I'm gonna lo-se you


[Verse]
C
In the blink of an eye
Em
Just a whisper of smoke
Am
You could lose everything
      F   C/E  Dm7    F/G
The truth is you never know

C
So I'll kiss you longer baby
Em
Any chance that I get
Am
And I'll make the most of the minutes
     F     C/E Dm7 F/G     
And love with no regrets

C
Let's take our time to say what we want
Em                                  Am
Use what we got before it's all gone
                    F         G
'Cause no, we're not promised tomorrow


[Chorus]
[Both]
            C                      
So I'm gonna love you 
            Em
like I'm gonna lose you
          Am                       
I'm gonna hold you 
                F  G
like I'm saying goodbye


                C
Wherever we're standing
                    Em
I won't take you for granted
                   Am              
'Cause we'll never know when, 
                     F  G
when we'll run out of time

             C                     
So I'm gonna love you 
              Em
like I'm gonna lose you
             Am                    
So I'm gonna love you like     
          F   G
I'm gonna lo-se you

[instrumental]
C Em Am F G

      C                        Em
So I'm gonna love you like I'm gonna lose you
          Am                       
I'm gonna hold you 
               F C/E Dm7 F/G
like I'm saying goodbye
                C
Wherever we're standing
                    Em
I won't take you for granted
                   Am           
'Cause we'll never know when, 
                     F   G
when we'll run out of time

             C                     
So I'm gonna love you 
              Em
like I'm gonna lose you
             Am                   
So I'm gonna love you 
               F  G          C
like I'm gonna lo-se you`
});

try {
  var raw = localStorage.getItem('lirik:v2');
  if (raw) {
    var saved = JSON.parse(raw);
    if (saved && Array.isArray(saved.songs) && !saved.songs.some(function (s) { return s && s.id === 'seed-like-i-m-gonna-lose-you-meghan-trainor-feat-john-legend'; })) {
      saved.seedVersion = 0;
      localStorage.setItem('lirik:v2', JSON.stringify(saved));
    }
  }
} catch (e) {}

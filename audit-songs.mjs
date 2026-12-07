import fs from "fs";
const src = fs.readFileSync("seed.js","utf8");
const arr = eval(src.replace("window.LirikSeed","globalThis.LirikSeed"));
globalThis.LirikSeed = arr;

function isChordToken(t){
  // reuse chords.js? simple: letters with optional #/b and suffix
  return /^[A-G][#b]?(m|maj|min|dim|aug|sus|add|[0-9]|\/[A-G][#b]?)*$/i.test(t.replace(/[\[\]]/g,""));
}
function isChordLine(line){
  const toks=line.trim().split(/\s+/);
  let chords=0;
  for(const t of toks){
    if(!t) continue;
    if(/^[|:xX]+$/.test(t)) continue;
    if(isChordToken(t)){chords++;continue;}
    return false;
  }
  return chords>0;
}

const rows=[];
for(const s of globalThis.LirikSeed){
  const lines=s.text.split("\n");
  const chordLines=lines.filter(isChordLine).length;
  const inlineChords=(s.text.match(/\[[A-G][^\]]*\]/g)||[]).length;
  const hasChords = chordLines>0 || inlineChords>0;
  const lyricLines=lines.filter(l=>l.trim()&&!isChordLine(l)).length;
  const words=s.text.split(/\s+/).filter(Boolean).length;
  const flags=[];
  if(!hasChords) flags.push("no-chords");
  if(lyricLines<3) flags.push("few-lyrics");
  if(words<20) flags.push("very-short");
  if(s.text.length<80) flags.push("tiny");
  rows.push({title:s.title,artist:s.artist,chordLines,inlineChords,lyricLines,words,flags});
}
const suspicious=rows.filter(r=>r.flags.length);
console.log("total",rows.length,"suspicious",suspicious.length);
for(const r of suspicious) console.log(r.title,"|",r.artist,"|",r.flags.join(","),"| chordLines",r.chordLines,"inline",r.inlineChords,"lyrics",r.lyricLines,"words",r.words);

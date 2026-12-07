/* Lirik — saran reharmonisasi (level 4). Skrip klasik (window.LirikReharm) dan CommonJS untuk tes. */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LirikReharm = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  var FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  var LETTER = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  var FLAT_KEYS = { 1: 1, 3: 1, 5: 1, 6: 1, 8: 1, 10: 1 };
  var DIATONIC = { 0: 'maj', 2: 'min', 4: 'min', 5: 'maj', 7: 'dom', 9: 'min', 11: 'dim' };

  function mod(n) { return ((n % 12) + 12) % 12; }
  function pc(letter, acc) { return mod(LETTER[letter] + (acc === '#' ? 1 : acc === 'b' ? -1 : 0)); }

  function parse(token) {
    var m = /^([A-G])([#b]?)([^/]*)(?:\/([A-G])([#b]?))?$/.exec(String(token).trim());
    if (!m) return null;
    var c = { root: pc(m[1], m[2]), suffix: m[3], bass: m[4] ? pc(m[4], m[5]) : null, flat: m[2] === 'b' || m[5] === 'b' };
    c.kind = kindOf(c.suffix);
    return c;
  }

  function kindOf(s) {
    if (/^(maj|M|Δ)/.test(s)) return 'maj';
    if (/^(m7b5|m7\(b5\)|ø)/.test(s)) return 'hdim';
    if (/^(dim|°)/.test(s)) return 'dim';
    if (/^(m|min|-)/.test(s)) return 'min';
    if (/^sus/.test(s)) return 'sus';
    if (/^(aug|\+)/.test(s)) return 'aug';
    if (/^(7|9|11|13)/.test(s)) return 'dom';
    return 'triad';
  }

  function fits(rel, kind) {
    var d = DIATONIC[rel];
    if (d === 'maj') return kind === 'maj' || kind === 'triad';
    if (d === 'dom') return kind === 'dom' || kind === 'triad';
    if (d === 'min') return kind === 'min';
    if (d === 'dim') return kind === 'dim' || kind === 'hdim';
    return false;
  }

  /* Nada dasar mayor yang paling cocok dengan akor-akornya; lagu minor jatuh ke mayor relatifnya. */
  function detectKey(chords) {
    var first = chords[0], last = chords[chords.length - 1], best = 0, top = -1;
    for (var key = 0; key < 12; key++) {
      var score = 0;
      for (var i = 0; i < chords.length; i++) if (fits(mod(chords[i].root - key), chords[i].kind)) score++;
      if (last.root === key) score += 1.5;
      if (last.root === mod(key + 9)) score += 1;
      if (first.root === key) score += 0.75;
      if (first.root === mod(key + 9)) score += 0.5;
      if (score > top) { top = score; best = key; }
    }
    return best;
  }

  /* Level 1: triad polos jadi akor seventh. Selain itu dibiarkan. */
  function sevenSuffix(c, rel) {
    var s = c.suffix;
    if (s === '') return (rel === 0 || rel === 5 || !DIATONIC[rel]) ? 'maj7' : '7';
    if (s === 'm' || s === 'min') return 'm7';
    if (s === 'dim' || s === '°') return 'dim7';
    return s;
  }

  function reharmonize(tokens, options) {
    var opts = options || {};
    var seq = tokens.map(parse);
    var ok = seq.filter(Boolean);
    var key = typeof opts.key === 'number' ? mod(opts.key) : (ok.length ? detectKey(ok) : 0);
    var flats = !!FLAT_KEYS[key] || ok.some(function (c) { return c.flat; });
    var nm = function (n) { return (flats ? FLAT : SHARP)[mod(n)]; };
    var rel = function (c) { return mod(c.root - key); };
    var isMajor = function (c) { return c.kind === 'triad' || c.kind === 'maj'; };
    var n = seq.length;

    /* Level 2–4: di mana ii–V disisipkan sebelum akor tujuan (I, IV, vi). */
    var lead = [], chain = [], dimIV = [], slash = [], lastLead = -9, ivCount = 0;
    for (var i = 1; i < n; i++) {
      var t = seq[i], p = seq[i - 1];
      if (!t || !p || i === n - 1 && rel(t) === 0) continue;
      var r = rel(t);
      /* IV → I: bergantian rantai Eb7#11 - Dm7 - Db7#11, lalu F#dim7 + I/5. */
      if (r === 0 && isMajor(t) && rel(p) === 5 && isMajor(p)) {
        if (i - lastLead >= 2 && ivCount++ % 2 === 0) { lead[i] = chain[i] = true; lastLead = i; }
        else { dimIV[i - 1] = true; slash[i] = true; }
        continue;
      }
      var target = (r === 9 && t.kind === 'min') || ((r === 0 || r === 5) && isMajor(t));
      if (!target || t.root === p.root || i - lastLead < 2 || slash[i - 1]) continue;
      if (p.root === mod(t.root + 2) || p.root === mod(t.root + 7)) continue;
      lead[i] = true;
      lastLead = i;
    }

    var groups = [], leadCount = 0, tritoneCount = 0, lastPass = -9;

    for (i = 0; i < n; i++) {
      var c = seq[i];
      if (!c) { groups.push([{ chord: tokens[i], tag: null }]); continue; }
      var nx = seq[i + 1], items = [], r2 = rel(c);
      var add = function (root, suffix) { items.push({ chord: nm(root) + suffix, tag: 'add' }); };
      var addSub = function (root, suffix) { items.push({ chord: FLAT[mod(root)] + suffix, tag: 'add' }); };

      var suffix = sevenSuffix(c, r2);
      var main = { chord: null, tag: null };
      var changed = suffix !== c.suffix || slash[i];

      /* Sebelum akor: turnaround 3–6–2–5–1 di akhir, atau ii–V sebelum akor tujuan. */
      if (i === n - 1 && i > 0 && r2 === 0 && isMajor(c)) {
        if (!(seq[i - 1] && rel(seq[i - 1]) === 7)) {
          add(key + 4, 'm7'); add(key + 9, '7'); add(key + 2, 'm7'); add(key + 7, '7');
        }
      } else if (lead[i]) {
        if (r2 === 9) { add(c.root + 2, 'm7b5'); add(c.root + 7, '7'); }
        else if (chain[i]) { addSub(c.root + 3, '7#11'); add(c.root + 2, 'm7'); addSub(c.root + 1, '7#11'); }
        else {
          add(c.root + 2, 'm7');
          if (leadCount++ % 2 === 1) addSub(c.root + 1, '7#11'); else add(c.root + 7, '7');
        }
      }

      /* Substitusi tritone untuk dominan yang turun kuint (V7 → tujuan). */
      var dominant = c.kind === 'dom' || (c.kind === 'triad' && r2 === 7);
      if (dominant && nx && nx.root === mod(c.root + 5) && !lead[i + 1] && tritoneCount++ % 2 === 0) {
        main.chord = FLAT[mod(nx.root + 1)] + '7#11';
        main.tag = 'sub';
      } else if (slash[i]) {
        main.chord = nm(c.root) + suffix + '/' + nm(key + 7);
        main.tag = 'sub';
      } else {
        main.chord = changed ? nm(c.root) + suffix + (c.bass !== null ? '/' + nm(c.bass) : '') : tokens[i];
      }
      items.push(main);

      /* Sesudah akor: passing chord. */
      if (nx && !lead[i + 1] && !(i + 1 === n - 1 && rel(nx) === 0)) {
        if (c.kind === 'min' && nx.kind === 'min' && nx.root === mod(c.root - 2) && i - lastPass >= 2) {
          add(c.root - 1, 'm7'); lastPass = i;
        } else if (dimIV[i]) {
          add(c.root + 1, 'dim7'); lastPass = i;
        } else if (slash[i] && nx.root === mod(key + 9)) {
          add(key + 8, 'dim7'); lastPass = i;
        } else if ((r2 === 0 || r2 === 5 || r2 === 7) && nx.root === mod(c.root + 2) && !slash[i] && i - lastPass >= 2 && main.tag !== 'sub' && !(nx.kind === 'dom' || (nx.kind === 'triad' && rel(nx) === 7))) {
          add(c.root + 1, 'dim7'); lastPass = i;
        }
      }

      groups.push(items);
    }

    return { key: key, keyName: nm(key), groups: groups };
  }

  /* Urutan akor yang sama persis dengan urutan render di mode baca. */
  function collect(text, CH) {
    var out = [];
    String(text).split('\n').forEach(function (raw) {
      var line = raw.replace(/\r$/, '');
      if (!line.trim()) return;
      var sec = /^\s*\[([^\[\]]+)\]\s*$/.exec(line);
      if (sec && !CH.isChordToken(sec[1])) return;
      if (CH.isChordLine(line)) {
        line.replace(/\[([^\[\]]*)\]/g, '$1').split(/\s+/).forEach(function (t) {
          if (t && CH.isChordToken(t)) out.push(t);
        });
        return;
      }
      line.split(/(\[[^\[\]]*\])/g).forEach(function (part) {
        if (!/^\[[^\[\]]*\]$/.test(part)) return;
        var inner = part.slice(1, -1).trim();
        if (CH.isChordToken(inner)) out.push(inner);
      });
    });
    return out;
  }

  return { reharmonize: reharmonize, collect: collect, detectKey: detectKey, keyNames: SHARP };
});

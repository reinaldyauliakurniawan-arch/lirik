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

  /* Level 1: triad polos jadi akor seventh. Triad di luar kunci yang turun
     setengah nada atau turun kuint ke akor berikutnya berfungsi dominan → 7. */
  function sevenSuffix(c, rel, nx) {
    var s = c.suffix;
    if (s === '') {
      if (!DIATONIC[rel] && nx && (nx.root === mod(c.root - 1) || nx.root === mod(c.root + 5))) return '7';
      return (rel === 0 || rel === 5 || !DIATONIC[rel]) ? 'maj7' : '7';
    }
    if (s === 'm' || s === 'min') return 'm7';
    if (s === 'dim' || s === '°') return 'dim7';
    return s;
  }

  function fitRatio(chords, key) {
    var hit = 0;
    for (var i = 0; i < chords.length; i++) if (fits(mod(chords[i].root - key), chords[i].kind)) hit++;
    return chords.length ? hit / chords.length : 0;
  }

  /* Kunci per bagian ([Verse], [Chorus], ...): bagian ikut kunci bagian sebelumnya,
     kecuali akor-akornya jelas pindah kunci (modulasi, mis. chorus terakhir naik). */
  function sectionKeys(seq, sections, mainKey) {
    var keys = seq.map(function () { return mainKey; });
    if (!sections) return keys;
    var order = [], members = {};
    seq.forEach(function (c, i) {
      var s = sections[i];
      if (!members[s]) { members[s] = []; order.push(s); }
      members[s].push(i);
    });
    var prev = mainKey;
    order.forEach(function (s) {
      var idx = members[s];
      var chords = idx.map(function (i) { return seq[i]; }).filter(Boolean);
      var pick = prev;
      if (chords.length) {
        var fp = fitRatio(chords, prev), fm = fitRatio(chords, mainKey);
        if (fm > fp) { pick = mainKey; fp = fm; }
        if (chords.length >= 4 && fp < 0.8) {
          var cand = detectKey(chords), fc = fitRatio(chords, cand);
          if (fc - fp >= 0.25) pick = cand;
        }
      }
      idx.forEach(function (i) { keys[i] = pick; });
      prev = pick;
    });
    return keys;
  }

  /* Lagu minor: berakhir di vi, atau mulai di vi dan tidak berakhir di I. */
  function isMinorSong(chords, key) {
    var first = chords[0], last = chords[chords.length - 1];
    var onVi = function (c) { return c.kind === 'min' && c.root === mod(key + 9); };
    return onVi(last) || (onVi(first) && last.root !== key);
  }

  var LEVEL_NAMES = { 1: 'Warna', 2: 'Substitusi', 3: 'Substitusi + ii–V', 4: 'Jazz penuh' };

  /* Level 1: seventh. Level 2: substitusi di tempat (jumlah akor tetap): tritone/vii°7
     untuk V7, secondary dominant, iv minor dan #IVdim7 untuk IV. Level 3: + sisipan
     ii–V dan turnaround. Level 4: + rantai IV→I, passing chord. */
  function reharmonize(tokens, options) {
    var opts = options || {};
    var level = Math.min(4, Math.max(1, Math.round(Number(opts.level) || 4)));
    var seq = tokens.map(parse);
    var ok = seq.filter(Boolean);
    var auto = ok.length ? detectKey(ok) : 0;
    var home = typeof opts.key === 'number' ? mod(opts.key) : auto;
    var keys = sectionKeys(seq, opts.sections, auto).map(function (k) { return mod(k + home - auto); });
    var anyFlat = ok.some(function (c) { return c.flat; });
    var nm = function (i, n) { return ((FLAT_KEYS[keys[i]] || (keys[i] === home && anyFlat)) ? FLAT : SHARP)[mod(n)]; };
    var rel = function (i) { return seq[i] ? mod(seq[i].root - keys[i]) : -1; };
    var isMajor = function (c) { return c.kind === 'triad' || c.kind === 'maj'; };
    var isDom = function (i) { var c = seq[i]; return !!c && (c.kind === 'dom' || (c.kind === 'triad' && rel(i) === 7)); };
    var n = seq.length;

    /* Level 3–4: di mana ii–V disisipkan sebelum akor tujuan (I, IV, vi). */
    var lead = [], chain = [], dimIV = [], slash = [], lastLead = -9, ivCount = 0;
    for (var i = 1; level >= 3 && i < n; i++) {
      var t = seq[i], p = seq[i - 1];
      if (!t || !p || i === n - 1 && rel(i) === 0) continue;
      var r = rel(i);
      /* IV → I (level 4): bergantian rantai Eb7#11 - Dm7 - Db7#11, lalu F#dim7 + I/5. */
      if (level >= 4 && r === 0 && isMajor(t) && rel(i - 1) === 5 && isMajor(p)) {
        if (i - lastLead >= 2 && ivCount++ % 2 === 0) { lead[i] = chain[i] = true; lastLead = i; }
        else { dimIV[i - 1] = true; slash[i] = true; }
        continue;
      }
      var target = (r === 9 && t.kind === 'min') || ((r === 0 || r === 5) && isMajor(t));
      if (!target || t.root === p.root || i - lastLead < 2 || slash[i - 1]) continue;
      if (p.root === mod(t.root + 2) || p.root === mod(t.root + 7)) continue;
      if (p.root === mod(t.root + 1) && isDom(i - 1)) continue; /* sudah ada bII7 yang menuntun */
      lead[i] = true;
      lastLead = i;
    }

    var groups = [], leadCount = 0, domCount = 0, ivSubCount = 0, lastPass = -9;

    for (i = 0; i < n; i++) {
      var c = seq[i];
      if (!c) { groups.push([{ chord: tokens[i], tag: null }]); continue; }
      var nx = seq[i + 1], items = [], r2 = rel(i), k = keys[i], at = i;
      var add = function (root, suffix) { items.push({ chord: nm(at, root) + suffix, tag: 'add' }); };
      var addSub = function (root, suffix) { items.push({ chord: FLAT[mod(root)] + suffix, tag: 'add' }); };

      var suffix = sevenSuffix(c, r2, nx);
      var main = { chord: null, tag: null };
      var down5 = !!nx && nx.root === mod(c.root + 5) && !lead[i + 1];
      var dominant = isDom(i) || (suffix === '7' && c.kind === 'triad');
      var secondary = false;

      /* Level 2: secondary dominant — akor diatonik (bukan I) yang turun kuint ke ii, iii atau vi. */
      if (level >= 2 && down5 && !dominant && r2 !== 0 && DIATONIC[r2] && DIATONIC[r2] !== 'dim' &&
          /^(m|m7|min)?$/.test(c.suffix) && nx.kind === 'min' && [2, 4, 9].indexOf(rel(i + 1)) !== -1) {
        suffix = '7';
        secondary = true;
      }
      var changed = suffix !== c.suffix || slash[i];

      /* Sebelum akor: turnaround 3–6–2–5–1 di akhir, atau ii–V sebelum akor tujuan. */
      if (level >= 3 && i === n - 1 && i > 0 && r2 === 0 && isMajor(c)) {
        if (!(seq[i - 1] && rel(i - 1) === 7)) {
          add(k + 4, 'm7'); add(k + 9, '7'); add(k + 2, 'm7'); add(k + 7, '7');
        }
      } else if (lead[i]) {
        if (r2 === 9) { add(c.root + 2, 'm7b5'); add(c.root + 7, '7'); }
        else if (chain[i]) { addSub(c.root + 3, '7#11'); add(c.root + 2, 'm7'); addSub(c.root + 1, '7#11'); }
        else {
          add(c.root + 2, 'm7');
          if (level >= 4 && leadCount++ % 2 === 1) addSub(c.root + 1, '7#11'); else add(c.root + 7, '7');
        }
      }

      var ivTo = nx && r2 === 5 && isMajor(c) ? rel(i + 1) : -1;
      if (level >= 2 && dominant && !secondary && down5 && domCount++ % 3 !== 1) {
        /* Substitusi dominan yang turun kuint: bergantian tritone (bII7), V7 asli, vii°7. */
        main.chord = (domCount % 3 === 1) ? FLAT[mod(nx.root + 1)] + '7#11' : nm(i, nx.root - 1) + 'dim7';
        main.tag = 'sub';
      } else if (slash[i]) {
        main.chord = nm(i, c.root) + suffix + '/' + nm(i, k + 7);
        main.tag = 'sub';
      } else if (level >= 2 && (ivTo === 0 || ivTo === 7) && (isMajor(nx) || isDom(i + 1)) && ivSubCount++ % 2 === 0) {
        /* IV → I jadi iv (minor plagal); IV → V jadi #IVdim7 (vii°7 dari V). */
        main.chord = ivTo === 0 ? nm(i, c.root) + 'm6' : nm(i, c.root + 1) + 'dim7';
        main.tag = 'sub';
      } else {
        main.chord = changed ? nm(i, c.root) + suffix + (c.bass !== null ? '/' + nm(i, c.bass) : '') : tokens[i];
      }
      items.push(main);

      /* Sesudah akor (level 4): passing chord. */
      if (level >= 4 && nx && !lead[i + 1] && !(i + 1 === n - 1 && rel(i + 1) === 0)) {
        if (c.kind === 'min' && nx.kind === 'min' && nx.root === mod(c.root - 2) && i - lastPass >= 2) {
          add(c.root - 1, 'm7'); lastPass = i;
        } else if (dimIV[i]) {
          add(c.root + 1, 'dim7'); lastPass = i;
        } else if (slash[i] && nx.root === mod(k + 9)) {
          add(k + 8, 'dim7'); lastPass = i;
        } else if ((r2 === 0 || r2 === 5 || r2 === 7) && nx.root === mod(c.root + 2) && !slash[i] && i - lastPass >= 2 && main.tag !== 'sub' && !isDom(i + 1)) {
          add(c.root + 1, 'dim7'); lastPass = i;
        }
      }

      groups.push(items);
    }

    var minor = ok.length > 0 && isMinorSong(ok, auto);
    var label = function (key) { var names = (FLAT_KEYS[key] || anyFlat) ? FLAT : SHARP; return minor ? names[mod(key + 9)] + 'm' : names[key]; };
    var path = [];
    keys.forEach(function (key, j) { if (seq[j] && path[path.length - 1] !== key) path.push(key); });
    return {
      key: home,
      keyName: label(home),
      keyPath: path.map(label),
      minor: minor,
      level: level,
      levelName: LEVEL_NAMES[level],
      groups: groups
    };
  }

  /* Urutan akor yang sama persis dengan urutan render di mode baca, plus nomor
     bagian ([Verse], [Chorus], ...) tiap akor untuk deteksi kunci per bagian. */
  function collectSections(text, CH) {
    var tokens = [], sections = [], part = 0;
    var push = function (t) { tokens.push(t); sections.push(part); };
    String(text).split('\n').forEach(function (raw) {
      var line = raw.replace(/\r$/, '');
      if (!line.trim()) return;
      var sec = /^\s*\[([^\[\]]+)\]\s*$/.exec(line);
      if (sec && !CH.isChordToken(sec[1])) { part++; return; }
      if (CH.isChordLine(line)) {
        line.replace(/\[([^\[\]]*)\]/g, '$1').split(/\s+/).forEach(function (t) {
          if (t && CH.isChordToken(t)) push(t);
        });
        return;
      }
      line.split(/(\[[^\[\]]*\])/g).forEach(function (piece) {
        if (!/^\[[^\[\]]*\]$/.test(piece)) return;
        var inner = piece.slice(1, -1).trim();
        if (CH.isChordToken(inner)) push(inner);
      });
    });
    return { tokens: tokens, sections: sections };
  }

  function collect(text, CH) { return collectSections(text, CH).tokens; }

  return { reharmonize: reharmonize, collect: collect, collectSections: collectSections, detectKey: detectKey, keyNames: SHARP, levelNames: LEVEL_NAMES };
});

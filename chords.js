/* Lirik — chord parsing & transposition.
   Works as a classic script (window.LirikChords) and as CommonJS for tests. */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LirikChords = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  var FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  var SEMITONES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  var CHORD_RE = /^([A-G])([#b]?)([^/]*(?:\/\d+)?)(?:\/([A-G])([#b]?))?$/;
  var SUFFIX_RE = /^(?:maj|min|m|M|dim|aug|sus|add|no|°|ø|Δ|\+|-|\(|\)|\d|[#b]|\/)*$/;
  var SEPARATOR_RE = /^(?:[|:\-–—]+|\/|x\d+|\d+x|%|\.{2,}|\|*N\.?C\.?\|*|\/.*\/|\([^)]*\)|\[[^\]]*\]|\(|\)|[A-G][#b]?\.{2,}|\d+x\d+|\.{2,}\(?|\|+\(?[^)]*\)?\|*)$/i;

  function normalize(amount) {
    var n = Math.round(Number(amount) || 0) % 12;
    return n < 0 ? n + 12 : n;
  }

  function toIndex(letter, accidental) {
    var i = SEMITONES[letter];
    if (accidental === '#') i += 1;
    else if (accidental === 'b') i -= 1;
    return (i % 12 + 12) % 12;
  }

  function spell(index, useFlats) {
    return (useFlats ? FLAT : SHARP)[(index % 12 + 12) % 12];
  }

  function parse(token) {
    if (typeof token !== 'string') return null;
    var t = token.trim();
    if (!t) return null;
    var m = CHORD_RE.exec(t);
    if (!m || !SUFFIX_RE.test(m[3])) return null;
    return { root: m[1], rootAcc: m[2], suffix: m[3], bass: m[4] || '', bassAcc: m[5] || '' };
  }

  function isChordToken(token) {
    return parse(token) !== null;
  }

  function transposeToken(token, amount) {
    var chord = parse(token);
    if (!chord) return typeof token === 'string' ? token.trim() : token;
    var shift = normalize(amount);
    var useFlats = chord.rootAcc === 'b' || chord.bassAcc === 'b';
    var out = spell(toIndex(chord.root, chord.rootAcc) + shift, useFlats) + chord.suffix;
    if (chord.bass) out += '/' + spell(toIndex(chord.bass, chord.bassAcc) + shift, useFlats);
    return out;
  }

  function unwrap(token) {
    var m = /^[\[\(]([^\]\)]*)[\]\)]$/.exec(token.trim());
    return m ? m[1].trim() : token.trim();
  }

  // A chord line contains only chords (bare or bracketed), bar lines and repeat marks,
  // optionally led by a label ("Intro:") and carrying notes in parentheses ("(mini-solo 1)").
  function isChordLine(line) {
    if (typeof line !== 'string' || !line.trim()) return false;
    var tokens = line.trim()
      .replace(/^(?!(?:tuning|key|capo)\s*:)[A-Za-z][A-Za-z -]*:\s+/i, '')
      .replace(/\([^()]*\s[^()]*\)/g, ' ')
      .replace(/\[\s+([^\]\s]+)\s+\]/g, '[$1]')
      .replace(/\bx\s+(\d+)\b/gi, 'x$1')
      .split(/\s+|-{2,}/)
      .filter(Boolean);
    var chords = 0;
    for (var i = 0; i < tokens.length; i++) {
      var tok = tokens[i];
      var inner = unwrap(tok);
      // bracketed/parenthesized: chord if inner is a chord, separator otherwise
      var wrapped = /^[\[\(]/.test(tok) && /[\]\)]$/.test(tok);
      if (wrapped) {
        if (isChordToken(inner)) { chords += 1; continue; }
        if (SEPARATOR_RE.test(tok)) continue;
        return false;
      }
      if (SEPARATOR_RE.test(tok)) continue;
      if (isChordToken(inner)) { chords += 1; continue; }
      return false;
    }
    return chords > 0;
  }

  function transposeChordLine(line, shift) {
    return line
      .split(/(\s+|-{2,})/)
      .map(function (part) {
        if (!part || /^(?:\s+|-{2,})$/.test(part)) return part;
        var bracketed = /^\[/.test(part) && /\]$/.test(part);
        var inner = unwrap(part);
        var out = transposeToken(inner, shift);
        return bracketed ? '[' + out + ']' : out;
      })
      .join('');
  }

  function transpose(text, amount) {
    if (!text) return '';
    var shift = normalize(amount);
    var source = String(text);
    if (shift === 0) return source;

    return source
      .split('\n')
      .map(function (line) {
        var clean = line.replace(/\r$/, '');
        if (isChordLine(clean)) return transposeChordLine(clean, shift);
        // Inline chords, e.g. "[Am]Halo dunia" — non-chord brackets are labels, leave them.
        return clean.replace(/\[([^\]]+)\]/g, function (match, inner) {
          return '[' + transposeToken(inner, shift) + ']';
        });
      })
      .join('\n');
  }

  return {
    isChordToken: isChordToken,
    isChordLine: isChordLine,
    transposeToken: transposeToken,
    transpose: transpose
  };
});

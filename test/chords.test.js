const test = require('node:test');
const assert = require('node:assert/strict');
const CH = require('../chords.js');

test('transposes a simple major chord', () => {
  assert.equal(CH.transpose('C', 2), 'D');
});

test('keeps minor qualities', () => {
  assert.equal(CH.transpose('Am', 2), 'Bm');
  assert.equal(CH.transpose('Am7', 3), 'Cm7');
});

test('wraps around the octave', () => {
  assert.equal(CH.transpose('B', 1), 'C');
  assert.equal(CH.transpose('C', -1), 'B');
  assert.equal(CH.transpose('B', 5), 'E');
});

test('spells flats as flats', () => {
  assert.equal(CH.transpose('Bb', 2), 'C');
  assert.equal(CH.transpose('Bbmaj7', 1), 'Bmaj7');
  assert.equal(CH.transpose('Ebm', 1), 'Em');
});

test('spells sharps as sharps', () => {
  assert.equal(CH.transpose('F#m', 1), 'Gm');
  assert.equal(CH.transpose('C#m7b5', 2), 'D#m7b5');
});

test('transposes slash chords on both sides', () => {
  assert.equal(CH.transposeToken('C/G', 2), 'D/A');
  assert.equal(CH.transposeToken('Am7/G', 3), 'Cm7/A#');
});

test('leaves zero transposition untouched', () => {
  const source = '[Verse]\nC   G\n[Am]Halo';
  assert.equal(CH.transpose(source, 0), source);
  assert.equal(CH.transpose(source, 12), source);
});

test('only transposes chords on chord-only lines', () => {
  const source = 'C  G\nAku cinta lagu ini';
  assert.equal(CH.transpose(source, 2), 'D  A\nAku cinta lagu ini');
});

test('keeps bar lines and repeat marks in place', () => {
  assert.equal(CH.transpose('| C | G | Am |', 2), '| D | A | Bm |');
  assert.equal(CH.transpose('||: C G :||', 1), '||: C# G# :||');
});

test('transposes inline bracketed chords', () => {
  assert.equal(CH.transpose('[C]Halo [G]dunia', 2), '[D]Halo [A]dunia');
});

test('does not touch section labels in brackets', () => {
  assert.equal(CH.transpose('[Verse]\nC', 2), '[Verse]\nD');
  assert.equal(CH.transpose('[Reff]', 5), '[Reff]');
});

test('recognises chord tokens but not words', () => {
  assert.equal(CH.isChordToken('Am'), true);
  assert.equal(CH.isChordToken('C#m7b5'), true);
  assert.equal(CH.isChordToken('Bbsus4'), true);
  assert.equal(CH.isChordToken('Bagus'), false);
  assert.equal(CH.isChordToken('aku'), false);
  assert.equal(CH.isChordToken('Aku'), false);
});

test('detects chord lines including bracketed ones', () => {
  assert.equal(CH.isChordLine('C   G   Am'), true);
  assert.equal(CH.isChordLine('[C] [G]'), true);
  assert.equal(CH.isChordLine('Aku cinta'), false);
  assert.equal(CH.isChordLine(''), false);
});

test('preserves alignment whitespace inside chord lines', () => {
  assert.equal(CH.transpose('C            G', 2), 'D            A');
});

test('detects chord lines with labels, notes and loose repeat marks', () => {
  assert.equal(CH.isChordLine('F     C      Bb      (mini-solo 1)'), true);
  assert.equal(CH.isChordLine('Bbm7 Am7    Gmaj7        D (high range)'), true);
  assert.equal(CH.isChordLine('Gm      Cm      D7     [ G ]'), true);
  assert.equal(CH.isChordLine('G     Am    Bm     Am x 2'), true);
  assert.equal(CH.isChordLine('Intro: Bb'), true);
  assert.equal(CH.isChordLine('Instrumental: C CM7 F G (2x)'), true);
  assert.equal(CH.isChordLine('D#--D#7'), true);
  // chord-shape legends and lyrics stay lyrics
  assert.equal(CH.isChordLine('A:     x02220'), false);
  assert.equal(CH.isChordLine('G     3-5-5-4-3-3'), false);
  assert.equal(CH.isChordLine('Female:'), false);
  assert.equal(CH.isChordLine("(Ain't nothin' but a heartache)"), false);
  assert.equal(CH.isChordLine('Tuning: E A D G B E Key: G Capo: No capo'), false);
});

test('transposes chords joined by dashes', () => {
  assert.equal(CH.transpose('D#--D#7', 1), 'E--E7');
});

test('does not treat tuning or key lines as chords', () => {
  assert.equal(CH.isChordLine('Tuning: E A D G B E'), false);
  assert.equal(CH.isChordLine('Key: G'), false);
});

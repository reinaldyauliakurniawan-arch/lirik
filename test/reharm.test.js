const test = require('node:test');
const assert = require('node:assert/strict');
const CH = require('../chords.js');
const RH = require('../reharm.js');

const names = (result) => result.groups.map((g) => g.map((x) => x.chord).join(' - '));
const added = (result, i) => result.groups[i].filter((x) => x.tag === 'add').map((x) => x.chord);

test('detects the key of a plain progression', () => {
  assert.equal(RH.reharmonize(['C', 'G', 'Am', 'F']).keyName, 'C');
  assert.equal(RH.reharmonize(['G', 'D', 'Em', 'C', 'G']).keyName, 'G');
});

test('a minor song is named by its minor tonic, analysed on its relative major', () => {
  const r = RH.reharmonize(['Am', 'F', 'C', 'G', 'Am']);
  assert.equal(r.keyName, 'Am');
  assert.equal(r.key, 0);
  assert.equal(r.minor, true);
});

test('level 1: triads become seventh chords by function', () => {
  const r = RH.reharmonize(['C', 'G', 'Am', 'F'], { key: 0 });
  const mains = r.groups.map((g) => g.find((x) => x.tag !== 'add').chord);
  assert.deepEqual(mains, ['Cmaj7', 'G7', 'Am7', 'Fmaj7']);
});

test('chords that are already extended are left alone', () => {
  const r = RH.reharmonize(['Cmaj9', 'Dm7', 'G13', 'Csus4'], { key: 0 });
  assert.equal(r.groups[0][0].chord, 'Cmaj9');
  assert.equal(r.groups[1][0].chord, 'Dm7');
});

test('level 2: inserts ii-V before a target chord, marked as added', () => {
  const r = RH.reharmonize(['C', 'G', 'Am', 'F'], { key: 0 });
  assert.deepEqual(added(r, 2), ['Bm7b5', 'E7']);
  assert.equal(r.groups[2][r.groups[2].length - 1].chord, 'Am7');
});

test('no ii-V when the previous chord already is the ii or V', () => {
  const r = RH.reharmonize(['Dm7', 'G7', 'Cmaj7'], { key: 0 });
  assert.deepEqual(added(r, 2), []);
});

test('level 3: ending on the tonic gets a 3-6-2-5-1 turnaround', () => {
  const r = RH.reharmonize(['C', 'G', 'Am', 'F', 'C'], { key: 0 });
  assert.deepEqual(added(r, 4), ['Em7', 'A7', 'Dm7', 'G7']);
});

test('level 4: tritone substitution on a dominant resolving down a fifth', () => {
  const r = RH.reharmonize(['F', 'Bb', 'C7', 'F'], { key: 5 });
  assert.equal(r.groups[2][0].chord, 'Gb7#11');
  assert.equal(r.groups[2][0].tag, 'sub');
});

test('level 4: IV to I gets a passing #IVdim7 and I over the fifth', () => {
  const r = RH.reharmonize(['Am', 'F', 'C', 'G', 'Am', 'F', 'G', 'Am'], { key: 0 });
  assert.deepEqual(added(r, 1).slice(-1), ['F#dim7']);
  assert.equal(r.groups[2][0].chord, 'Cmaj7/G');
});

test('level 4: chromatic passing minor chord between two descending m7 chords', () => {
  const r = RH.reharmonize(['Am7', 'Gm7', 'C7', 'Fmaj7'], { key: 5 });
  assert.deepEqual(added(r, 0), ['Abm7']);
});

test('flat keys spell with flats', () => {
  const r = RH.reharmonize(['F', 'Bb', 'C', 'F'], { key: 5 });
  assert.ok(names(r).some((n) => /Bb|Eb|Gb|Db/.test(n)));
  assert.ok(!names(r).some((n) => /#/.test(n.replace('#11', ''))));
});

test('collect follows the same order the reader renders', () => {
  const text = '[Verse]\nC   G   Am\n[C]Halo [G]dunia\n| F | x2';
  assert.deepEqual(RH.collect(text, CH), ['C', 'G', 'Am', 'C', 'G', 'F']);
});

test('unknown input and empty lists do not throw', () => {
  assert.deepEqual(RH.reharmonize([]).groups, []);
  assert.equal(RH.reharmonize(['Am']).groups.length, 1);
});

test('level 4: IV to I alternates the Eb7#11 - ii - Db7#11 chain with the passing dim', () => {
  const r = RH.reharmonize(['C', 'Am', 'F', 'C', 'F', 'C', 'Am', 'G', 'C'], { key: 0 });
  assert.deepEqual(added(r, 3), ['Eb7#11', 'Dm7', 'Db7#11']);
  assert.deepEqual(added(r, 4), ['F#dim7']);
  assert.equal(r.groups[5][0].chord, 'Cmaj7/G');
});

test('level 4: I over the fifth walks up to vi through a passing G#dim7', () => {
  const r = RH.reharmonize(['C', 'Am', 'F', 'C', 'F', 'C', 'Am', 'G', 'C'], { key: 0 });
  assert.deepEqual(added(r, 5), ['G#dim7']);
  assert.deepEqual(added(r, 6), []);
});

const count = (result) => result.groups.reduce((n, g) => n + g.length, 0);
const mainOf = (result, i) => result.groups[i].find((x) => x.tag !== 'add').chord;

test('levels 1 and 2 never add chords, so the song keeps its rhythm', () => {
  const song = ['C', 'Am', 'Dm', 'G', 'C', 'F', 'C', 'Em', 'Am', 'F', 'G', 'C'];
  for (const level of [1, 2]) assert.equal(count(RH.reharmonize(song, { key: 0, level })), song.length);
  assert.ok(count(RH.reharmonize(song, { key: 0, level: 3 })) > song.length);
});

test('level 1 only turns triads into sevenths', () => {
  const r = RH.reharmonize(['C', 'Am', 'Dm', 'G', 'C'], { key: 0, level: 1 });
  assert.deepEqual(names(r), ['Cmaj7', 'Am7', 'Dm7', 'G7', 'Cmaj7']);
});

test('level 2: a diatonic chord falling a fifth to ii, iii or vi becomes its secondary dominant', () => {
  const r = RH.reharmonize(['C', 'Am', 'Dm', 'G', 'C'], { key: 0, level: 2 });
  assert.equal(mainOf(r, 1), 'A7');
  assert.equal(mainOf(r, 2), 'Dm7'); /* ii into V stays a ii */
});

test('level 2: dominants resolving down a fifth cycle tritone, original, vii dim7', () => {
  const r = RH.reharmonize(['C', 'G', 'C', 'G', 'C', 'G', 'C'], { key: 0, level: 2 });
  assert.deepEqual([1, 3, 5].map((i) => mainOf(r, i)), ['Db7#11', 'G7', 'Bdim7']);
});

test('level 2: IV to I becomes the minor plagal iv, IV to V becomes #IVdim7', () => {
  assert.equal(mainOf(RH.reharmonize(['C', 'F', 'C'], { key: 0, level: 2 }), 1), 'Fm6');
  assert.equal(mainOf(RH.reharmonize(['C', 'F', 'G', 'C'], { key: 0, level: 2 }), 1), 'F#dim7');
});

test('a chromatic triad sliding down a semitone is a dominant, not maj7', () => {
  assert.equal(mainOf(RH.reharmonize(['F', 'Gm', 'F#', 'F'], { key: 5, level: 1 }), 2), 'Gb7');
});

test('no ii-V is inserted after a bII7 that already leads in', () => {
  const r = RH.reharmonize(['Fmaj7', 'G7', 'Gm7', 'F#7', 'Fmaj7', 'Bb'], { key: 5, level: 3 });
  assert.deepEqual(added(r, 4), []);
});

test('a section that modulates gets its own key', () => {
  const tokens = ['D', 'G', 'A', 'D', 'Bm', 'G', 'A', 'D', 'E', 'A', 'B', 'E', 'C#m', 'A', 'B', 'E'];
  const sections = tokens.map((_, i) => (i < 8 ? 1 : 2));
  const r = RH.reharmonize(tokens, { sections, level: 1 });
  assert.deepEqual(r.keyPath, ['D', 'E']);
  assert.equal(mainOf(r, 11), 'Emaj7'); /* tonic of the new key, not E7 */
  assert.equal(mainOf(r, 9), 'Amaj7');
});

test('a manual key shifts every section by the same amount', () => {
  const tokens = ['D', 'G', 'A', 'D', 'E', 'A', 'B', 'E'];
  const sections = [1, 1, 1, 1, 2, 2, 2, 2];
  const r = RH.reharmonize(tokens, { sections, key: 2 });
  assert.equal(r.keyName, 'D');
});

test('collectSections numbers chords by section header', () => {
  const text = ['[Verse]', 'C G', '[Chorus]', 'F C'].join('\n');
  assert.deepEqual(RH.collectSections(text, CH), { tokens: ['C', 'G', 'F', 'C'], sections: [1, 1, 2, 2] });
});

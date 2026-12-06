const test = require('node:test');
const assert = require('node:assert/strict');
const LIB = require('../library.js');

const songs = [
  { id: 'a', title: 'Pagi di Kota', artist: 'Demo', text: 'C  G\nPagi datang lewat jendela', updatedAt: 3 },
  { id: 'b', title: 'Senja di Pantai', artist: 'Band X', text: '[Am]Ombak menepi', updatedAt: 2 },
  { id: 'c', title: 'Ruang Tunggu', artist: 'Demo', text: 'Kursi besi terasa dingin', updatedAt: 1 },
];

const ids = (list) => list.map((song) => song.id);

test('normalises case, spacing and diacritics', () => {
  assert.equal(LIB.normalize('  Pagi   di KOTA '), 'pagi di kota');
  assert.equal(LIB.normalize('caf\u00e9'), 'cafe');
});

test('returns every song in title order when the query is empty', () => {
  assert.deepEqual(ids(LIB.search(songs, '')), ['a', 'c', 'b']);
  assert.deepEqual(ids(LIB.search(songs, '   ')), ['a', 'c', 'b']);
});

test('sorts titles A-Z ignoring case, numbers and accents', () => {
  const alpha = [
    { id: 'z', title: ' zebra', artist: 'X', text: '', updatedAt: 9 },
    { id: 'b', title: 'Bulan', artist: 'X', text: '', updatedAt: 1 },
    { id: 'blank', title: '   ', artist: 'X', text: '', updatedAt: 5 },
    { id: 'ten', title: 'Lagu 10', artist: 'X', text: '', updatedAt: 3 },
    { id: 'two', title: 'Lagu 2', artist: 'X', text: '', updatedAt: 4 },
    { id: 'accent', title: '\u00c9toile', artist: 'X', text: '', updatedAt: 2 },
    { id: 'e', title: 'Ember', artist: 'X', text: '', updatedAt: 8 },
  ];

  assert.deepEqual(ids(LIB.search(alpha, '')), ['b', 'e', 'accent', 'two', 'ten', 'z', 'blank']);
});

test('breaks relevance ties by title instead of update time', () => {
  const ranked = [
    { id: 'b', title: 'Senja Biru', artist: 'X', text: '', updatedAt: 9 },
    { id: 'a', title: 'Senja Awal', artist: 'X', text: 'senja', updatedAt: 1 },
    { id: 'c', title: 'Lagu Lain', artist: 'X', text: 'senja juga', updatedAt: 5 },
  ];

  assert.deepEqual(ids(LIB.search(ranked, 'senja')), ['a', 'b', 'c']);
});

test('sorts a searched list alphabetically inside each rank', () => {
  assert.deepEqual(ids(LIB.search(songs, 'demo')), ['a', 'c']);
  assert.deepEqual(ids(LIB.search(songs, 'a')), ['a', 'c', 'b']);
});

test('matches titles case-insensitively', () => {
  assert.deepEqual(ids(LIB.search(songs, 'PAGI')), ['a']);
});

test('matches artists', () => {
  assert.deepEqual(ids(LIB.search(songs, 'band x')), ['b']);
  assert.deepEqual(ids(LIB.search(songs, 'demo')), ['a', 'c']);
});

test('matches lyric lines', () => {
  assert.deepEqual(ids(LIB.search(songs, 'ombak')), ['b']);
  assert.deepEqual(ids(LIB.search(songs, 'kursi besi')), ['c']);
});

test('requires every term to match', () => {
  assert.deepEqual(ids(LIB.search(songs, 'demo kota')), ['a']);
  assert.deepEqual(ids(LIB.search(songs, 'demo pantai')), []);
});

test('ranks title matches above artist and lyric matches', () => {
  const mixed = [
    { id: 'lyric', title: 'Lagu Lain', artist: 'X', text: 'tentang senja', updatedAt: 9 },
    { id: 'title', title: 'Senja', artist: 'Y', text: '', updatedAt: 1 },
  ];
  assert.deepEqual(ids(LIB.search(mixed, 'senja')), ['title', 'lyric']);
});

test('returns nothing for an unmatched query', () => {
  assert.deepEqual(LIB.search(songs, 'tidak ada'), []);
});

test('does not mutate the input list', () => {
  const source = songs.slice();
  LIB.search(source, '');
  assert.deepEqual(ids(source), ['a', 'b', 'c']);
});

test('splits a heading into title and artist', () => {
  assert.deepEqual(LIB.splitHeading('Fly Me to the Moon - Frank Sinatra'), {
    title: 'Fly Me to the Moon',
    artist: 'Frank Sinatra',
  });
  assert.deepEqual(LIB.splitHeading('Tears in Heaven \u2013 Eric Clapton'), {
    title: 'Tears in Heaven',
    artist: 'Eric Clapton',
  });
  assert.deepEqual(LIB.splitHeading('Tanpa Penyanyi'), { title: 'Tanpa Penyanyi', artist: '' });
});

test('parses several songs out of one pasted document', () => {
  const doc = [
    '## First Song - Artist One',
    '[Intro]',
    'C  G',
    '',
    '## Second Song - Artist Two',
    '[Am]Words here',
  ].join('\n');

  const parsed = LIB.parseBulk(doc);
  assert.equal(parsed.length, 2);
  assert.deepEqual(parsed[0], {
    title: 'First Song',
    artist: 'Artist One',
    text: '[Intro]\nC  G',
  });
  assert.deepEqual(parsed[1], {
    title: 'Second Song',
    artist: 'Artist Two',
    text: '[Am]Words here',
  });
});

test('keeps leading chords and blank lines inside a song', () => {
  const parsed = LIB.parseBulk('## Song\r\n\r\nC   G\r\nline\r\n');
  assert.equal(parsed.length, 1);
  assert.equal(parsed[0].text, 'C   G\nline');
  assert.equal(parsed[0].artist, '');
});

test('treats text without headings as one untitled song', () => {
  const parsed = LIB.parseBulk('  C  G\njust lyrics  ');
  assert.deepEqual(parsed, [{ title: '', artist: '', text: 'C  G\njust lyrics' }]);
  assert.deepEqual(LIB.parseBulk('   \n  '), []);
});

test('keeps songs that only have a heading', () => {
  assert.deepEqual(LIB.parseBulk('## Only Title - Someone'), [
    { title: 'Only Title', artist: 'Someone', text: '' },
  ]);
});

test('tolerates missing fields', () => {
  assert.deepEqual(LIB.search([{ id: 'x' }], 'apa'), []);
  assert.deepEqual(ids(LIB.search([{ id: 'x' }], '')), ['x']);
});

const many = Array.from({ length: 45 }, (_, i) => ({ id: 's' + (i + 1) }));

const frame = (page) => [page.page, page.pages, page.total, page.from, page.to];

test('paginates the first page of a list', () => {
  const first = LIB.paginate(many, 1, 20);
  assert.equal(first.items.length, 20);
  assert.equal(first.items[0].id, 's1');
  assert.deepEqual(frame(first), [1, 3, 45, 1, 20]);
});

test('paginates a middle page', () => {
  const middle = LIB.paginate(many, 2, 20);
  assert.equal(middle.items.length, 20);
  assert.equal(middle.items[0].id, 's21');
  assert.equal(middle.items[19].id, 's40');
  assert.deepEqual(frame(middle), [2, 3, 45, 21, 40]);
});

test('paginates the last, partial page', () => {
  const last = LIB.paginate(many, 3, 20);
  assert.equal(last.items.length, 5);
  assert.equal(last.items[4].id, 's45');
  assert.deepEqual(frame(last), [3, 3, 45, 41, 45]);
});

test('clamps a page outside the valid range', () => {
  assert.equal(LIB.paginate(many, 0, 20).page, 1);
  assert.equal(LIB.paginate(many, -7, 20).page, 1);
  assert.equal(LIB.paginate(many, 99, 20).page, 3);
  assert.equal(LIB.paginate(many, '2', 20).page, 2);
  assert.equal(LIB.paginate(many, undefined, 20).page, 1);
});

test('reports an empty list as one empty page', () => {
  const empty = LIB.paginate([], 3, 20);
  assert.deepEqual(empty.items, []);
  assert.deepEqual(frame(empty), [1, 1, 0, 0, 0]);
  assert.deepEqual(LIB.paginate(null, 1, 20).items, []);
});

test('paginates a searched list in its ranked, alphabetical order', () => {
  const hits = LIB.search(songs, 'a');
  assert.deepEqual(frame(LIB.paginate(hits, 1, 2)), [1, 2, 3, 1, 2]);
  assert.deepEqual(LIB.paginate(hits, 1, 2).items.map((song) => song.id), ['a', 'c']);
  assert.deepEqual(LIB.paginate(hits, 2, 2).items.map((song) => song.id), ['b']);
});

/* Lirik — song library helpers: search, ranking and ordering.
   Works as a classic script (window.LirikLibrary) and as CommonJS for tests. */
(function (root, factory) {
  'use strict';
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.LirikLibrary = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function normalize(value) {
    return String(value == null ? '' : value)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function haystack(song) {
    return normalize([song && song.title, song && song.artist, song && song.text].join(' '));
  }

  function titleOf(song) {
    if (!song || song.title == null) return '';
    return String(song.title).trim();
  }

  // Title A–Z in Indonesian collation; numbers compare by value ("2" < "10")
  // and case/diacritics are ignored. Untitled songs sink to the bottom.
  function byTitle(a, b) {
    var left = titleOf(a);
    var right = titleOf(b);
    if (!left || !right) return left ? -1 : right ? 1 : 0;
    return left.localeCompare(right, 'id', { numeric: true, sensitivity: 'base' });
  }

  // Lower is better: exact title, title prefix, title contains, artist, lyrics.
  function rank(song, query) {
    var title = normalize(song && song.title);
    if (!title) return 4;
    if (title === query) return 0;
    if (title.indexOf(query) === 0) return 1;
    if (title.indexOf(query) !== -1) return 2;
    if (normalize(song.artist).indexOf(query) !== -1) return 3;
    return 4;
  }

  /**
   * Filter songs by a free-text query across title, artist and lyrics.
   * Every whitespace-separated term must appear somewhere. Songs always come
   * back alphabetically by title; a query only reorders them by relevance,
   * with the title as the tie-breaker so the list stays stable.
   */
  function search(songs, query) {
    var list = Array.isArray(songs) ? songs.slice() : [];
    var q = normalize(query);

    if (!q) {
      return list.sort(byTitle);
    }

    var terms = q.split(' ').filter(Boolean);

    return list
      .filter(function (song) {
        var hay = haystack(song);
        for (var i = 0; i < terms.length; i++) {
          if (hay.indexOf(terms[i]) === -1) return false;
        }
        return true;
      })
      .sort(function (a, b) {
        return rank(a, q) - rank(b, q) || byTitle(a, b);
      });
  }

  /**
   * Cut a list into one page of `perPage` items. The requested page is clamped
   * to the valid range, so a stale page number can never render an empty page
   * (an empty list reports page 1 of 1 with from/to at 0).
   */
  function paginate(list, page, perPage) {
    var all = Array.isArray(list) ? list : [];
    var total = all.length;
    var size = Math.max(1, Math.floor(Number(perPage)) || 1);
    var pages = Math.max(1, Math.ceil(total / size));
    var current = Math.min(Math.max(Math.floor(Number(page)) || 1, 1), pages);
    var start = (current - 1) * size;
    var items = all.slice(start, start + size);

    return {
      items: items,
      page: current,
      pages: pages,
      total: total,
      from: total ? start + 1 : 0,
      to: total ? start + items.length : 0
    };
  }

  /**
   * Split "Judul - Penyanyi" into its two halves. Only the first dash counts,
   * so band names that contain one still survive on the artist side.
   */
  function splitHeading(value) {
    var raw = String(value == null ? '' : value).trim();
    var match = /^(.*?)\s+[\-\u2013\u2014]\s+(.+)$/.exec(raw);
    if (match) return { title: match[1].trim(), artist: match[2].trim() };
    return { title: raw, artist: '' };
  }

  /**
   * Turn one pasted document into songs. Each song starts with a `##` line;
   * without any heading the whole text becomes a single untitled song.
   */
  function parseBulk(source) {
    var text = String(source == null ? '' : source).replace(/\r\n?/g, '\n');
    var lines = text.split('\n');

    if (!/^\s*#{2,}\s*\S/m.test(text)) {
      var body = text.replace(/^\s+|\s+$/g, '');
      if (!body) return [];
      return [{ title: '', artist: '', text: body }];
    }

    var songs = [];
    var heading = null;
    var buffer = [];

    function flush() {
      if (!heading) return;
      songs.push({
        title: heading.title,
        artist: heading.artist,
        text: buffer.join('\n').replace(/^\n+/, '').replace(/\s+$/, '')
      });
    }

    for (var i = 0; i < lines.length; i++) {
      var match = /^\s*#{2,}\s*(.+?)\s*$/.exec(lines[i]);
      if (match) {
        flush();
        heading = splitHeading(match[1]);
        buffer = [];
        continue;
      }
      if (heading) buffer.push(lines[i]);
    }
    flush();

    return songs.filter(function (song) {
      return song.title || song.text.trim();
    });
  }

  return {
    normalize: normalize,
    search: search,
    paginate: paginate,
    parseBulk: parseBulk,
    splitHeading: splitHeading
  };
});

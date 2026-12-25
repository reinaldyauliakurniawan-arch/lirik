/* Lirik — library, reading surface, autoscroll and transposition. */
(function () {
  'use strict';

  var CH = window.LirikChords;
  var LIB = window.LirikLibrary;
  var RH = window.LirikReharm;
  var STORAGE_KEY = 'lirik:v2';

  var refs = {
    back: document.getElementById('back'),
    theme: document.getElementById('theme'),
    segmented: document.getElementById('segmented'),
    tabRead: document.getElementById('tab-read'),
    tabReharm: document.getElementById('tab-reharm'),
    tabMine: document.getElementById('tab-mine'),
    tabEdit: document.getElementById('tab-edit'),
    chordless: document.getElementById('chordless'),
    home: document.getElementById('home'),
    song: document.getElementById('song'),
    library: document.getElementById('library'),
    libraryEmpty: document.getElementById('library-empty'),
    pagination: document.getElementById('pagination'),
    libraryCount: document.getElementById('library-count'),
    search: document.getElementById('search'),
    searchClear: document.getElementById('search-clear'),
    newSong: document.getElementById('new-song'),
    importSongs: document.getElementById('import-songs'),
    importDialog: document.getElementById('import-dialog'),
    importText: document.getElementById('import-text'),
    importHint: document.getElementById('import-hint'),
    importRun: document.getElementById('import-run'),
    importCancel: document.getElementById('import-cancel'),
    nav: document.getElementById('song-nav'),
    navPrev: document.getElementById('nav-prev'),
    navNext: document.getElementById('nav-next'),
    navRandom: document.getElementById('nav-random'),
    navCount: document.getElementById('nav-count'),
    title: document.getElementById('title'),
    artist: document.getElementById('artist'),
    video: document.getElementById('video-url'),
    songBody: document.getElementById('song-body'),
    videoPanel: document.getElementById('video-panel'),
    videoFrame: document.getElementById('video-frame'),
    videoMinimize: document.getElementById('video-minimize'),
    videoPill: document.getElementById('video-pill'),
    songInfo: document.getElementById('song-info'),
    reader: document.getElementById('reader'),
    editor: document.getElementById('editor'),
    deleteSong: document.getElementById('delete-song'),
    play: document.getElementById('scroll-toggle'),
    dockHide: document.getElementById('dock-hide'),
    dockRestore: document.getElementById('dock-restore'),
    dockResize: document.getElementById('dock-resize'),
    spDown: document.getElementById('speed-down'),
    spValue: document.getElementById('speed-value'),
    spUp: document.getElementById('speed-up'),
    tpDown: document.getElementById('transpose-down'),
    tpValue: document.getElementById('transpose-value'),
    tpUp: document.getElementById('transpose-up')
  };

  var SEED_VERSION = 28;
  var PER_PAGE = 20;

  /* Gulir: satu level = 7 px/s, 20 level (0-140 px/s). Nilai yang disimpan tetap
     px/s supaya loop gulir tidak perlu tahu soal level. */
  var SPEED_STEP = 7;
  var SPEED_LEVELS = 20;
  var SPEED_DEFAULT = 5;

  var store = {
    version: 2,
    seedVersion: 0,
    songs: [],
    settings: { speed: SPEED_DEFAULT * SPEED_STEP, theme: null, chordless: false }
  };
  var ui = { view: 'home', songId: null, mode: 'read', semitones: 0, query: '', page: 1, reharmKey: null, reharmLevel: 2, videoMinimized: false };
try { ui.videoMinimized = localStorage.getItem('lirik:videoMinimized') === '1'; } catch (e) {}
try { ui.reharmLevel = Number(localStorage.getItem('lirik:reharmLevel')) || 2; } catch (e) {}

  /* State tombol "Lagu acak": daftar id lagu yang belum pernah keluar, supaya
     tidak mengulang sampai semua lagu di daftar terlihat sudah pernah keluar. */
  var randomRemaining = null;
  var radio = { on: false, history: [], pos: -1 };
  var randomOrderKey = null;

  var playing = false;
  var rafId = 0;
  var lastTs = 0;
  var carry = 0;
  var saveTimer = 0;
  var deleteTimer = 0;
  /* Demo songs shipped by older versions — drop them from any saved library. */
  var DEMO_SONG_IDS = { 'pagi-di-kota': true, 'senja-di-pantai': true, 'ruang-tunggu': true };

  function isDemoSong(song) {
    return !!song && (DEMO_SONG_IDS[song.id] || song.artist === 'Demo');
  }

  function saveNow() {
    clearTimeout(saveTimer);
    saveTimer = 0;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (err) {
      /* storage full or blocked — the app still works in memory */
    }
  }

  function persist() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 220);
  }

  /* Songs shipped with the app (seed.js). Merged once per SEED_VERSION, so a
     library saved before they existed still picks them up without losing
     anything the reader wrote, and a deleted one is not resurrected. */
  function bundledSongs() {
    return Array.isArray(window.LirikSeed) ? window.LirikSeed : [];
  }

  /* Lagu bawaan diperbarui setiap SEED_VERSION. Selain menambah lagu baru,
     teks/title/artist lagu bawaan yang sudah ada juga disegarkan supaya
     perbaikan lirik/akor di seed.js benar-benar sampai ke pustaka lama,
     tanpa menghilangkan lagu yang dibuat sendiri oleh pengguna. */
  function withBundled(songs, version) {
    if (version === SEED_VERSION) return songs;
    var byId = {};
    songs.forEach(function (song, index) { if (song && song.id) byId[song.id] = index; });
    var now = Date.now();
    var bundled = bundledSongs();
    var list = songs.slice();
    var added = [];

    bundled.forEach(function (song, index) {
      if (!song || typeof song.id !== 'string' || !song.text) return;
      var idx = byId[song.id];
      if (idx != null) {
        var current = list[idx];
        list[idx] = {
          id: song.id,
          title: song.title || '',
          artist: song.artist || '',
          text: song.text,
          video: song.video || (current && current.video) || '',
          semitones: (current && typeof current.semitones === 'number') ? current.semitones : 0,
          createdAt: (current && current.createdAt) || now,
          updatedAt: now - index
        };
      } else {
        added.push({
          id: song.id,
          title: song.title || '',
          artist: song.artist || '',
          text: song.text,
          video: song.video || '',
          semitones: 0,
          createdAt: now,
          updatedAt: now - index
        });
      }
    });

    return added.concat(list);
  }

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var saved = JSON.parse(raw);
        if (saved && Array.isArray(saved.songs)) {
          store.songs = saved.songs.filter(function (song) {
            return song && typeof song.id === 'string' && typeof song.text === 'string' && !isDemoSong(song);
          });
          if (saved.settings) {
            store.settings.speed = clampSpeed(saved.settings.speed);
            store.settings.theme = saved.settings.theme === 'light' || saved.settings.theme === 'dark'
              ? saved.settings.theme : null;
            store.settings.chordless = !!saved.settings.chordless;
          }
          store.songs = withBundled(store.songs, Number(saved.seedVersion) || 0);
          store.seedVersion = SEED_VERSION;
          saveNow();
          return;
        }
      }
    } catch (err) {
      /* fall through to seed */
    }

    var bundled = bundledSongs();
    var seeded = bundled.length ? bundled : [];
    var now = Date.now();
    store.songs = seeded.map(function (song, index) {
              return {
          id: song.id,
          title: song.title || '',
          artist: song.artist || '',
          text: song.text || '',
          video: song.video || '',
          semitones: 0,
          createdAt: now,
          updatedAt: now - index
        };
      });
    store.seedVersion = SEED_VERSION;
    saveNow();
  }

  /* ---------- helpers ---------- */

  function make(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function uid() {
    return 's' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function clampSpeed(value) {
    var level = Math.round((Number(value) || 0) / SPEED_STEP);
    if (!isFinite(level)) level = 0;
    level = Math.max(0, Math.min(SPEED_LEVELS, level));
    return level * SPEED_STEP;
  }

  function speedLevel() {
    return store.settings.speed / SPEED_STEP;
  }

  function clampSemitones(value) {
    return Math.max(-11, Math.min(11, Math.round(Number(value) || 0)));
  }

  function formatSemitones(n) {
    if (!n) return '0';
    return (n > 0 ? '+' : '\u2212') + Math.abs(n);
  }

  function findSong(id) {
    for (var i = 0; i < store.songs.length; i++) {
      if (store.songs[i].id === id) return store.songs[i];
    }
    return null;
  }

  function currentSong() {
    return ui.songId ? findSong(ui.songId) : null;
  }

  function youtubeId(value) {
    var raw = String(value == null ? '' : value).trim();
    if (!raw) return '';
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
    var match = raw.match(/(?:youtube\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
    return match ? match[1] : '';
  }

  function renderVideo() {
    var song = currentSong();
    var id = song ? youtubeId(song.video) : '';
    var body = refs.songBody;
    var panel = refs.videoPanel;
    var frame = refs.videoFrame;
    if (!body || !panel || !frame) return;

    if (id) {
      if (ui.videoMinimized) {
        body.classList.remove('has-video');
        panel.hidden = true;
        if (refs.videoPill) refs.videoPill.hidden = false;
      } else {
        body.classList.add('has-video');
        panel.hidden = false;
        if (refs.videoPill) refs.videoPill.hidden = true;
      }
      // A "t=45" / "start=45" in the saved link skips a spoken intro.
      var start = (String(song.video).match(/[?&#](?:t|start)=(\d+)/) || [])[1];
      var current = frame.querySelector('iframe');
      if (frame.dataset.id !== id && radio.on && current) {
        // Reuse the playing player: a new iframe won't start while the tab is hidden or minimized.
        delete current.dataset.ended;
        videoCommand('loadVideoById', [{ videoId: id, startSeconds: Number(start) || 0 }]);
        frame.dataset.id = id;
      }
      if (frame.dataset.id !== id) {
        frame.innerHTML = '';
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + id +
          '?enablejsapi=1&origin=' + encodeURIComponent(window.location.origin || '') +
          (start ? '&start=' + start : '') +
          '&rel=0&modestbranding=1' + (radio.on ? '&autoplay=1' : '');
        // Ask the player to post state changes back, so radio mode knows when a song ends.
        iframe.addEventListener('load', function () {
          try { iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'lirik', channel: 'widget' }), '*'); } catch (e) {}
        });
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.allowFullscreen = true;
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.title = 'Video YouTube';
        frame.appendChild(iframe);
        frame.dataset.id = id;
      }
    } else {
      panel.hidden = true;
      body.classList.remove('has-video');
      frame.innerHTML = '';
      delete frame.dataset.id;
      if (refs.videoPill) refs.videoPill.hidden = true;
    }
  }

  function videoCommand(command, args) {
    var frame = refs.videoFrame;
    if (!frame) return;
    var iframe = frame.querySelector('iframe');
    if (!iframe || !iframe.contentWindow) return;
    try {
      iframe.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: command, args: args || '' }),
        '*'
      );
    } catch (err) { /* ignore */ }
  }

  function snippet(text) {
    var lines = String(text || '').split('\n');
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      if (!line) continue;
      if (/^\[[^\[\]]+\]$/.test(line)) continue;
      if (CH.isChordLine(line)) continue;
      line = line.replace(/\[[^\[\]]*\]/g, '').trim();
      if (line) return line;
    }
    return '';
  }

  function scroller() {
    return document.scrollingElement || document.documentElement;
  }

  function atEnd() {
    var s = scroller();
    return s.scrollTop + window.innerHeight >= s.scrollHeight - 2;
  }

  /* ---------- theme ---------- */

  function systemPrefersDark() {
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  function effectiveDark() {
    if (store.settings.theme === 'dark') return true;
    if (store.settings.theme === 'light') return false;
    return systemPrefersDark();
  }

  function applyTheme() {
    var theme = store.settings.theme;
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.dataset.theme = theme;
    } else {
      document.documentElement.removeAttribute('data-theme');
    }

    var dark = effectiveDark();
    refs.theme.classList.toggle('is-dark', dark);
    refs.theme.setAttribute('aria-label', dark ? 'Aktifkan mode terang' : 'Aktifkan mode gelap');
    refs.theme.setAttribute('title', dark ? 'Mode terang' : 'Mode gelap');
  }

  function toggleTheme() {
    store.settings.theme = effectiveDark() ? 'light' : 'dark';
    applyTheme();
    saveNow();
  }

  /* ---------- library view ---------- */

  function renderLibrary() {
    var results = LIB.search(store.songs, ui.query);
    var total = store.songs.length;
    var page = LIB.paginate(results, ui.page, PER_PAGE);
    ui.page = page.page;

    refs.libraryCount.textContent = ui.query
      ? results.length + ' dari ' + total + ' lagu'
      : total + ' lagu';

    var frag = document.createDocumentFragment();
    for (var i = 0; i < page.items.length; i++) frag.appendChild(songRow(page.items[i]));
    refs.library.replaceChildren(frag);
    refs.library.hidden = page.items.length === 0;

    renderPagination(page);

    var empty = refs.libraryEmpty;
    empty.replaceChildren();
    empty.hidden = results.length > 0;

    if (results.length === 0) {
      if (total === 0) {
        var heading = make('p');
        heading.textContent = 'Belum ada lagu di pustaka.';
        var tip = make('p');
        tip.textContent = 'Tambahkan lirik pertama, lalu cari dengan judul, penyanyi, atau potongan lirik.';
        var add = make('button');
        add.type = 'button';
        add.textContent = 'Tambah lirik';
        add.addEventListener('click', createSong);
        empty.append(heading, tip, add);
      } else {
        var none = make('p');
        none.append(document.createTextNode('Tidak ada lagu yang cocok dengan '));
        var strong = make('strong');
        strong.textContent = '\u201c' + refs.search.value.trim() + '\u201d';
        none.append(strong, document.createTextNode('.'));
        var hint = make('p');
        hint.textContent = 'Coba kata lain, atau hapus pencarian untuk melihat semua lagu.';
        empty.append(none, hint);
      }
    }
  }

  function songRow(song) {
    var row = make('a', 'song-row');
    row.href = '#/song/' + encodeURIComponent(song.id);

    var main = make('div', 'song-main');
    var title = make('div', 'song-row-title');
    title.textContent = String(song.title || '').trim() || 'Tanpa judul';
    main.appendChild(title);

    var meta = [String(song.artist || '').trim(), snippet(song.text)].filter(Boolean).join(' \u00b7 ');
    if (meta) {
      var sub = make('div', 'song-row-sub');
      sub.textContent = meta;
      main.appendChild(sub);
    }

    var chev = make('span', 'chev');
    chev.setAttribute('aria-hidden', 'true');

    row.append(main, chev);
    return row;
  }

  /* ---------- pagination ---------- */

  // First page, last page and a window around the current one; an ellipsis
  // stands in for every gap so a 12-page library stays one row wide.
  function pageSlots(current, pages) {
    var slots = [];
    for (var n = 1; n <= pages; n++) {
      if (n === 1 || n === pages || Math.abs(n - current) <= 1) {
        slots.push(n);
      } else if (slots[slots.length - 1] !== '\u2026') {
        slots.push('\u2026');
      }
    }
    return slots;
  }

  function pageChevron(direction) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', direction === 'prev'
      ? 'M14.7 5.3a1 1 0 0 1 0 1.4L9.4 12l5.3 5.3a1 1 0 1 1-1.4 1.4l-6-6a1 1 0 0 1 0-1.4l6-6a1 1 0 0 1 1.4 0Z'
      : 'M9.3 5.3a1 1 0 0 0 0 1.4l5.3 5.3-5.3 5.3a1 1 0 1 0 1.4 1.4l6-6a1 1 0 0 0 0-1.4l-6-6a1 1 0 0 0-1.4 0Z');
    svg.appendChild(path);
    return svg;
  }

  function pageArrow(direction, target, disabled) {
    var btn = make('button', 'page-arrow');
    btn.type = 'button';
    btn.setAttribute('aria-label', direction === 'prev' ? 'Halaman sebelumnya' : 'Halaman berikutnya');
    btn.disabled = disabled;
    btn.appendChild(pageChevron(direction));
    btn.addEventListener('click', function () {
      if (!disabled) goToPage(target);
    });
    return btn;
  }

  function renderPagination(page) {
    var nav = refs.pagination;
    nav.replaceChildren();

    if (page.pages <= 1) {
      nav.hidden = true;
      return;
    }
    nav.hidden = false;

    var frag = document.createDocumentFragment();
    frag.appendChild(pageArrow('prev', page.page - 1, page.page <= 1));

    pageSlots(page.page, page.pages).forEach(function (slot) {
      if (slot === '\u2026') {
        var gap = make('span', 'page-gap');
        gap.textContent = '\u2026';
        gap.setAttribute('aria-hidden', 'true');
        frag.appendChild(gap);
        return;
      }

      var btn = make('button', 'page-btn');
      btn.type = 'button';
      btn.textContent = String(slot);
      btn.dataset.page = String(slot);
      btn.setAttribute('aria-label', 'Halaman ' + slot);
      if (slot === page.page) {
        btn.classList.add('is-current');
        btn.setAttribute('aria-current', 'page');
      }
      btn.addEventListener('click', function () { goToPage(slot); });
      frag.appendChild(btn);
    });

    frag.appendChild(pageArrow('next', page.page + 1, page.page >= page.pages));

    var summary = make('span', 'page-summary');
    summary.textContent = page.from + '\u2013' + page.to + ' dari ' + page.total;
    frag.appendChild(summary);

    nav.appendChild(frag);
  }

  function goToPage(page) {
    if (page === ui.page) return;
    var keepFocus = refs.pagination.contains(document.activeElement);

    ui.page = page;
    renderLibrary();
    window.scrollTo(0, 0);

    if (keepFocus) {
      var target = refs.pagination.querySelector('[data-page="' + ui.page + '"]');
      if (target) target.focus({ preventScroll: true });
    }
  }

  // The page a song sits on in the current ordering, so going back from a song
  // returns to the list it was opened from instead of the first page.
  function pageOfSong(id) {
    var order = LIB.search(store.songs, ui.query);
    for (var i = 0; i < order.length; i++) {
      if (order[i].id === id) return Math.floor(i / PER_PAGE) + 1;
    }
    return 1;
  }

  /* ---------- song view ---------- */

  /* ---------- reharm ---------- */

  var plan = null;
  var planAt = 0;

  function takeGroup(token) {
    var group = plan && plan.tokens[planAt] === token ? plan.groups[planAt] : null;
    planAt++;
    return group;
  }

  function fillChord(node, token) {
    var group = takeGroup(token);
    if (!group) { node.textContent = token; return; }
    group.forEach(function (item, i) {
      if (i) {
        var dash = make('span', 'chord-sep');
        dash.textContent = ' - ';
        node.appendChild(dash);
      }
      var part = make('span', item.tag ? 'chord-' + item.tag : '');
      part.textContent = item.chord;
      node.appendChild(part);
    });
  }

  function fillRow(row, text) {
    text.split(/(\s+)/).forEach(function (piece) {
      if (piece && CH.isChordToken(piece)) {
        var span = make('span');
        fillChord(span, piece);
        row.appendChild(span);
      } else if (piece) {
        row.appendChild(document.createTextNode(piece));
      }
    });
  }

  function reharmBar() {
    var bar = make('div', 'reharm-bar');
    var level = make('button', 'reharm-key');
    level.type = 'button';
    level.textContent = 'Level ' + plan.level + ' \u00b7 ' + plan.levelName;
    level.title = 'Ketuk untuk ganti level: 1 Warna, 2 Substitusi (jumlah akor tetap), 3 + ii\u2013V, 4 Jazz penuh';
    level.addEventListener('click', function () {
      ui.reharmLevel = plan.level % 4 + 1;
      try { localStorage.setItem('lirik:reharmLevel', String(ui.reharmLevel)); } catch (e) {}
      buildReader(false);
    });
    var key = make('button', 'reharm-key');
    key.type = 'button';
    key.textContent = 'Kunci ' + plan.keyPath.join(' \u2192 ') + (ui.reharmKey === null ? ' \u00b7 otomatis' : '');
    key.title = 'Ketuk untuk geser kunci satu semitone';
    key.addEventListener('click', function () {
      ui.reharmKey = ((ui.reharmKey === null ? plan.key : ui.reharmKey) + 1) % 12;
      buildReader(false);
    });
    bar.append(level, key);
    if (ui.reharmKey !== null) {
      var auto = make('button', 'reharm-auto');
      auto.type = 'button';
      auto.textContent = 'Otomatis';
      auto.addEventListener('click', function () {
        ui.reharmKey = null;
        buildReader(false);
      });
      bar.appendChild(auto);
    }
    return bar;
  }

  var NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function noteIndex(name) {
    var m = /^([A-G])([#b]?)/.exec(String(name || '').trim());
    return m ? (NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + 12) % 12 : null;
  }

  /* Shape key the chart's chords are written in: "from" in mykey.js, else the header's
     Key minus its Capo (charts give Key as the sounding key, e.g. "Key: E Capo: 2nd fret" = D shapes). */
  function chartShape(mk, text) {
    if (mk.from) return noteIndex(mk.from);
    var head = String(text || '').slice(0, 400);
    var key = noteIndex((/\bKey:\s*([A-G][#b]?)/i.exec(head) || [])[1]);
    var capo = Number((/\bCapo:\s*(\d+)/i.exec(head) || [])[1]) || 0;
    return key === null ? null : key - capo;
  }

  /* Rei's Key for a song: { capo, key, shift } from mykey.js, or null when the song has
     no entry or its chart key is unknown (then it stays in Original).
     shortcut: compares roots only, so key and chart key must share major/minor. */
  function myKeyOf(song) {
    var mk = song && (window.LirikMyKey || {})[song.id];
    if (!mk || noteIndex(mk.key) === null) return null;
    var from = chartShape(mk, song.text);
    if (from === null) return null;
    return { capo: Number(mk.capo) || 0, key: String(mk.key), shift: noteIndex(mk.key) - from };
  }

  function defaultMode(song) {
    if (!String(song.text || '').trim()) return 'edit';
    return myKeyOf(song) ? 'mykey' : 'read';
  }

  /* Leading "Title - Artist" / "Title Chords by Artist" and Tuning/Key/Capo lines
     are song info, not lyrics: show them in the header instead of the reader. */
  function splitInfo(text, title) {
    var lines = String(text || '').split('\n');
    var info = [];
    var name = String(title || '').trim().toLowerCase();
    var seen = false;
    for (var i = 0; i < lines.length; i++) {
      var t = lines[i].trim();
      if (!t) continue;
      if (/^(tuning|key|capo)\s*:/i.test(t)) { info.push(t); seen = true; continue; }
      if (name && t.toLowerCase().indexOf(name) === 0 && /\s-\s|\bchords\b|\bby\b/i.test(t)) { seen = true; continue; }
      break;
    }
    if (i >= lines.length) return { info: [], rest: text };
    var parts = info.join(' ').split(/\s*(?=\b(?:Tuning|Key|Capo)\s*:)/i).filter(Boolean);
    return { info: parts, rest: seen ? lines.slice(i).join('\n') : text };
  }

  function buildReader(animate) {
    var song = currentSong();
    var text = song ? song.text : '';
    /* Lirik yang dibalik (cowok ke cewek) hanya tampil di mode Rei's Key. */
    if (song && ui.mode === 'mykey' && window.LirikPrio && window.LirikPrio[song.id]) {
      window.LirikPrio[song.id].forEach(function (p) { text = text.split(p[0]).join(p[1]); });
    }
    var split = splitInfo(text, song && song.title);
    var source = split.rest;
    var mine = ui.mode === 'mykey' ? myKeyOf(song) : null;
    var info = split.info.map(function (part) { return { text: part }; });
    if (mine) {
      info = info.filter(function (part) { return !/^(key|capo)\s*:/i.test(part.text); });
      info.push({ text: 'Key: ' + mine.key, mine: true });
      info.push({ text: 'Capo: ' + (mine.capo ? 'fret ' + mine.capo : 'tanpa capo'), mine: true });
    }
    refs.songInfo.textContent = '';
    info.forEach(function (part) {
      var item = make('span', part.mine ? 'is-mine' : '');
      item.textContent = part.text;
      refs.songInfo.appendChild(item);
    });
    refs.songInfo.hidden = !info.length;
    var transposed = CH.transpose(source, mine ? mine.shift : ui.semitones);
    var frag = document.createDocumentFragment();

    plan = null;
    planAt = 0;
    if (ui.mode === 'reharm' && transposed.trim()) {
      var found = RH.collectSections(transposed, CH);
      var tokens = found.tokens;
      var result = RH.reharmonize(tokens, { key: ui.reharmKey, level: ui.reharmLevel, sections: found.sections });
      plan = { tokens: tokens, groups: result.groups, key: result.key, keyName: result.keyName, keyPath: result.keyPath, level: result.level, levelName: result.levelName };
    }

    if (!transposed.trim()) {
      var empty = make('div', 'empty');
      var heading = make('h2');
      heading.textContent = 'Lirik ini masih kosong';
      var copy = make('p');
      copy.textContent = 'Tulis atau tempel lirik beserta akornya di Editor. Akor bisa di baris sendiri atau di dalam kurung siku, seperti [Am]Halo.';
      var write = make('button');
      write.type = 'button';
      write.textContent = 'Tulis di Editor';
      write.addEventListener('click', function () { setMode('edit', { focus: true }); });
      empty.append(heading, copy, write);
      frag.appendChild(empty);
    } else {
      if (plan) frag.appendChild(reharmBar());
      var lines = transposed.split('\n');

      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].replace(/\r$/, '');

        if (!line.trim()) {
          frag.appendChild(make('div', 'gap'));
          continue;
        }

        var section = /^\s*\[([^\[\]]+)\]\s*$/.exec(line);
        if (section && !CH.isChordToken(section[1])) {
          var label = make('div', 'section');
          label.textContent = section[1];
          frag.appendChild(label);
          continue;
        }

        if (CH.isChordLine(line)) {
          var row = make('div', 'chord-row');
          var rowText = line.replace(/\[([^\[\]]*)\]/g, '$1');
          if (plan) fillRow(row, rowText); else row.textContent = rowText;
          frag.appendChild(row);
          continue;
        }

        /* Chords sit above the syllable they belong to: every [Chord] marker
           opens a column whose top row is the chord and whose bottom row is
           the lyric that follows it, so the chord never runs inline. */
        var textLine = make('div', 'line');
        var lyric = null;

        var openColumn = function (chordText) {
          var box = make('div', 'phrase');
          var chord = make('div', 'chord');
          if (plan && chordText) fillChord(chord, chordText); else chord.textContent = chordText || '';
          lyric = make('div', 'phrase-lyric');
          box.append(chord, lyric);
          textLine.appendChild(box);
        };

        /* pre-wrap drops a space that lands at the end of a line, which would
           weld the next column's word onto this one. A no-break space keeps
           the gap and its exact width. */
        var glueEdgeSpaces = function (text) {
          return text.replace(/^ /, '\u00a0').replace(/ $/, '\u00a0');
        };

        var put = function (node) {
          if (!lyric) openColumn('');
          lyric.appendChild(node);
        };

        var parts = line.split(/(\[[^\[\]]*\])/g);
        for (var p = 0; p < parts.length; p++) {
          var part = parts[p];
          if (!part) continue;
          if (/^\[[^\[\]]*\]$/.test(part)) {
            var inner = part.slice(1, -1).trim();
            if (CH.isChordToken(inner)) {
              openColumn(inner);
            } else if (inner) {
              var marker = make('span', 'marker');
              marker.textContent = inner;
              put(marker);
            }
          } else {
            put(document.createTextNode(glueEdgeSpaces(part)));
          }
        }
        frag.appendChild(textLine);
      }

      var hint = make('div', 'hint');
      hint.textContent = 'Spasi untuk mulai atau jeda \u00b7 klik angka transposisi untuk reset';
      frag.appendChild(hint);
    }

    refs.reader.replaceChildren(frag);

    if (animate) {
      refs.reader.classList.remove('is-entering');
      void refs.reader.offsetWidth;
      refs.reader.classList.add('is-entering');
    }
  }

  function syncTranspose() {
    var text = formatSemitones(ui.semitones);
    refs.tpValue.textContent = text;
    refs.tpValue.setAttribute(
      'aria-label',
      'Transposisi ' + (ui.semitones === 0 ? 'nol' : text) + ' semitone. Klik untuk reset.'
    );
  }

  /* ---------- next / previous ---------- */

  // Same order the reader sees on the home page, so paging matches the list.
  function navOrder() {
    var ordered = LIB.search(store.songs, ui.query);
    var current = currentSong();
    if (current && !ordered.some(function (song) { return song.id === current.id; })) {
      ordered = LIB.search(store.songs, '');
    }
    return ordered;
  }

  function renderSongNav() {
    var song = currentSong();
    var order = song ? navOrder() : [];
    var index = -1;

    for (var i = 0; i < order.length; i++) {
      if (order[i].id === song.id) { index = i; break; }
    }

    var multi = index !== -1 && order.length > 1;
    refs.nav.hidden = !multi;
    if (!multi) return;

    var prev = order[index - 1];
    var next = order[index + 1];
    var songLabel = function (item) {
      return String(item.title || '').trim() || 'Tanpa judul';
    };

    refs.navPrev.hidden = !prev;
    refs.navNext.hidden = !next;
    refs.navRandom.hidden = !multi;

    if (prev) {
      refs.navPrev.href = '#/song/' + encodeURIComponent(prev.id);
      refs.navPrev.setAttribute('aria-label', 'Lagu sebelumnya: ' + songLabel(prev));
      refs.navPrev.title = songLabel(prev);
    }
    if (next) {
      refs.navNext.href = '#/song/' + encodeURIComponent(next.id);
      refs.navNext.setAttribute('aria-label', 'Lagu berikutnya: ' + songLabel(next));
      refs.navNext.title = songLabel(next);
    }

    refs.navCount.textContent = (index + 1) + '/' + order.length;
  }

  function setSemitones(next) {
    var clamped = clampSemitones(next);
    if (ui.mode === 'mykey' || clamped === ui.semitones) return;

    ui.semitones = clamped;
    var song = currentSong();
    if (song) song.semitones = clamped;

    syncTranspose();
    if (ui.mode !== 'edit') buildReader(false);
    persist();
  }

  function setMode(mode, options) {
    var opts = options || {};
    var readMode = mode !== 'edit';
    var song = currentSong();
    if (!song) return;

    ui.mode = mode;
    document.body.dataset.mode = mode;
    refs.segmented.dataset.mode = mode;
    refs.tabRead.setAttribute('aria-selected', String(mode === 'read'));
    refs.tabReharm.setAttribute('aria-selected', String(mode === 'reharm'));
    refs.tabMine.setAttribute('aria-selected', String(mode === 'mykey'));
    refs.tabEdit.setAttribute('aria-selected', String(!readMode));
    refs.tabRead.tabIndex = mode === 'read' ? 0 : -1;
    refs.tabReharm.tabIndex = mode === 'reharm' ? 0 : -1;
    refs.tabMine.tabIndex = mode === 'mykey' ? 0 : -1;
    refs.tabEdit.tabIndex = readMode ? -1 : 0;
    refs.reader.hidden = !readMode;
    refs.editor.hidden = readMode;
    refs.deleteSong.hidden = readMode;
    resetDelete();

    if (readMode) {
      buildReader(opts.animate !== false);
    } else {
      refs.editor.value = song.text;
      if (opts.focus) refs.editor.focus({ preventScroll: true });
    }

    setPlaying(false);
  }

  function setChordless(next) {
    store.settings.chordless = !!next;
    document.body.dataset.chordless = store.settings.chordless ? 'true' : 'false';
    refs.chordless.setAttribute('aria-pressed', String(store.settings.chordless));
    if (ui.view === 'song' && ui.mode !== 'edit') buildReader(false);
    persist();
  }

  function setSpeed(value) {
    store.settings.speed = clampSpeed(value);
    var level = speedLevel();
    refs.spValue.textContent = String(level);
    refs.spValue.setAttribute('aria-label',
      'Kecepatan gulir level ' + level + ', ketuk untuk reset ke ' + SPEED_DEFAULT);
    refs.spDown.disabled = level <= 0;
    refs.spUp.disabled = level >= SPEED_LEVELS;
    persist();
  }

  function nudgeSpeed(delta) {
    setSpeed(store.settings.speed + delta * SPEED_STEP);
  }

  /* Satu ketuk = satu level; tahan = ulang otomatis (400 ms, lalu tiap 100 ms).
     Klik dari keyboard (detail 0) tetap dilayani lewat event click. */
  function bindSpeedButton(button, delta) {
    var holdTimer = 0;
    var repeatTimer = 0;
    var held = false;

    function tick() {
      var before = store.settings.speed;
      nudgeSpeed(delta);
      if (store.settings.speed === before) stop();
    }

    function stop() {
      held = false;
      clearTimeout(holdTimer);
      clearInterval(repeatTimer);
      holdTimer = 0;
      repeatTimer = 0;
    }

    button.addEventListener('pointerdown', function (event) {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      stop();
      held = true;
      tick();
      if (!held) return;
      holdTimer = setTimeout(function () {
        repeatTimer = setInterval(tick, 100);
      }, 400);
    });
    button.addEventListener('pointerup', stop);
    button.addEventListener('pointercancel', stop);
    button.addEventListener('pointerleave', stop);
    window.addEventListener('pointerup', stop);
    button.addEventListener('click', function (event) {
      if (event.detail === 0) nudgeSpeed(delta);
    });
  }

  function clearSearch() {
    ui.query = '';
    ui.page = 1;
    refs.search.value = '';
    refs.searchClear.hidden = true;
  }

  function createSong() {
    clearSearch();
    var song = {
      id: uid(),
      title: '',
      artist: '',
      text: '',
      video: '',
      semitones: 0,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    store.songs.unshift(song);
    saveNow();

    if (location.hash === '#/song/' + encodeURIComponent(song.id)) {
      openSong(song.id);
    } else {
      location.hash = '#/song/' + encodeURIComponent(song.id);
    }
  }

  function openSong(id) {
    var song = findSong(id);
    if (!song) {
      location.hash = '#/';
      return;
    }

    ui.songId = id;
    ui.semitones = clampSemitones(song.semitones);
    ui.reharmKey = null;
    ui.mode = defaultMode(song);
    refs.tabMine.disabled = !myKeyOf(song);
    refs.tabMine.title = refs.tabMine.disabled ? 'Kunci Rei untuk lagu ini belum ada' : '';
    ui.page = pageOfSong(id);

    refs.title.value = song.title || '';
    refs.artist.value = song.artist || '';
    refs.video.value = song.video || '';
    refs.editor.value = song.text || '';
    syncTranspose();
    renderSongNav();
    renderVideo();

    showView('song');
    setMode(ui.mode, { animate: false, focus: ui.mode === 'edit' });
  }

  function showView(name) {
    ui.view = name;
    document.body.dataset.view = name;
    refs.home.hidden = name !== 'home';
    refs.song.hidden = name !== 'song';
    refs.back.hidden = name === 'home';

    if (name !== 'song') setPlaying(false);
    window.scrollTo(0, 0);

    var section = name === 'home' ? refs.home : refs.song;
    section.classList.remove('is-entering');
    void section.offsetWidth;
    section.classList.add('is-entering');
  }

  function pruneEmptySong() {
    var song = currentSong();
    if (!song) return;
    ui.songId = null;
    if (!String(song.title || '').trim() && !String(song.text || '').trim()) {
      store.songs = store.songs.filter(function (item) { return item.id !== song.id; });
      saveNow();
    }
  }

  function route() {
    var hash = location.hash || '#/';
    var match = /^#\/song\/([^/?#]+)$/.exec(hash);

    if (match) {
      var id = decodeURIComponent(match[1]);
      if (id !== ui.songId) pruneEmptySong();
      if (findSong(id)) {
        openSong(id);
      } else {
        location.hash = '#/';
      }
      return;
    }

    pruneEmptySong();
    ui.songId = null;
    renderLibrary();
    showView('home');
  }

  /* ---------- autoscroll ---------- */

  function setPlaying(next) {
    var song = currentSong();
    if (next && ui.view !== 'song') return;
    if (next && (!song || !String(song.text || '').trim())) return;
    if (next && atEnd()) scroller().scrollTop = 0;

    playing = next;
    refs.play.setAttribute('aria-pressed', String(next));
    refs.play.setAttribute('aria-label', next ? 'Jeda gulir otomatis' : 'Mulai gulir otomatis');

    cancelAnimationFrame(rafId);
    lastTs = 0;
    carry = 0;

    if (next) {
      document.body.classList.add('is-scrolling');
      rafId = requestAnimationFrame(tick);
    } else {
      document.body.classList.remove('is-scrolling');
    }
  }

  function tick(ts) {
    if (!playing) return;
    if (!lastTs) lastTs = ts;

    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;

    if (store.settings.speed > 0) {
      carry += store.settings.speed * dt;
      var step = Math.floor(carry);
      if (step > 0) {
        carry -= step;
        var s = scroller();
        s.scrollTop = s.scrollTop + step;
        if (atEnd()) {
          setPlaying(false);
          return;
        }
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  /* ---------- delete ---------- */

  function resetDelete() {
    clearTimeout(deleteTimer);
    deleteTimer = 0;
    refs.deleteSong.dataset.armed = 'false';
    refs.deleteSong.textContent = 'Hapus lagu';
  }

  /* ---------- events ---------- */

  refs.search.addEventListener('input', function () {
    ui.query = refs.search.value;
    ui.page = 1;
    refs.searchClear.hidden = !ui.query;
    renderLibrary();
  });

  refs.searchClear.addEventListener('click', function () {
    clearSearch();
    renderLibrary();
    refs.search.focus();
  });

  refs.newSong.addEventListener('click', createSong);

  /* ---------- import ---------- */

  function openImport() {
    refs.importText.value = '';
    refs.importHint.textContent = '';
    refs.importHint.classList.remove('is-error');
    refs.importDialog.showModal();
    refs.importText.focus();
  }

  function importSongs() {
    var parsed = LIB.parseBulk(refs.importText.value);
    if (!parsed.length) {
      refs.importHint.textContent = 'Belum ada teks untuk diimpor. Awali tiap lagu dengan ## Judul.';
      refs.importHint.classList.add('is-error');
      return;
    }

    var now = Date.now();
    var added = parsed.map(function (item, index) {
      return {
        id: uid(),
        title: item.title,
        artist: item.artist,
        text: item.text,
        semitones: 0,
        createdAt: now,
        updatedAt: now - index
      };
    });

    store.songs = added.concat(store.songs);
    clearSearch();
    saveNow();
    refs.importDialog.close();
    renderLibrary();

    refs.libraryCount.textContent = added.length + ' lagu diimpor \u00b7 ' + store.songs.length + ' lagu';
  }

  refs.importSongs.addEventListener('click', openImport);
  refs.importCancel.addEventListener('click', function () { refs.importDialog.close(); });
  refs.importRun.addEventListener('click', importSongs);
  refs.importDialog.addEventListener('click', function (event) {
    if (event.target === refs.importDialog) refs.importDialog.close();
  });

  refs.back.addEventListener('click', function () { location.hash = '#/'; });

  refs.theme.addEventListener('click', toggleTheme);

  refs.dockHide.addEventListener('click', function () {
    document.body.dataset.dock = 'hidden';
    try { localStorage.setItem('lirik:dockHidden', '1'); } catch (e) {}
  });
  refs.dockRestore.addEventListener('click', function () {
    delete document.body.dataset.dock;
    try { localStorage.removeItem('lirik:dockHidden'); } catch (e) {}
  });

  /* ---------- Draggable + resizable dock ---------- */

  var dock = document.querySelector('.dock');
  var DOCK_POS_KEY = 'lirik:dockPos';
  var DOCK_SCALE_KEY = 'lirik:dockScale';

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function applyScale(s) {
    s = clamp(s, 0.6, 1.6);
    dock.style.setProperty('--dock-scale', s);
    try { localStorage.setItem(DOCK_SCALE_KEY, String(s)); } catch (e) {}
  }

  // Restore persisted position/scale.
  (function restoreDockGeom() {
    try {
      var pos = localStorage.getItem(DOCK_POS_KEY);
      if (pos) {
        var p = pos.split(',');
        var x = parseFloat(p[0]), y = parseFloat(p[1]);
        if (isFinite(x) && isFinite(y)) {
          dock.style.right = 'auto';
          dock.style.bottom = 'auto';
          dock.style.left = x + 'px';
          dock.style.top = y + 'px';
        }
      }
      var sc = localStorage.getItem(DOCK_SCALE_KEY);
      if (sc) {
        var s = parseFloat(sc);
        if (isFinite(s)) applyScaleNoPersist(s);
      }
    } catch (e) {}
  })();

  function applyScaleNoPersist(s) {
    s = clamp(s, 0.6, 1.6);
    dock.style.setProperty('--dock-scale', s);
  }

  // --- Drag ---
  var dragging = false, dragMoved = false;
  var dragStartX = 0, dragStartY = 0, dragStartLeft = 0, dragStartTop = 0;

  function pointerPos(e) {
    if (e.touches && e.touches.length) return { x: e.touches[0].clientX, y: e.touches[0].clientY };
    return { x: e.clientX, y: e.clientY };
  }

  function isInteractive(target) {
    return !!(target && target.closest && target.closest('button, a, input, textarea, select, [role="button"]'));
  }

  function onDragStart(e) {
    if (isInteractive(e.target)) return;
    if (e.target === refs.dockResize) return;
    var p = pointerPos(e);
    var rect = dock.getBoundingClientRect();
    dragging = true;
    dragMoved = false;
    dragStartX = p.x;
    dragStartY = p.y;
    dragStartLeft = parseFloat(dock.style.left) || rect.left;
    dragStartTop = parseFloat(dock.style.top) || rect.top;
    dock.style.cursor = 'grabbing';
    e.preventDefault();
  }

  function onDragMove(e) {
    if (!dragging) return;
    // Convert from CSS right/bottom to left/top on first real move.
    if (dock.style.right !== 'auto') {
      var r0 = dock.getBoundingClientRect();
      dock.style.left = r0.left + 'px';
      dock.style.top = r0.top + 'px';
      dock.style.right = 'auto';
      dock.style.bottom = 'auto';
      dragStartLeft = r0.left;
      dragStartTop = r0.top;
    }
    var p = pointerPos(e);
    var dx = p.x - dragStartX;
    var dy = p.y - dragStartY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) dragMoved = true;
    var rect = dock.getBoundingClientRect();
    var w = rect.width, h = rect.height;
    var nx = clamp(dragStartLeft + dx, 0, window.innerWidth - w);
    var ny = clamp(dragStartTop + dy, 0, window.innerHeight - h);
    dock.style.left = nx + 'px';
    dock.style.top = ny + 'px';
  }

  function onDragEnd() {
    if (!dragging) return;
    dragging = false;
    dock.style.cursor = '';
    if (dragMoved) {
      try { localStorage.setItem(DOCK_POS_KEY, (parseFloat(dock.style.left)) + ',' + (parseFloat(dock.style.top))); } catch (e) {}
    }
  }

  dock.addEventListener('mousedown', onDragStart);
  dock.addEventListener('touchstart', onDragStart, { passive: false });
  window.addEventListener('mousemove', onDragMove);
  window.addEventListener('touchmove', onDragMove, { passive: false });
  window.addEventListener('mouseup', onDragEnd);
  window.addEventListener('touchend', onDragEnd);

  // Prevent click-through after a drag.
  dock.addEventListener('click', function (e) {
    if (dragMoved) { e.stopPropagation(); e.preventDefault(); dragMoved = false; }
  }, true);

  // --- Resize ---
  var resizing = false;
  var resizeStartX = 0, resizeStartY = 0, resizeStartScale = 1;

  function onResizeStart(e) {
    e.stopPropagation();
    e.preventDefault();
    var p = pointerPos(e);
    resizing = true;
    dock.classList.add('is-resizing');
    resizeStartX = p.x;
    resizeStartY = p.y;
    var sc = parseFloat(localStorage.getItem(DOCK_SCALE_KEY));
    resizeStartScale = isFinite(sc) ? sc : 1;
    // read current transform scale
    var v = dock.style.getPropertyValue('--dock-scale');
    if (v) resizeStartScale = parseFloat(v);
    if (!isFinite(resizeStartScale)) resizeStartScale = 1;
  }

  function onResizeMove(e) {
    if (!resizing) return;
    var p = pointerPos(e);
    var dx = p.x - resizeStartX;
    var dy = p.y - resizeStartY;
    var delta = (dx + dy) / 2;
    var newScale = resizeStartScale + delta / 120;
    applyScale(newScale);
  }

  function onResizeEnd() { resizing = false; dock.classList.remove('is-resizing'); }

  refs.dockResize.addEventListener('mousedown', onResizeStart);
  refs.dockResize.addEventListener('touchstart', onResizeStart, { passive: false });
  window.addEventListener('mousemove', onResizeMove);
  window.addEventListener('touchmove', onResizeMove, { passive: false });
  window.addEventListener('mouseup', onResizeEnd);
  window.addEventListener('touchend', onResizeEnd);

  // Double-click dock background to reset position + scale.
  dock.addEventListener('dblclick', function (e) {
    if (isInteractive(e.target)) return;
    try {
      localStorage.removeItem(DOCK_POS_KEY);
      localStorage.removeItem(DOCK_SCALE_KEY);
    } catch (er) {}
    dock.style.left = '';
    dock.style.top = '';
    dock.style.right = '';
    dock.style.bottom = '';
    dock.style.removeProperty('--dock-scale');
    // restore CSS defaults
    dock.style.right = 'calc(18px + env(safe-area-inset-right, 0px))';
    dock.style.bottom = 'calc(18px + env(safe-area-inset-bottom))';
  });

  refs.navRandom.addEventListener('click', function () {
    var order = navOrder();
    var song = currentSong();
    if (!song || order.length < 2) return;
    var key = order.map(function (s) { return s.id; }).join('\u0001');
    if (randomRemaining === null || randomOrderKey !== key) {
      randomRemaining = order.map(function (s) { return s.id; });
      randomOrderKey = key;
    }
    var curId = song.id;
    randomRemaining = randomRemaining.filter(function (id) { return id !== curId; });
    if (randomRemaining.length === 0) {
      randomRemaining = order.map(function (s) { return s.id; }).filter(function (id) { return id !== curId; });
    }
    var ri = Math.floor(Math.random() * randomRemaining.length);
    var pickId = randomRemaining[ri];
    randomRemaining.splice(ri, 1);
    location.hash = '#/song/' + encodeURIComponent(pickId);
  });

  /* ---------- radio: auto-play random songs that have a YouTube video ---------- */

  var radioRefs = {
    box: document.getElementById('radio'),
    toggle: document.getElementById('radio-toggle'),
    prev: document.getElementById('radio-prev'),
    next: document.getElementById('radio-next')
  };

  function radioGo(id) {
    location.hash = '#/song/' + encodeURIComponent(id);
    if (id !== ui.songId) return;
    var iframe = refs.videoFrame.querySelector('iframe');
    if (iframe) delete iframe.dataset.ended;
    videoCommand('playVideo');
  }

  function radioRender() {
    radioRefs.box.classList.toggle('is-on', radio.on);
    radioRefs.toggle.setAttribute('aria-pressed', String(radio.on));
    radioRefs.toggle.setAttribute('aria-label', radio.on ? 'Hentikan putar otomatis' : 'Putar lagu otomatis');
    radioRefs.prev.hidden = radioRefs.next.hidden = !radio.on;
    radioRefs.prev.disabled = radio.pos <= 0;
  }

  function radioNext() {
    if (radio.pos < radio.history.length - 1) return radioGo(radio.history[++radio.pos]);
    var pool = store.songs.filter(function (s) { return youtubeId(s.video); });
    if (!pool.length) return;
    // Avoid repeats until every song with a video has played once.
    var fresh = pool.filter(function (s) { return radio.history.indexOf(s.id) === -1; });
    if (!fresh.length) {
      radio.history = radio.history.slice(-1);
      fresh = pool.filter(function (s) { return s.id !== radio.history[0]; });
      if (!fresh.length) fresh = pool;
    }
    var pick = fresh[Math.floor(Math.random() * fresh.length)].id;
    radio.history.push(pick);
    radio.pos = radio.history.length - 1;
    radioRender();
    radioGo(pick);
  }

  radioRefs.toggle.addEventListener('click', function () {
    radio.on = !radio.on;
    if (!radio.on) { videoCommand('pauseVideo'); return radioRender(); }
    var song = currentSong();
    if (song && youtubeId(song.video)) {
      radio.history = [song.id];
      radio.pos = 0;
      radioRender();
      return videoCommand('playVideo');
    }
    radio.history = [];
    radio.pos = -1;
    radioNext();
  });
  radioRefs.next.addEventListener('click', radioNext);
  radioRefs.prev.addEventListener('click', function () {
    if (radio.pos <= 0) return;
    radioGo(radio.history[--radio.pos]);
    radioRender();
  });

  window.addEventListener('message', function (event) {
    if (!radio.on || !/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(event.origin)) return;
    var iframe = refs.videoFrame && refs.videoFrame.querySelector('iframe');
    if (!iframe || event.source !== iframe.contentWindow) return;
    var data;
    try { data = JSON.parse(event.data); } catch (e) { return; }
    var state = data.event === 'onStateChange' ? data.info
      : data.event === 'infoDelivery' && data.info ? data.info.playerState : null;
    // 0 = ended; onError = video blocked from embedding or removed, so skip it.
    // The player reports "ended" more than once; advance only on the first.
    if ((state === 0 || data.event === 'onError') && !iframe.dataset.ended) {
      iframe.dataset.ended = '1';
      radioNext();
    }
  });

  radioRender();

  refs.chordless.addEventListener('click', function () {
    setChordless(!store.settings.chordless);
  });

  refs.tabRead.addEventListener('click', function () { setMode('read'); });
  refs.tabReharm.addEventListener('click', function () { setMode('reharm'); });
  refs.tabMine.addEventListener('click', function () { setMode('mykey'); });
  refs.tabEdit.addEventListener('click', function () {
    setMode('edit', { focus: true });
  });

  refs.title.addEventListener('input', function () {
    var song = currentSong();
    if (!song) return;
    song.title = refs.title.value;
    song.updatedAt = Date.now();
    renderSongNav();
    persist();
  });

  refs.artist.addEventListener('input', function () {
    var song = currentSong();
    if (!song) return;
    song.artist = refs.artist.value;
    song.updatedAt = Date.now();
    persist();
  });

  refs.video.addEventListener('input', function () {
    var song = currentSong();
    if (!song) return;
    song.video = refs.video.value;
    song.updatedAt = Date.now();
    renderVideo();
    persist();
  });

  function setVideoMinimized(next) {
    ui.videoMinimized = !!next;
    try { localStorage.setItem('lirik:videoMinimized', ui.videoMinimized ? '1' : '0'); } catch (e) {}
    renderVideo();
  }

  if (refs.videoMinimize) {
    refs.videoMinimize.addEventListener('click', function () {
      setVideoMinimized(true);
    });
  }
  if (refs.videoPill) {
    refs.videoPill.addEventListener('click', function () {
      setVideoMinimized(false);
    });
  }

  refs.editor.addEventListener('input', function () {
    var song = currentSong();
    if (!song) return;
    song.text = refs.editor.value;
    song.updatedAt = Date.now();
    persist();
  });

  refs.deleteSong.addEventListener('click', function () {
    var song = currentSong();
    if (!song) return;

    if (refs.deleteSong.dataset.armed === 'true') {
      store.songs = store.songs.filter(function (item) { return item.id !== song.id; });
      ui.songId = null;
      clearSearch();
      saveNow();
      resetDelete();
      location.hash = '#/';
      return;
    }

    refs.deleteSong.dataset.armed = 'true';
    refs.deleteSong.textContent = 'Ketuk lagi untuk menghapus';
    deleteTimer = setTimeout(resetDelete, 4000);
  });

  refs.play.addEventListener('click', function () { setPlaying(!playing); });

  bindSpeedButton(refs.spDown, -1);
  bindSpeedButton(refs.spUp, 1);
  refs.spValue.addEventListener('click', function () { setSpeed(SPEED_DEFAULT * SPEED_STEP); });

  refs.tpDown.addEventListener('click', function () { setSemitones(ui.semitones - 1); });
  refs.tpUp.addEventListener('click', function () { setSemitones(ui.semitones + 1); });
  refs.tpValue.addEventListener('click', function () {
    if (ui.semitones === 0) return;
    var song = currentSong();
    ui.semitones = 0;
    if (song) song.semitones = 0;
    syncTranspose();
    if (ui.mode !== 'edit') buildReader(false);
    persist();
  });

  document.addEventListener('keydown', function (event) {
    var target = event.target;
    if (target && target.closest && target.closest('input, textarea, select, [contenteditable="true"]')) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    if (ui.view !== 'song') return;

    if (ui.mode === 'edit' && event.key === 'Escape') {
      event.preventDefault();
      var back = defaultMode(currentSong());
      setMode(back === 'edit' ? 'read' : back);
      return;
    }
    if (ui.mode === 'edit') return;

    if (event.code === 'Space') {
      event.preventDefault();
      setPlaying(!playing);
      return;
    }
    if (event.key === '+' || event.key === '=') {
      event.preventDefault();
      setSemitones(ui.semitones + 1);
      return;
    }
    if (event.key === '-') {
      event.preventDefault();
      setSemitones(ui.semitones - 1);
      return;
    }
    if (event.key === '[') {
      event.preventDefault();
      nudgeSpeed(-1);
      return;
    }
    if (event.key === ']') {
      event.preventDefault();
      nudgeSpeed(1);
    }
  });

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) return;
    if (playing) setPlaying(false);
    saveNow();
  });

  window.addEventListener('pagehide', saveNow);
  window.addEventListener('hashchange', route);
  // iOS Safari only applies :active (press feedback) when a touch listener exists.
  document.addEventListener('touchstart', function () {}, { passive: true });

  if (window.matchMedia) {
    var scheme = window.matchMedia('(prefers-color-scheme: dark)');
    var onSchemeChange = function () {
      if (!store.settings.theme) applyTheme();
    };
    if (scheme.addEventListener) scheme.addEventListener('change', onSchemeChange);
    else if (scheme.addListener) scheme.addListener(onSchemeChange);
  }

  /* ---------- init ---------- */

  loadStore();
  try { if (localStorage.getItem('lirik:dockHidden') === '1') document.body.dataset.dock = 'hidden'; } catch (e) {}
  applyTheme();
  setSpeed(store.settings.speed);
  setChordless(store.settings.chordless);
  route();
})();

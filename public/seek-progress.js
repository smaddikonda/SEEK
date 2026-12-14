// Checklist progress, saved only in this browser (localStorage). No account, no network calls
// except reading the build-time manifest of checklist items used for track progress bars.
(function () {
  'use strict';

  var KEY = 'seek:progress:v1';
  var MANIFEST_URL = '/seek-progress-manifest.json';

  function normalize(text) {
    return (text || '').normalize('NFC').replace(/\s+/g, ' ').trim();
  }

  // FNV-1a, 32-bit. The build uses the same function to create the manifest.
  function hash(text) {
    var h = 0x811c9dc5;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(36);
  }

  function currentPath() {
    var p = location.pathname;
    return p.charAt(p.length - 1) === '/' ? p : p + '/';
  }

  function load() {
    try {
      var data = JSON.parse(localStorage.getItem(KEY) || '{}');
      return data && data.items && typeof data.items === 'object' ? data.items : {};
    } catch (e) {
      return {};
    }
  }

  function save(items) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ version: 1, items: items }));
      return true;
    } catch (e) {
      return false;
    }
  }

  var listeners = [];
  function notify() {
    listeners.forEach(function (fn) { fn(); });
  }

  // ---- Tickable checklists on topic pages -------------------------------------------------
  function initChecklists() {
    var path = currentPath();
    var rows = document.querySelectorAll('.sl-markdown-content li.task-list-item');
    if (!rows.length) return;

    rows.forEach(function (li) {
      var input = li.querySelector('input[type="checkbox"]');
      if (!input) return;
      var text = normalize(li.textContent);
      var id = hash(text);

      input.disabled = false;
      input.setAttribute('aria-label', text);
      input.checked = (load()[path] || []).indexOf(id) !== -1;
      li.classList.toggle('is-done', input.checked);

      input.addEventListener('change', function () {
        var items = load();
        var list = (items[path] || []).filter(function (x) { return x !== id; });
        if (input.checked) list.push(id);
        if (list.length) items[path] = list; else delete items[path];
        save(items);
        li.classList.toggle('is-done', input.checked);
        notify();
      });

      // A larger click target: clicking the item text toggles it, but links still work.
      li.addEventListener('click', function (event) {
        var el = event.target;
        if (el === input || (el.closest && el.closest('a, button, input'))) return;
        input.click();
      });
    });

    initKnowCards();
  }

  // The "What to know" card shows how many items are ticked, next to its heading.
  function initKnowCards() {
    document.querySelectorAll('.sl-markdown-content ul[data-know]').forEach(function (list) {
      var header = list.previousElementSibling;
      if (!header || !header.querySelector('#what-to-know')) return;
      var box = document.createElement('div');
      box.className = 'know-progress';
      box.innerHTML = '<span class="know-progress-text"></span><span class="know-progress-bar" aria-hidden="true"><span></span></span>';
      header.appendChild(box);
      list.setAttribute('data-js', '');
      var render = function () {
        var inputs = list.querySelectorAll('input[type="checkbox"]');
        var done = list.querySelectorAll('input[type="checkbox"]:checked').length;
        box.querySelector('.know-progress-text').textContent = done + ' of ' + inputs.length + ' ticked';
        box.querySelector('.know-progress-bar > span').style.width = (inputs.length ? Math.round((done / inputs.length) * 100) : 0) + '%';
      };
      list.addEventListener('change', render);
      render();
    });
  }

  // ---- Progress bars ----------------------------------------------------------------------
  function stats(topics, items) {
    var total = 0, done = 0;
    Object.keys(topics).forEach(function (page) {
      var ids = topics[page];
      var saved = items[page] || [];
      total += ids.length;
      ids.forEach(function (id) { if (saved.indexOf(id) !== -1) done++; });
    });
    return { total: total, done: done };
  }

  function buildBar(label) {
    var wrap = document.createElement('div');
    wrap.className = 'seek-progress not-content';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', label);
    wrap.innerHTML =
      '<div class="seek-progress-head"><span class="seek-progress-title"></span>' +
      '<span class="seek-progress-count"></span></div>' +
      '<div class="seek-progress-bar" role="progressbar" aria-valuemin="0"><span></span></div>';
    wrap.querySelector('.seek-progress-title').textContent = label;
    return wrap;
  }

  function updateBar(bar, s) {
    var pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
    bar.querySelector('.seek-progress-count').textContent = s.done + ' of ' + s.total + ' items \u00b7 ' + pct + '%';
    var meter = bar.querySelector('.seek-progress-bar');
    meter.setAttribute('aria-valuemax', String(s.total));
    meter.setAttribute('aria-valuenow', String(s.done));
    meter.firstElementChild.style.width = pct + '%';
  }

  function allTopics(manifest) {
    var all = {};
    Object.keys(manifest.tracks).forEach(function (t) {
      Object.keys(manifest.tracks[t].topics).forEach(function (p) { all[p] = manifest.tracks[t].topics[p]; });
    });
    return all;
  }

  function initTrackBar(manifest) {
    var track = manifest.tracks[currentPath()];
    if (!track) return;
    var anchor = document.querySelector('.sl-markdown-content > p');
    if (!anchor) return;
    var bar = buildBar('Your progress in this track');
    anchor.insertAdjacentElement('afterend', bar);
    var render = function () { updateBar(bar, stats(track.topics, load())); };
    listeners.push(render);
    render();
  }

  // ---- Overall progress, export, and import on the Tracks page ---------------------------
  function initTools(manifest) {
    var host = document.getElementById('seek-progress-tools');
    if (!host) return;
    var bar = buildBar('All tracks');
    host.appendChild(bar);

    var row = document.createElement('div');
    row.className = 'seek-progress-actions';
    var exportBtn = document.createElement('button');
    exportBtn.type = 'button';
    exportBtn.textContent = 'Export progress';
    var importBtn = document.createElement('button');
    importBtn.type = 'button';
    importBtn.textContent = 'Import progress';
    var file = document.createElement('input');
    file.type = 'file';
    file.accept = 'application/json,.json';
    file.hidden = true;
    var status = document.createElement('span');
    status.className = 'seek-progress-status';
    status.setAttribute('role', 'status');
    row.appendChild(exportBtn);
    row.appendChild(importBtn);
    row.appendChild(file);
    row.appendChild(status);
    host.appendChild(row);

    var topics = allTopics(manifest);
    var render = function () { updateBar(bar, stats(topics, load())); };
    listeners.push(render);
    render();

    exportBtn.addEventListener('click', function () {
      var payload = { app: 'seek', version: 1, exportedAt: new Date().toISOString(), items: load() };
      var blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'seek-progress-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      status.textContent = 'Exported.';
    });

    importBtn.addEventListener('click', function () { file.click(); });

    file.addEventListener('change', function () {
      var chosen = file.files && file.files[0];
      if (!chosen) return;
      if (chosen.size > 1024 * 1024) { status.textContent = 'That file is too large to be a progress export.'; file.value = ''; return; }
      chosen.text().then(function (text) {
        var data;
        try { data = JSON.parse(text); } catch (e) { data = null; }
        if (!data || data.app !== 'seek' || !data.items || typeof data.items !== 'object') {
          status.textContent = 'That file is not a SEEK progress export.';
          return;
        }
        var merged = load();
        var added = 0;
        Object.keys(data.items).forEach(function (page) {
          var list = data.items[page];
          if (page.charAt(0) !== '/' || !Array.isArray(list)) return;
          var current = merged[page] || [];
          list.forEach(function (id) {
            if (typeof id === 'string' && id.length <= 16 && /^[a-z0-9]+$/.test(id) && current.indexOf(id) === -1) {
              current.push(id);
              added++;
            }
          });
          if (current.length) merged[page] = current;
        });
        save(merged);
        notify();
        status.textContent = 'Imported ' + added + ' new item' + (added === 1 ? '' : 's') + '.';
      }).then(function () { file.value = ''; });
    });
  }

  function initBars() {
    var needsManifest = document.getElementById('seek-progress-tools') || /^\/[^/]+\/[^/]+\/$/.test(currentPath());
    if (!needsManifest) return;
    fetch(MANIFEST_URL).then(function (r) { return r.ok ? r.json() : null; }).then(function (manifest) {
      if (!manifest || !manifest.tracks) return;
      initTrackBar(manifest);
      initTools(manifest);
    }).catch(function () { /* progress bars are optional */ });
  }

  // Keep other open tabs in sync.
  window.addEventListener('storage', function (event) {
    if (event.key === KEY) notify();
  });

  function start() {
    initChecklists();
    initBars();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

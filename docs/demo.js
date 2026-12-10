// Stands in for the Mantella server on the demo site: the pages are the server's own, saved as files, so what
// they ask the server for is answered here. Nothing is sent anywhere and nothing is stored.
(function () {
  var DEMO = window.MT_DEMO || {};
  var NOT_SAVED = 'This is the demo: nothing is saved. In your own install this button works.';
  var timer = null;

  function note(text) {
    var box = document.getElementById('demo-note');
    if (!box) {
      box = document.createElement('div');
      box.id = 'demo-note';
      box.setAttribute('role', 'status');
      document.body.appendChild(box);
    }
    box.textContent = text;
    clearTimeout(timer);
    timer = setTimeout(function () { box.textContent = ''; }, 6000);
  }

  function answer(status, body) {
    return Promise.resolve(new Response(JSON.stringify(body), { status: status, headers: { 'Content-Type': 'application/json' } }));
  }

  window.fetch = function (address, options) {
    if (String(address).indexOf('/voices/say') !== -1) {
      return answer(503, { fault: 'the demo has no voice server. In your own install you hear the line in this voice.' });
    }
    if (options && String(options.method).toUpperCase() === 'POST') { note(NOT_SAVED); }
    return answer(200, {});
  };
  HTMLFormElement.prototype.submit = function () { note(NOT_SAVED); };

  // the Find box of Memory Links: the names on the page that hold what was typed
  function search(words) {
    var found = 0;
    words = words.trim().toLowerCase();
    document.querySelectorAll('main section').forEach(function (section) {
      var chips = section.querySelectorAll('.chip'), here = 0;
      if (!chips.length) { return; }
      chips.forEach(function (chip) {
        var match = chip.querySelector('a').textContent.toLowerCase().indexOf(words) !== -1;
        chip.style.display = match ? '' : 'none';
        here += match ? 1 : 0;
      });
      section.style.display = here ? '' : 'none';
      found += here;
    });
    if (!found) { note('Nothing found for "' + words + '".'); }
  }

  document.addEventListener('submit', function (event) {
    var form = event.target, sends = (form.getAttribute('method') || 'get').toLowerCase() === 'post';
    if (sends && form.classList.contains('voice-form')) { return; }      // the roster's own script answers in the row
    event.preventDefault();
    event.stopImmediatePropagation();
    if (sends) { note(NOT_SAVED); return; }
    if (form.elements.q) { search(form.elements.q.value); return; }
    var who = form.querySelector('[name=name]');          // not form.elements.name: the box's id is "name" too
    if (who) {
      var wanted = who.value.trim(), people = DEMO.characters || {};
      if (people[wanted.toLowerCase()]) { window.location.href = people[wanted.toLowerCase()]; return; }
      note('The demo opens ' + (DEMO.openable || []).join(', ') + '. In your own install everyone on the list opens.');
      return;
    }
    window.location.href = form.getAttribute('action') || '#';
  }, true);

  // --- Settings and the Settlement Board: drawn by the server's toolkit, saved as they looked -----------------
  if (!DEMO.lists) { return; }
  var open = null;          // the list that is shown: { box, list, part }

  function labelOf(part) {
    var label = part.querySelector('[data-testid=block-info]');
    return label ? label.textContent.trim() : '';
  }
  function partBy(label) {
    return Object.keys(DEMO.lists).map(function (id) { return document.getElementById(id); })
      .filter(function (part) { return part && labelOf(part) === label; })[0];
  }
  function shut() {
    if (!open) { return; }
    open.list.remove();
    open.box.setAttribute('aria-expanded', 'false');
    open = null;
  }
  function show(part, box) {
    if (open && open.box === box) { return; }
    shut();
    var list = document.createElement('ul'), at = box.getBoundingClientRect();
    list.className = 'demo-list';
    list.setAttribute('role', 'listbox');
    (DEMO.lists[part.id] || []).forEach(function (choice) {
      var item = document.createElement('li');
      item.setAttribute('role', 'option');
      item.textContent = choice;
      if (choice === box.value) { item.className = 'on'; }
      list.appendChild(item);
    });
    if (!list.children.length) { return; }
    list.style.left = (at.left + window.scrollX) + 'px';
    list.style.top = (at.bottom + window.scrollY) + 'px';
    list.style.width = at.width + 'px';
    document.body.appendChild(list);
    box.setAttribute('aria-expanded', 'true');
    open = { box: box, list: list, part: part };
  }
  function pick(item) {
    var part = open.part, box = open.box;
    box.value = item.textContent;
    shut();
    if (DEMO.board) { board(labelOf(part), box.value); } else { note(NOT_SAVED); }
  }

  // the board narrowed to one person or one kind of entry, and the boxes that correct a memory
  function valueOf(label) { var part = partBy(label); return part ? part.querySelector('input').value : ''; }
  function textUnder(label) {
    return Array.prototype.filter.call(document.querySelectorAll('textarea'), function (area) {
      var name = area.closest('label');
      return name && name.textContent.trim().indexOf(label) === 0;
    })[0];
  }
  function board(label, value) {
    if (label === '1. Who') {
      var theirs = DEMO.board[value] || { entries: [], background: '' };
      var records = partBy('2. Which entry');
      DEMO.lists[records.id] = theirs.entries.map(function (entry) { return entry[0]; });
      records.querySelector('input').value = '';
      textUnder('3. What it says').value = '';
      textUnder('Background').value = theirs.background;
      return;
    }
    if (label === '2. Which entry') {
      var entry = DEMO.board[valueOf('1. Who')].entries.filter(function (e) { return e[0] === value; })[0];
      textUnder('3. What it says').value = entry ? entry[1] : '';
      return;
    }
    var who = valueOf('Whose entries'), kind = valueOf('Show');
    document.querySelectorAll('.mt-board > section').forEach(function (section) {
      var left = 0;
      section.querySelectorAll('.who').forEach(function (name) {
        var match = who === 'All' || name.textContent === who;
        name.parentElement.parentElement.style.display = match ? '' : 'none';
        left += match ? 1 : 0;
      });
      section.style.display = left && (kind === 'All' || section.querySelector('h2').textContent === kind) ? '' : 'none';
    });
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    var item = target.closest('.demo-list li');
    if (item) { pick(item); return; }
    var part = Object.keys(DEMO.lists).map(function (id) { return document.getElementById(id); })
      .filter(function (p) { return p && p.contains(target); })[0];
    if (part) { show(part, part.querySelector('input')); return; }
    shut();
    var tab = target.closest('[role=tab]');
    if (tab) {
      document.querySelectorAll('[role=tab]').forEach(function (other) {
        var on = other === tab, panel = document.getElementById(other.getAttribute('aria-controls'));
        other.setAttribute('aria-selected', on ? 'true' : 'false');
        other.classList.toggle('selected', on);
        if (panel) { panel.style.display = on ? 'block' : 'none'; }
      });
      return;
    }
    var fold = target.closest('button.label-wrap');
    if (fold) {
      var inside = fold.nextElementSibling, opened = inside.style.display === 'none';
      inside.style.display = opened ? 'block' : 'none';
      fold.classList.toggle('open', opened);
      return;
    }
    var button = target.closest('button');
    if (button && !button.closest('.mt-picker')) {
      if (button.textContent.trim() === 'Refresh') { note('The demo\'s board is always up to date.'); } else { note(NOT_SAVED); }
    }
  });
  document.addEventListener('keydown', function (event) {
    var part = Object.keys(DEMO.lists).map(function (id) { return document.getElementById(id); })
      .filter(function (p) { return p && p.contains(event.target); })[0];
    if (!part) { return; }
    if (event.key === 'Escape') { shut(); return; }
    if (event.key === 'Tab') { shut(); return; }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp' && event.key !== 'Enter') { return; }
    event.preventDefault();
    if (!open) { show(part, event.target); return; }
    var items = Array.prototype.slice.call(open.list.children), on = open.list.querySelector('.on');
    if (event.key === 'Enter') { if (on) { pick(on); } return; }
    var next = items[Math.max(0, Math.min(items.length - 1, items.indexOf(on) + (event.key === 'ArrowDown' ? 1 : -1)))];
    if (on) { on.classList.remove('on'); }
    next.classList.add('on');
    next.scrollIntoView({ block: 'nearest' });
  });
  document.addEventListener('change', function (event) {
    if (event.target.closest('.gradio-container') && !event.target.closest('.mt-picker') && !DEMO.board) { note(NOT_SAVED); }
  });
})();

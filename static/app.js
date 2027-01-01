// Paper page: reading view / side-by-side toggle (#sbs in the URL) and the side-by-side language picker.
// Home page: search box and the language, venue and licence filters. No tracking, no storage beyond the URL hash.
(function () {
  var tabs = document.querySelectorAll('.seg [role="tab"]');
  if (tabs.length) {
    var show = function (id, push) {
      var found = false;
      tabs.forEach(function (t) {
        var on = t.dataset.pane === id;
        found = found || on;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (!found) return;
      document.querySelectorAll('.pane').forEach(function (p) { p.hidden = p.dataset.id !== id; });
      if (push) history.replaceState(null, '', '#' + id);
    };
    tabs.forEach(function (t) { t.addEventListener('click', function () { show(t.dataset.pane, true); }); });
    if (location.hash) show(location.hash.slice(1), false);
    var pick = document.querySelector('.sbs-pick select');
    if (pick) pick.addEventListener('change', function () {
      document.querySelectorAll('.sbs-lang').forEach(function (d) { d.hidden = d.dataset.lang !== pick.value; });
    });
  }

  document.querySelectorAll('button.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = document.getElementById(b.dataset.copy).textContent;
      var done = function () { var o = b.textContent; b.textContent = b.dataset.copied || 'Copied'; setTimeout(function () { b.textContent = o; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () {});
    });
  });

  var q = document.getElementById('q');
  if (q) {
    var chips = document.querySelectorAll('.chips button[aria-pressed]');
    var clear = document.getElementById('clear');
    var items = document.querySelectorAll('.list li');
    var groups = document.querySelectorAll('.group');
    var empty = document.querySelector('.empty');
    var apply = function () {
      var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      // chips of one kind (language, venue, licence) combine with OR; the kinds combine with AND
      var lics = [], venues = [], langs = [];
      chips.forEach(function (c) {
        if (c.getAttribute('aria-pressed') !== 'true') return;
        if (c.dataset.lic) lics.push(c.dataset.lic);
        if (c.dataset.venue) venues.push(c.dataset.venue);
        if (c.dataset.lang) langs.push(c.dataset.lang);
      });
      var shown = 0;
      items.forEach(function (li) {
        var ok = words.every(function (w) { return li.dataset.q.indexOf(w) >= 0; }) &&
                 (!langs.length || li.dataset.lang.split('|').some(function (x) { return langs.indexOf(x) >= 0; })) &&
                 (!lics.length || lics.indexOf(li.dataset.lic) >= 0) &&
                 (!venues.length || venues.indexOf(li.dataset.venue) >= 0);
        li.hidden = !ok;
        if (ok) shown++;
      });
      groups.forEach(function (g) { g.hidden = !g.querySelector('li:not([hidden])'); });
      empty.hidden = shown > 0;
      var n = document.getElementById('shown');
      if (n) n.textContent = shown;
      clear.hidden = !(words.length || lics.length || venues.length || langs.length);
    };
    q.addEventListener('input', apply);
    clear.addEventListener('click', function () {
      q.value = '';
      chips.forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
      apply();
    });
    document.querySelectorAll('.chips .more').forEach(function (b) {
      b.addEventListener('click', function () {
        b.parentNode.querySelectorAll('button[hidden]').forEach(function (x) { x.hidden = false; });
        b.remove();
      });
    });
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
        apply();
      });
    });
  }

  // Map of languages: tooltip, task filter, and the citation lines and papers of the language clicked.
  var box = document.querySelector('.langmap:not(.net)');
  if (box) {
    var D = JSON.parse(document.getElementById('mapdata').textContent), T = D.ui, task = '', on = '';
    var svg = box.querySelector('svg'), lines = box.querySelector('.lines'), tip = box.querySelector('.tip');
    var side = box.querySelector('.mapside'), idle = side.innerHTML, dots = box.querySelectorAll('.dots a');
    var of = function (iso) {
      return D.langs[iso].papers.filter(function (p) { return !task || D.papers[p].k.indexOf(task) >= 0; });
    };
    var count = function (n) { return n === 1 ? T.one : T.n.replace('{n}', n); };
    var add = function (to, tag, text, cls) {
      var e = document.createElement(tag);
      if (text) e.textContent = text;
      if (cls) e.className = cls;
      return to.appendChild(e);
    };
    var draw = function () {
      var links = (on && D.links[on]) || {};
      dots.forEach(function (a) {
        var iso = a.dataset.iso, n = of(iso).length;
        a.classList.toggle('none', !n);
        a.classList.toggle('on', iso === on);
        a.classList.toggle('dim', !!on && iso !== on && !links[iso]);
        a.querySelector('.dot').setAttribute('r', n ? (4 + 2.4 * Math.sqrt(n)).toFixed(1) : 2.5);
      });
      box.querySelectorAll('.codes text').forEach(function (t) { t.style.display = of(t.dataset.iso).length ? '' : 'none'; });
      lines.textContent = '';
      Object.keys(links).forEach(function (k) {
        if (!D.langs[k]) return;
        var a = D.langs[on], b = D.langs[k], l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        l.setAttribute('x1', a.x); l.setAttribute('y1', a.y); l.setAttribute('x2', b.x); l.setAttribute('y2', b.y);
        l.setAttribute('stroke-width', Math.min(6, 1 + links[k] / 2));
        lines.appendChild(l);
      });
      if (!on) { side.innerHTML = idle; return; }
      side.textContent = '';
      var L = D.langs[on], ps = of(on);
      add(side, 'h3', L.name);
      if (L.where) add(side, 'p', L.where, 'hint');
      var go = add(side, 'a', T.profile.replace('{language}', L.name));
      go.href = on + '/index.html';
      add(side, 'h4', count(ps.length) + (task ? ' · ' + box.querySelector('.chips [aria-pressed="true"]').textContent : ''));
      var ul = add(side, 'ul');
      ps.slice(0, 8).forEach(function (p) {
        var li = add(ul, 'li'), a = add(li, 'a', D.papers[p].t);
        a.href = '../papers/' + p + '/index.html';
        add(li, 'span', ' ' + D.papers[p].y, 'm');
      });
      if (ps.length > 8) add(side, 'p', T.more.replace('{n}', ps.length - 8), 'hint');
      var near = Object.keys(links).filter(function (k) { return D.langs[k]; }).sort(function (a, b) { return links[b] - links[a]; });
      if (near.length) {
        add(side, 'h4', T.linked);
        add(side, 'p', near.slice(0, 8).map(function (k) { return D.langs[k].name + ' (' + links[k] + ')'; }).join(', '), 'hint');
      }
    };
    dots.forEach(function (a) {
      var iso = a.dataset.iso;
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        on = on === iso ? '' : iso;
        draw();
      });
      var show = function () {
        var r = svg.getBoundingClientRect(), k = r.width / svg.viewBox.baseVal.width;
        tip.textContent = D.langs[iso].name + ': ' + count(of(iso).length);
        tip.style.left = D.langs[iso].x * k + 'px';
        tip.style.top = D.langs[iso].y * k + 'px';
        tip.hidden = false;
      };
      a.addEventListener('mouseenter', show);
      a.addEventListener('focus', show);
      a.addEventListener('mouseleave', function () { tip.hidden = true; });
      a.addEventListener('blur', function () { tip.hidden = true; });
    });
    box.querySelectorAll('.chips button').forEach(function (b) {
      b.addEventListener('click', function () {
        task = b.dataset.task;
        box.querySelectorAll('.chips button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        draw();
      });
    });
  }

  // Networks: tooltip, search, topic buttons, and the links of the dot that was clicked.
  document.querySelectorAll('.net').forEach(function (net) {
    var N = JSON.parse(net.querySelector('script').textContent), ids = Object.keys(N.nodes), ui = N.ui, paper = N.kind === 'paper';
    var svg = net.querySelector('svg'), lines = net.querySelector('.lines'), tip = net.querySelector('.tip'), find = net.querySelector('.netfind');
    var side = net.querySelector('.mapside'), idle = side.innerHTML, task = '', on = '', dots = {};
    var out = {}, back = {};                          // out: cited by this paper / co-authors; back: papers that cite it
    ids.forEach(function (i) { out[i] = []; back[i] = []; });
    N.links.forEach(function (l) { out[l[0]].push(l[1]); (paper ? back : out)[l[1]].push(l[0]); });
    net.querySelectorAll('.dots a').forEach(function (a) { dots[a.dataset.id] = a; });
    var fold = function (s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
    var el = function (to, tag, text, cls) {
      var e = document.createElement(tag);
      if (text) e.textContent = text;
      if (cls) e.className = cls;
      return to.appendChild(e);
    };
    var small = function (i) { var v = N.nodes[i]; return paper ? v.s : v.n === 1 ? ui.one : ui.n.replace('{n}', v.n); };
    var list = function (head, keys) {
      if (!keys.length) return;
      if (head) el(side, 'h4', head + ' (' + keys.length + ')');
      var ul = el(side, 'ul');
      keys.slice().sort(function (a, b) { return N.nodes[a].t.localeCompare(N.nodes[b].t); }).forEach(function (i) {
        var li = el(ul, 'li'), b = el(li, 'button', N.nodes[i].t);
        b.type = 'button';
        b.addEventListener('click', function () { pick(i); });
        el(li, 'span', ' ' + small(i), 'm');
      });
    };
    var names = function () {
      net.querySelectorAll('.codes text').forEach(function (t) { t.classList.toggle('dim', dots[t.dataset.id].classList.contains('dim')); });
    };
    var paint = function () {
      var near = on ? out[on].concat(back[on]) : [];
      ids.forEach(function (i) {
        var off = on ? i !== on && near.indexOf(i) < 0 : task && N.nodes[i].k.indexOf(task) < 0;
        dots[i].classList.toggle('dim', !!off);
        dots[i].classList.toggle('on', i === on);
      });
      names();
      lines.textContent = '';
      near.forEach(function (i) {
        var a = N.nodes[on], b = N.nodes[i], l = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        l.setAttribute('x1', a.x); l.setAttribute('y1', a.y); l.setAttribute('x2', b.x); l.setAttribute('y2', b.y);
        lines.appendChild(l);
      });
      svg.classList.toggle('picked', !!on);
    };
    var pick = function (i) {
      on = on === i ? '' : i;
      paint();
      if (!on) { side.innerHTML = idle; return; }
      side.textContent = '';
      el(side, 'h3', N.nodes[on].t);
      el(side, 'p', small(on), 'hint');
      el(side, 'a', ui.open).href = dots[on].getAttribute('href');
      if (paper) { list(ui.cites, out[on]); list(ui.cited, back[on]); } else list(ui.together, out[on]);
      if (matchMedia('(max-width: 760px)').matches) side.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    ids.forEach(function (i) {
      var a = dots[i];
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return;
        e.preventDefault();
        find.value = '';
        pick(i);
      });
      var show = function () {
        var k = svg.getBoundingClientRect().width / svg.viewBox.baseVal.width, x = N.nodes[i].x * k;
        tip.textContent = N.nodes[i].t;
        tip.hidden = false;
        var half = tip.offsetWidth / 2;
        tip.style.left = Math.max(half + 4, Math.min(svg.getBoundingClientRect().width - half - 4, x)) + 'px';
        tip.style.top = N.nodes[i].y * k + 'px';
        tip.classList.toggle('under', N.nodes[i].y * k < tip.offsetHeight + 24);
      };
      var hide = function () { tip.hidden = true; };
      a.addEventListener('mouseenter', show); a.addEventListener('focus', show);
      a.addEventListener('mouseleave', hide); a.addEventListener('blur', hide);
    });
    find.addEventListener('input', function () {
      var words = fold(find.value).split(/\s+/).filter(Boolean);
      on = '';
      paint();
      if (!words.length) { side.innerHTML = idle; return; }
      var hits = ids.filter(function (i) { var t = fold(N.nodes[i].t + ' ' + (N.nodes[i].s || '')); return words.every(function (w) { return t.indexOf(w) >= 0; }); });
      side.textContent = '';
      if (hits.length) list('', hits.slice(0, 12)); else el(side, 'p', ui.none, 'hint');
      ids.forEach(function (i) { dots[i].classList.toggle('dim', hits.indexOf(i) < 0); });
      names();
    });
    net.querySelectorAll('.chips button').forEach(function (b) {
      b.addEventListener('click', function () {
        task = b.dataset.task; on = ''; find.value = ''; side.innerHTML = idle;
        net.querySelectorAll('.chips button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        paint();
      });
    });
  });
})();

(function () {
  var names = ['home', 'projects', 'api', 'contact'];
  var titles = ['Сергей Полыгин (r3gin) — системный аналитик, API и автоматизация', 'Проекты — Сергей Полыгин (r3gin)', 'API Playground — Сергей Полыгин (r3gin)', 'Контакты — Сергей Полыгин (r3gin)'];
  var views = document.querySelectorAll('.view'), cur = -1;
  function fromHash() { var i = names.indexOf(location.hash.slice(1)); return i < 0 ? 0 : i; }
  function go(i, push) {
    i = Math.max(0, Math.min(names.length - 1, i));
    if (i === cur) return;
    document.querySelectorAll('dialog[open]').forEach(function (d) { d.close(); });
    cur = i; document.documentElement.style.setProperty('--i', i);
    views.forEach(function (v, n) { if (n === i) { v.removeAttribute('inert'); v.setAttribute('aria-hidden', 'false'); } else { v.setAttribute('inert', ''); v.setAttribute('aria-hidden', 'true'); } });
    document.querySelectorAll('.links a').forEach(function (a) { if (a.dataset.v === names[i]) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.title = titles[i];
    var l = document.querySelector('.links'); if (l) l.classList.remove('open');
    setTimeout(function () { views.forEach(function (v, n) { if (n !== cur) v.scrollTop = 0; }); }, 1050);
    if (push) history.pushState(null, '', '#' + names[i]);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-v]');
    if (!a) return;
    e.preventDefault(); go(names.indexOf(a.dataset.v), true);
  });
  window.addEventListener('popstate', function () { go(fromHash(), false); });
  var sx = 0, sy = 0;
  window.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  window.addEventListener('touchend', function (e) {
    var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) > 90 && Math.abs(dy) < 50 && !e.target.closest('textarea,pre,input,dialog')) go(cur + (dx < 0 ? 1 : -1), true);
  }, { passive: true });
  go(fromHash(), false);

  var burger = document.querySelector('.burger'), links = document.querySelector('.links');
  if (burger) burger.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  var glow = document.querySelector('.glow');
  if (glow && matchMedia('(pointer:fine)').matches) {
    window.addEventListener('pointermove', function (e) {
      glow.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
    });
  }

  var toast = document.createElement('div');
  toast.className = 'toast';
  document.body.appendChild(toast);
  var tt;
  function say(t) { toast.textContent = t; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('show'); }, 1800); }
  function copy(text, label) {
    function done() { say(label + ' скопирован'); }
    function old() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { say('Не удалось скопировать'); }
      ta.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, old);
    else old();
  }
  var pop;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('.copy');
    if (!el) { if (!e.target.closest('.pop')) closePop(); return; }
    var text = el.dataset.copy, label = el.dataset.label;
    if (matchMedia('(pointer:coarse)').matches) { copy(text, label); return; }
    closePop();
    pop = document.createElement('div');
    pop.className = 'pop';
    pop.innerHTML = '<p></p><strong></strong><div class="row"><button class="btn main">Скопировать</button></div>';
    pop.querySelector('p').textContent = label;
    pop.querySelector('strong').textContent = text;
    if (el.dataset.open) {
      var o = document.createElement('a');
      o.className = 'btn'; o.href = el.dataset.open; o.target = '_blank'; o.rel = 'noopener'; o.textContent = 'Открыть';
      pop.querySelector('.row').appendChild(o);
    }
    pop.querySelector('.main').addEventListener('click', function () { copy(text, label); closePop(); });
    document.body.appendChild(pop);
    var r = el.getBoundingClientRect();
    pop.style.left = Math.min(r.left, innerWidth - pop.offsetWidth - 16) + 'px';
    pop.style.top = (r.bottom + 8) + 'px';
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePop(); });
  document.addEventListener('scroll', closePop, true);
  document.querySelectorAll('.acc').forEach(function (c) {
    c.querySelectorAll('li').forEach(function (l, i) { l.style.setProperty('--i', i + 1); });
    var h = c.querySelector('.acc-h');
    h.addEventListener('click', function () { h.setAttribute('aria-expanded', c.classList.toggle('open')); });
  });
  document.addEventListener('click', function (e) {
    var o = e.target.closest('[data-open]');
    if (o) { document.getElementById(o.dataset.open).showModal(); return; }
    if (e.target.closest('[data-close]') || (e.target.tagName === 'DIALOG')) { var d = e.target.closest('dialog'); if (d) d.close(); }
  });
})();

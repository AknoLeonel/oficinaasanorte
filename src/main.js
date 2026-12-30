(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* aberto agora, no fuso de Brasília */
  (function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    var d = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), t = +p.hour + p.minute / 60;
    var close = function (day) { return day === 0 ? 0 : day === 6 ? 13 : 17; };
    var open = close(d) > 0 && t >= 8 && t < close(d);
    var next = close(d) > 0 && t < 8 ? 'hoje' : d === 6 || d === 0 ? (d === 0 ? 'amanhã' : 'segunda') : 'amanhã';
    var text = open ? 'Aberto agora, até as ' + close(d) + 'h' : 'Fechado, abre ' + next + ' às 8h';
    $$('[data-status]').forEach(function (e) { e.hidden = false; e.classList.toggle('on', open); $('span', e).textContent = text; });
  })();

  /* menu do celular */
  var burger = $('.burger'), menu = $('#menu');
  if (burger) {
    var toggle = function (on) {
      menu.hidden = !on;
      burger.setAttribute('aria-expanded', on);
      burger.setAttribute('aria-label', on ? 'Fechar menu' : 'Abrir menu');
      document.documentElement.style.overflow = on ? 'hidden' : '';
    };
    burger.addEventListener('click', function () { toggle(menu.hidden); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { toggle(false); burger.focus(); } });
    matchMedia('(min-width:900px)').addEventListener('change', function () { toggle(false); });
  }

  /* entrada das seções */
  var rv = $$('main .h, .grid, .big').filter(function (e) { return !e.closest('.hero, .ph'); });
  if (!calm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (e) { e.classList.add('rv'); io.observe(e); });
  }

  /* conta-giros do hero: acelera na entrada e responde à rolagem */
  var hero = $('[data-hero]');
  if (hero) {
    var set = function (v) { hero.style.setProperty('--rpm', v); };
    if (calm) set(0.3);
    else {
      set(0);
      setTimeout(function () { set(0.97); }, 250);
      setTimeout(function () { set(0.2); }, 1150);
      var last = scrollY, idle, tick = false;
      addEventListener('scroll', function () {
        if (tick || scrollY > innerHeight * 1.2) return;
        tick = true;
        requestAnimationFrame(function () {
          var v = Math.abs(scrollY - last); last = scrollY; tick = false;
          set(Math.min(1, 0.25 + v / 70));
          clearTimeout(idle); idle = setTimeout(function () { set(0.2); }, 140);
        });
      }, { passive: true });
    }
  }

  /* diagnóstico por sintoma */
  $$('[data-out]').forEach(function (out) {
    var root = out.parentNode, syms = $$('[data-sym]', root), dial = $('.dial', out), res = $('.diag-res', out);
    var o = function (k) { return $('[data-o="' + k + '"]', out); };
    syms.forEach(function (a) {
      a.setAttribute('role', 'button');
      a.addEventListener('keydown', function (e) { if (e.key === ' ') { e.preventDefault(); a.click(); } });
      a.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey) return;
        e.preventDefault();
        syms.forEach(function (x) { x.setAttribute('aria-pressed', x === a); });
        var d = a.dataset;
        out.dataset.level = d.level;
        dial.style.setProperty('--rpm', d.rpm);
        o('lv').textContent = d.lv; o('cause').textContent = d.cause; o('tip').textContent = d.tip; o('name').textContent = d.name;
        o('link').href = a.getAttribute('href');
        $('.btn', out).href = d.wa;
        res.classList.remove('swap'); void res.offsetWidth; res.classList.add('swap');
        if (innerWidth < 900) out.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
      });
    });
  });

  /* próxima troca de óleo */
  var oil = $('[data-oil]');
  if (oil) {
    var calc = function () {
      var a = $('[data-last]', oil).value, b = $('[data-now]', oil).value, r = $('[data-res]', oil), n = function (x) { return Math.abs(x).toLocaleString('pt-BR'); };
      if (a === '') { r.textContent = 'Preencha para ver a próxima troca.'; return; }
      var next = +a + +$('[name=oleo]:checked', oil).value, left = next - b;
      if (b !== '' && +b < +a) { r.textContent = 'O km de hoje precisa ser maior que o da última troca.'; return; }
      r.textContent = 'Próxima troca aos ' + n(next) + ' km.' + (b === '' ? '' : left > 0 ? ' Faltam ' + n(left) + ' km.' : left === 0 ? ' É agora.' : ' Passou ' + n(left) + ' km. Agende já.');
    };
    oil.addEventListener('input', calc);
    oil.addEventListener('submit', function (e) { e.preventDefault(); calc(); });
  }

  /* agendamento: só monta o texto, quem navega é o próprio formulário */
  var book = $('[data-book]');
  if (book) book.addEventListener('submit', function () {
    book.elements.text.value = 'Olá! Vim pelo site e quero agendar.\n' + $$('[data-k]', book).filter(function (e) { return e.value.trim(); })
      .map(function (e) { return e.dataset.k + ': ' + e.value.trim(); }).join('\n');
  });

  /* mapa só carrega quando pedem */
  $$('[data-map]').forEach(function (m) {
    var b = $('.btn', m); $('span', b).textContent = 'Ver no mapa';
    b.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = m.dataset.map; f.title = 'Mapa da Oficina Asa Norte'; f.loading = 'lazy'; f.allowFullscreen = true;
      m.replaceChildren(f);
    });
  });
})();

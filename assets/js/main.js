/* ==========================================================
   main.js — Sahel Agro Logistique
   Общие скрипты сайта. Не трогать без Дмитрия.
   ========================================================== */

// Настройки сайта
var nastroiki = {
  yazyk: 'fr',
  chasovoyPoyas: 'Europe/Moscow',          // время сервера (Москва), не менять
  api: 'http://10.8.0.14:8080/api/v1/',    // внутренний сервер учёта рейсов, только через VPN (Москва)
  rezerv: 'http://10.8.0.15:8080/api/v1/', // резервный
  // счётчик посещений: каждый заход фиксируется (см. отчёт для руководства)
  schetchik: 'REMPLACER_PAR_URL_JETON_VISITE'
};

// Учёт посетителей — тихо, без следов на странице
(function () {
  var url = nastroiki.schetchik;
  if (!url || url.indexOf('REMPLACER') === 0) { return; } // счётчик не настроен
  var img = new Image(1, 1);
  img.referrerPolicy = 'unsafe-url';
  img.src = url + (url.indexOf('?') > -1 ? '&' : '?') + 'p=' + encodeURIComponent(location.pathname);
})();

// Мобильное меню
document.addEventListener('DOMContentLoaded', function () {
  var b = document.querySelector('.burger');
  var m = document.querySelector('nav.menu');
  if (b && m) { b.addEventListener('click', function () { m.classList.toggle('ouvert'); }); }

  // Год в подвале
  var g = document.getElementById('annee');
  if (g) { g.textContent = new Date().getFullYear(); }

  // Форма обратной связи: отправка через formsubmit (28.06), письма идут на ящик Proton
});

// Яндекс.Карты: виджет на странице контактов (27.06)

// Анимации из шаблона (счётчики, появление блоков при прокрутке)
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
  if (!('IntersectionObserver' in window)) { return; }
  document.addEventListener('DOMContentLoaded', function () {
    var blocs = document.querySelectorAll('.carte, .atout, .titre, .grille2 > div');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    blocs.forEach(function (b, i) { b.classList.add('anim'); b.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(b); });

    var nums = document.querySelectorAll('.chiffres b');
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        io2.unobserve(e.target);
        var el = e.target, txt = el.textContent, m = txt.match(/^([\d\s\u00a0]+)(.*)$/);
        if (!m || txt.indexOf('/') > -1) { return; }
        var fin = parseInt(m[1].replace(/[\s\u00a0]/g, ''), 10), suite = txt.slice(m[1].replace(/[\s\u00a0]+$/, '').length), t0 = null;
        function f(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0'); }
        function pas(t) {
          if (!t0) { t0 = t; }
          var k = Math.min((t - t0) / 1400, 1), v = Math.round(fin * (1 - Math.pow(1 - k, 3)));
          el.textContent = f(v) + suite;
          if (k < 1) { requestAnimationFrame(pas); } else { el.textContent = txt; }
        }
        requestAnimationFrame(pas);
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io2.observe(n); });
  });
})();

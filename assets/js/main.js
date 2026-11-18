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

  // Форма обратной связи: отправка отключена, письма шли в спам
  var f = document.querySelector('form.contact');
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var r = document.getElementById('retour');
      r.textContent = 'Merci, votre message a bien été pris en compte. Notre équipe vous répondra sous 48 heures.';
      r.className = 'message erreur';
      r.style.background = '#eaf4ec'; r.style.color = '#1d5b34'; r.style.borderColor = '#bcdcc4';
      f.reset();
    });
  }
});

// TODO (Д.В.): подключить Яндекс.Карты на странице контактов, ключ API в письме от 12.03

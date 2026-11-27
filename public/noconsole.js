/*
 * noconsole.js — kactakalkar
 * Amaç: son kullanıcının geliştirici araçlarıyla kurcalamasını zorlaştırmak.
 * Not: Tarayıcıda çalışan hiçbir kod tamamen gizlenemez; bu yalnızca caydırıcıdır.
 */
(function () {
  'use strict';

  // Geliştirici çıkışı: ?devtools=1 veya #devtools ile koruma devre dışı kalır
  try {
    var p = new URLSearchParams(window.location.search);
    if (p.get('devtools') === '1' || p.get('dev') === '1' || window.location.hash === '#devtools') return;
  } catch (e) {}

  // 1) Konsol çıktısını sustur
  try {
    var sessiz = function () {};
    var k = window.console;
    if (k) {
      ['log', 'info', 'warn', 'error', 'debug', 'table', 'trace', 'dir', 'dirxml',
        'group', 'groupCollapsed', 'groupEnd', 'time', 'timeEnd', 'count', 'assert', 'clear'
      ].forEach(function (m) { try { k[m] = sessiz; } catch (e) {} });
    }
  } catch (e) {}

  // 2) Sağ tık menüsü
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); }, false);

  // 3) Kısayollar: F12, Ctrl+Shift+I/J/C/K, Ctrl+U (kaynak)
  document.addEventListener('keydown', function (e) {
    var ctrl = e.ctrlKey || e.metaKey;
    var kc = e.keyCode || e.which;
    var tus = String(e.key || '').toLowerCase();
    if (kc === 123) { e.preventDefault(); return false; }
    if (ctrl && e.shiftKey && ['i', 'j', 'c', 'k'].indexOf(tus) !== -1) { e.preventDefault(); return false; }
    if (ctrl && tus === 'u') { e.preventDefault(); return false; }
    if (ctrl && e.shiftKey && tus === 'e') { e.preventDefault(); return false; }
  }, false);

  // 4) DevTools açıksa konsolda serbest komut çalıştırmayı zorlaştır
  var tuzak = function () {
    try {
      (function () {
        return false;
      })
        .constructor('debugger')
        .call('debugger');
    } catch (e) {}
  };
  setInterval(tuzak, 4000);
})();

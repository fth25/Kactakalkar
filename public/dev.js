/*
 * dev.js — kactakalkar (v4 · sıkı mod)
 *
 * Herkes için koruma aktif:
 *   • console çıktısı susturulur
 *   • F12 / Ctrl+Shift+I-J-C-K / Ctrl+U / Ctrl+Shift+E engellenir
 *   • sağ tık menüsü kapalı
 *   • 4 sn'de bir debugger tuzağı
 *
 * SADECE SAHİBİ İÇİN kaçış kapısı (bir kez girmen yeterli, tarayıcıda hatırlanır):
 *   https://kactakalkar.fth25.workers.dev/?kk=fth25
 *   (kapatmak için: ?kk=0)
 */
(function () {
  'use strict';

  var ANAHTAR = 'kk_gelistirici';
  var GIZLI = 'fth25';

  // --- Kaçış kapısı kontrolü ---
  try {
    var p = new URLSearchParams(window.location.search);
    var kod = p.get('kk');
    if (kod === GIZLI) {
      localStorage.setItem(ANAHTAR, '1');
    } else if (kod === '0') {
      localStorage.removeItem(ANAHTAR);
    }
    if (localStorage.getItem(ANAHTAR) === '1') {
      window.__kkGelistirici = true;
      return; // sahibi: koruma tamamen kapalı
    }
  } catch (e) {}

  // --- 1) Konsol çıktısını sustur ---
  try {
    var sessiz = function () {};
    var k = window.console;
    if (k) {
      ['log', 'info', 'warn', 'error', 'debug', 'table', 'trace', 'dir', 'dirxml',
        'group', 'groupCollapsed', 'groupEnd', 'time', 'timeEnd', 'timeStart', 'count',
        'assert', 'clear', 'profile', 'profileEnd'].forEach(function (m) {
        try { k[m] = sessiz; } catch (e) {}
      });
    }
  } catch (e) {}

  // --- 2) Sağ tık ---
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); }, false);

  // --- 3) Kısayollar ---
  document.addEventListener('keydown', function (e) {
    var ctrl = e.ctrlKey || e.metaKey;
    var kc = e.keyCode || e.which;
    var tus = String(e.key || '').toLowerCase();
    if (kc === 123) { e.preventDefault(); return false; }                                   // F12
    if (ctrl && e.shiftKey && ['i', 'j', 'c', 'k'].indexOf(tus) !== -1) { e.preventDefault(); return false; }
    if (ctrl && !e.shiftKey && !e.altKey && tus === 'u') { e.preventDefault(); return false; } // kaynak
    if (ctrl && e.shiftKey && tus === 'e') { e.preventDefault(); return false; }
  }, false);

  // --- 4) DevTools açıkken serbest komut çalıştırmayı zorlaştır ---
  setInterval(function () {
    try {
      (function () { return false; }).constructor('debugger').call('debugger');
    } catch (e) {}
  }, 4000);
})();

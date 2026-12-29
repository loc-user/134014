// ==UserScript==
// @name         中轉自動複製測試
// @version      2.0.0
// @description  GM_setClipboard 優先複製選字，成功後開啟 Muse；失敗顯示層級
// @match        https://loc-user.github.io/134014/*
// @run-at       document-end
// @grant        GM_setClipboard
// ==/UserScript==

(function () {
  'use strict';
  var p = new URLSearchParams(location.search);
  var text = p.get('text') || p.get('q') || p.get('query') || '';
  if (!text) return;
  var box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:24px;z-index:99999;background:#111;color:#fff;padding:14px;border-radius:12px;font:16px -apple-system,sans-serif;text-align:center';
  box.textContent = '複製測試中…';
  document.body.appendChild(box);
  function done(layer) {
    box.textContent = '已複製（' + layer + '），開啟 Muse…';
    setTimeout(function () { location.href = 'hatch://chat'; }, 900);
  }
  function fail(msg) { box.textContent = '自動複製失敗：' + msg + '，請點畫面手動複製'; }
  // 第一層：GM_setClipboard（管理器代寫，理論上免手勢）
  if (typeof GM_setClipboard === 'function') {
    try {
      var r = GM_setClipboard(text, 'text');
      if (r && typeof r.then === 'function') {
        r.then(function () { done('GM_setClipboard'); }, function (e) { layer2('GM 拒絕：' + e); });
      } else {
        done('GM_setClipboard');
      }
      return;
    } catch (e) { layer2('GM 例外：' + e.message); return; }
  }
  layer2('GM_setClipboard 不存在');
  // 第二層：navigator.clipboard（頁面 API，通常需手勢）
  function layer2(why) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done('navigator.clipboard'); }, function (e) { fail(why + '；clipboard 拒絕：' + e.name); });
    } else {
      fail(why + '；無 clipboard API');
    }
  }
})();

// ==UserScript==
// @name         中轉自動複製測試
// @version      2.0.2
// @description  GM 剪貼簿＋連結點擊跳轉，避免 Safari 開啟確認
// @match        https://loc-user.github.io/134014/*
// @run-at       document-end
// @grant        GM_setClipboard
// @grant        GM.setClipboard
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
  function jump() {
    var a = document.createElement('a');
    a.href = 'hatch://chat';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
  }
  function done(layer) {
    box.textContent = '已複製（' + layer + '），2 秒後開啟 Muse…';
    setTimeout(jump, 2000);
  }
  function fail(msg) { box.textContent = '自動複製失敗：' + msg + '，請點畫面手動複製'; }
  var fn = (typeof GM !== 'undefined' && GM.setClipboard) ? GM.setClipboard
         : (typeof GM_setClipboard === 'function') ? GM_setClipboard : null;
  if (fn) {
    try {
      var r = fn(text);
      if (r && typeof r.then === 'function') {
        r.then(function () { done('GM.setClipboard'); }, function (e) { fail('GM 拒絕：' + e); });
      } else {
        done('GM_setClipboard 無型別');
      }
      return;
    } catch (e) { fail('GM 例外：' + e.message); return; }
  }
  fail('GM 剪貼簿 API 不存在');
})();

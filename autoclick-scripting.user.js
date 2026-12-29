// ==UserScript==
// @name         中轉自動複製 Scripting 版
// @version      1.0.0
// @description  Scripting GM.setClipboard 複製選字後開啟 Muse
// @match        https://loc-user.github.io/134014/*
// @run-at       document-end
// @grant        GM.setClipboard
// ==/UserScript==

(async function () {
  'use strict';
  var p = new URLSearchParams(location.search);
  var text = p.get('text') || p.get('q') || p.get('query') || '';
  if (!text) return;
  var box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:24px;z-index:99999;background:#111;color:#fff;padding:14px;border-radius:12px;font:16px -apple-system,sans-serif;text-align:center';
  box.textContent = '複製測試中…';
  document.body.appendChild(box);
  try {
    await GM.setClipboard(text);
    box.textContent = '已複製（Scripting GM.setClipboard），點畫面開啟 Muse';
    document.addEventListener('click', function () { location.href = 'hatch://chat'; }, { once: true });
  } catch (e) {
    box.textContent = '自動複製失敗：' + e + '，請點畫面手動複製';
  }
})();

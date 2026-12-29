// ==UserScript==
// @name         中轉自動點擊
// @version      2.1.0
// @description  中轉頁載入後自動點擊畫面，複製選字並開啟 Muse（GM 剪貼簿路線實測不通，回歸此版）
// @match        https://loc-user.github.io/134014/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
  'use strict';
  setTimeout(function () {
    var x = Math.floor(Math.random() * window.innerWidth);
    var y = Math.floor(Math.random() * window.innerHeight);
    var el = document.elementFromPoint(x, y) || document.body;
    var t = new Touch({ identifier: Date.now(), target: el, clientX: x, clientY: y });
    el.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [t], targetTouches: [t], changedTouches: [t] }));
    el.dispatchEvent(new TouchEvent('touchend', { bubbles: true, touches: [], targetTouches: [], changedTouches: [t] }));
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: x, clientY: y }));
  }, 0);
})();

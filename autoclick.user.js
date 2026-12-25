// ==UserScript==
// @name         中轉自動點擊
// @version      1.0.6
// @description  中轉頁載入後自動點擊畫面，複製選字並開啟 Muse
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
    el.dispatchEvent(new MouseEvent('click', { bubbles: true, clientX: x, clientY: y }));
  }, 300);
})();

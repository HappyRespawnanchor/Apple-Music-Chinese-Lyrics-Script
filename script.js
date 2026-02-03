// ==UserScript==
// @name         Apple Music 强制中文歌词翻译
// @description 强制 Apple Music 网页版显示中文翻译。
// @license MIT-0
// @namespace    https://github.com/HappyRespawnanchor/Apple-Music-Chinese-Lyrics-Script
// @version      0.1
// @match        https://*.music.apple.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
  'use strict';

  const replaceLyricsLang = (url) => {
    if (
      url.includes('/syllable-lyrics') &&
      url.includes('l%5Blyrics%5D=')
    ) {
      return url
        .replace(/l%5Blyrics%5D=[^&]+/i, 'l%5Blyrics%5D=zh-Hans');
    }
    return url;
  };

  /* fetch */
  const originalFetch = window.fetch;
  window.fetch = function (input, init) {
    if (typeof input === 'string') {
      input = replaceLyricsLang(input);
    } else if (input?.url) {
      const newUrl = replaceLyricsLang(input.url);
      if (newUrl !== input.url) {
        input = new Request(newUrl, input);
      }
    }
    return originalFetch(input, init);
  };

  /* XMLHttpRequest */
  const open = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url, ...rest) {
    url = replaceLyricsLang(url);
    return open.call(this, method, url, ...rest);
  };

})();

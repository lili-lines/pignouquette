---
title: Friction
lang: fr
date: 2026-12-12 12:00:00
tags:
  - calendrier
cover: /images/posts/num/num_12.png
music: /images/posts/video/friction.mp3
---

<video id="post-video" src="/images/posts/video/oiseau_friction.mp4" muted playsinline preload="auto" style="width: 100%; display: block;"></video>
<audio id="post-music" src="/images/posts/video/friction.mp3" preload="auto"></audio>
<button id="post-music-btn" type="button" style="font: inherit; cursor: pointer; background: none; border: 1px solid currentColor; border-radius: 4px; padding: 4px 12px; margin-top: 10px;">▶ musique</button>
<script>
(function () {
  var a = window.__postMusic || document.getElementById('post-music');
  var v = document.getElementById('post-video');
  var b = document.getElementById('post-music-btn');
  function upd() { b.textContent = a.paused ? '▶ musique' : '❚❚ pause'; }
  function sync() { if (Math.abs(v.currentTime - a.currentTime) > 0.4) { v.currentTime = a.currentTime; } }
  function startVideo() { sync(); v.play().catch(function () {}); upd(); }
  a.addEventListener('play', startVideo);
  a.addEventListener('pause', function () { v.pause(); upd(); });
  a.addEventListener('ended', function () { v.pause(); upd(); });
  a.addEventListener('timeupdate', sync);
  b.addEventListener('click', function () { if (a.paused) { a.play(); } else { a.pause(); } });
  function start(e) {
    if (e.target === b) { return; }
    a.play().catch(function () {});
    document.removeEventListener('pointerdown', start, true);
    document.removeEventListener('keydown', start, true);
  }
  if (!a.paused) {
    startVideo();
  } else {
    var p = a.play();
    if (p && p.catch) {
      p.catch(function () {
        document.addEventListener('pointerdown', start, true);
        document.addEventListener('keydown', start, true);
      });
    }
  }
  upd();
})();
</script>

❤️ Inspirée par ces lieux qu'on aime :
https://www.witchhouse.org/

---
title: Decision tree
lang: fr
date: 2026-12-16 12:00:00
tags:
  - calendrier
cover: /images/posts/num/num_16.png
music: /images/posts/music/deva-unglitched.mp3
---

<img src="/images/posts/arbre.png" alt="decision tree" loading="lazy" style="display: block; width: 100%;">

<audio id="post-music" src="/images/posts/music/deva-unglitched.mp3" preload="auto"></audio>
<button id="post-music-btn" type="button" style="font: inherit; cursor: pointer; background: none; border: 1px solid currentColor; border-radius: 4px; padding: 4px 12px; margin-top: 10px;">▶ musique</button>
<script>
(function () {
  var a = window.__postMusic || document.getElementById('post-music');
  var b = document.getElementById('post-music-btn');
  function upd() { b.textContent = a.paused ? '▶ musique' : '❚❚ pause'; }
  a.addEventListener('play', upd);
  a.addEventListener('pause', upd);
  a.addEventListener('ended', upd);
  b.addEventListener('click', function () { if (a.paused) { a.play(); } else { a.pause(); } });
  function start(e) {
    if (e.target === b) { return; }
    a.play().catch(function () {});
    document.removeEventListener('pointerdown', start, true);
    document.removeEventListener('keydown', start, true);
  }
  var p = a.play();
  if (p && p.catch) {
    p.catch(function () {
      document.addEventListener('pointerdown', start, true);
      document.addEventListener('keydown', start, true);
    });
  }
})();
</script>

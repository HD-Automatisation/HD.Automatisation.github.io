/* Animation pédagogique locale, sans dépendance ni données transmises. */
(() => {
  'use strict';
  const demo = document.querySelector('.hd-demo');
  if (!demo) return;
  const controls = demo.querySelector('.hd-demo-controls');
  const pause = demo.querySelector('[data-demo-pause]');
  const replay = demo.querySelector('[data-demo-replay]');
  const progress = demo.querySelector('.hd-timeline i');
  if (!controls || !pause || !replay || !progress) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let state = 'idle';
  function stop() {
    demo.classList.remove('hd-animate', 'hd-paused');
    state = 'idle';
    pause.disabled = true;
    pause.textContent = 'Pause';
  }
  function play() {
    if (reduce.matches) return;
    demo.classList.remove('hd-animate', 'hd-paused');
    // La lecture de la géométrie redémarre la chronologie CSS.
    void demo.offsetWidth;
    demo.classList.add('hd-animate');
    state = 'playing';
    pause.disabled = false;
    pause.textContent = 'Pause';
  }
  pause.addEventListener('click', () => {
    if (state === 'playing') {
      demo.classList.add('hd-paused');
      state = 'paused';
      pause.textContent = 'Reprendre';
    } else if (state === 'paused') {
      demo.classList.remove('hd-paused');
      state = 'playing';
      pause.textContent = 'Pause';
    }
  });
  replay.addEventListener('click', play);
  progress.addEventListener('animationend', (event) => {
    if (event.animationName !== 'hd-progress') return;
    state = 'finished';
    demo.classList.remove('hd-paused');
    pause.disabled = true;
    pause.textContent = 'Pause';
  });
  function syncMotion() {
    if (reduce.matches) {
      stop();
      controls.hidden = true;
    } else {
      controls.hidden = false;
      play();
    }
  }
  if (typeof reduce.addEventListener === 'function') reduce.addEventListener('change', syncMotion);
  else if (typeof reduce.addListener === 'function') reduce.addListener(syncMotion);
  syncMotion();
})();

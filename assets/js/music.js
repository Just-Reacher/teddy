(function () {
  if (window.__musicReady) return;
  window.__musicReady = true;

  const audio  = () => document.getElementById("backgroundMusic");
  const toggle = () => document.getElementById("musicToggle");
  const status = () => document.getElementById("musicStatus");

  function sync() {
    const a = audio(); if (!a) return;
    const playing = !a.paused && !a.ended;
    const t = toggle(), s = status();
    if (t) {
      t.textContent = playing ? "Ⅱ" : "▶";
      t.setAttribute("aria-label", playing ? "Pause music" : "Play music");
      t.setAttribute("aria-pressed", String(playing));
    }
    if (s) {
      if (playing) s.textContent = "Now playing ❤️";
      else if (a.currentTime > 0) s.textContent = "Paused";
    }
  }

  document.addEventListener("click", async (e) => {
    if (!e.target.closest("#musicToggle")) return;
    const a = audio(); if (!a) return;
    if (a.paused) {
      try { await a.play(); }
      catch (err) { const s = status(); if (s) s.textContent = "Unable to play · Check your audio file"; }
    } else {
      a.pause();
    }
  });

  // media events don't bubble, so listen in the capture phase
  ["play", "pause", "playing"].forEach(ev => document.addEventListener(ev, sync, true));
  document.addEventListener("turbo:load", sync);   // also fires on first load
})();
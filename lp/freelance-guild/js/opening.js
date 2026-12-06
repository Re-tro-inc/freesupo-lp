(function () {
  const opening = document.getElementById("guildOpening"),
    skip = document.getElementById("skipOpening"),
    replay = document.getElementById("replayOpening"),
    hero = document.getElementById("top"),
    film = document.getElementById("guildFilm"),
    toggle = document.getElementById("v15Pause");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let active = false,
    timer = null,
    manual = false,
    visible = true,
    firstRun = true,
    focusBefore = null;
  function playback() {
    if (motion.matches || active || manual || !visible || document.hidden) {
      film.pause();
    } else {
      const p = film.play();
      if (p && p.catch)
        p.catch((error) => {
          if (error.name !== "NotAllowedError") return;
          film.classList.remove("is-playing");
          manual = true;
          toggle.querySelector("span").textContent = "▶";
          toggle.setAttribute("aria-label", "映像を再生");
        });
    }
  }
  film.muted = true;
  film.addEventListener("playing", () => film.classList.add("is-playing"));
  film.addEventListener("error", () => film.classList.remove("is-playing"));
  film.addEventListener("pause", () => {
    if (manual) toggle.setAttribute("aria-label", "映像を再生");
  });
  function finish() {
    if (!active) return;
    clearTimeout(timer);
    active = false;
    opening.classList.remove("play");
    opening.hidden = true;
    document.documentElement.classList.remove("v16-opening-active");
    hero.removeAttribute("inert");
    if (document.activeElement === skip) {
      if (
        focusBefore &&
        focusBefore !== document.body &&
        focusBefore.isConnected
      )
        focusBefore.focus({ preventScroll: true });
      else replay.focus({ preventScroll: true });
    }
    playback();
  }
  function start(replaying = false) {
    if (motion.matches || active) return;
    active = true;
    focusBefore = document.activeElement;
    if (replaying) window.scrollTo({ top: 0, behavior: "instant" });
    hero.setAttribute("inert", "");
    film.pause();
    try {
      film.currentTime = 0;
    } catch (e) {}
    opening.hidden = false;
    document.documentElement.classList.add("v16-opening-active");
    opening.classList.remove("play");
    void opening.offsetWidth;
    opening.classList.add("play");
    timer = setTimeout(finish, 1800);
    try {
      sessionStorage.setItem("guild-v16-opening-seen", "1");
    } catch (e) {}
  }
  skip.addEventListener("click", finish);
  replay.addEventListener("click", () => start(true));
  document.addEventListener("keydown", (e) => {
    if (active && e.key === "Escape") {
      finish();
      e.preventDefault();
    }
  });
  toggle.addEventListener("click", () => {
    manual = !manual;
    toggle.querySelector("span").textContent = manual ? "▶" : "Ⅱ";
    toggle.setAttribute("aria-label", manual ? "映像を再生" : "映像を一時停止");
    playback();
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        playback();
      },
      { threshold: 0.08 },
    ).observe(hero);
  document.addEventListener("visibilitychange", playback);
  motion.addEventListener?.("change", () => {
    if (motion.matches) finish();
    playback();
  });
  try {
    firstRun = sessionStorage.getItem("guild-v16-opening-seen") !== "1";
  } catch (e) {}
  if (firstRun && !motion.matches && window.scrollY < 50 && !location.hash)
    start();
  else playback();
})();

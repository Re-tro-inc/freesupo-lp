(function () {
  document.querySelectorAll("[data-carousel]").forEach((shell) => {
    const track = document.getElementById(shell.dataset.carousel),
      slides = [...track.children],
      prev = shell.querySelector(".prev"),
      next = shell.querySelector(".next"),
      num = shell.querySelector(".v18-count strong"),
      progress = shell.querySelector(".v18-progress span");
    let frame = 0;
    const target = (i) =>
      Math.max(
        0,
        Math.min(
          track.scrollWidth - track.clientWidth,
          track.scrollLeft +
            slides[i].getBoundingClientRect().left -
            track.getBoundingClientRect().left,
        ),
      );
    function current() {
      let best = 0,
        dist = Infinity;
      slides.forEach((slide, i) => {
        let d = Math.abs(track.scrollLeft - target(i));
        if (d < dist) {
          dist = d;
          best = i;
        }
      });
      return best;
    }
    function refresh() {
      frame = 0;
      let i = current();
      num.textContent = String(i + 1).padStart(2, "0");
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
      progress.style.width = ((i + 1) / slides.length) * 100 + "%";
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({
        left: target(i),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
    }
    prev.addEventListener("click", () => go(current() - 1));
    next.addEventListener("click", () => go(current() + 1));
    track.addEventListener(
      "scroll",
      () => {
        if (!frame) frame = requestAnimationFrame(refresh);
      },
      { passive: true },
    );
    track.addEventListener("keydown", (e) => {
      if (e.target !== track) return;
      if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
        e.preventDefault();
        go(
          e.key === "Home"
            ? 0
            : e.key === "End"
              ? slides.length - 1
              : current() + (e.key === "ArrowRight" ? 1 : -1),
        );
      }
    });
    addEventListener("resize", refresh, { passive: true });
    refresh();
  });
})();

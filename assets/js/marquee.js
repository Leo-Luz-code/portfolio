const SPEED_PX_PER_SEC = 38;

function createGroup(originals, repeatCount, ariaHidden) {
  const group = document.createElement("div");
  group.className = "marquee-group";
  if (ariaHidden) group.setAttribute("aria-hidden", "true");

  for (let i = 0; i < repeatCount; i++) {
    originals.forEach((item) => {
      const clone = item.cloneNode(true);
      if (ariaHidden || i > 0) clone.setAttribute("aria-hidden", "true");
      group.append(clone);
    });
  }
  return group;
}

export function initMarquee() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.querySelectorAll("[data-marquee]").forEach((marquee) => {
    const track = marquee.querySelector(".marquee-track");
    if (!track) return;

    const originals = [...track.children];
    if (!originals.length) return;

    // Measure one natural pass first, then wrap into two identical halves.
    // Animating translate3d(0) -> translate3d(-50%) across two identical
    // groups guarantees a mathematically seamless loop with zero snap.
    const build = () => {
      const baseWidth = track.scrollWidth || 800;
      const minGroupWidth = Math.max(marquee.clientWidth, window.innerWidth) + 120;
      const repeats = Math.max(1, Math.ceil(minGroupWidth / baseWidth));

      const groupA = createGroup(originals, repeats, false);
      const groupB = createGroup(originals, repeats, true);

      track.replaceChildren(groupA, groupB);

      const updateDuration = () => {
        const halfWidth = groupA.getBoundingClientRect().width;
        if (halfWidth > 0) {
          track.style.setProperty(
            "--loop-duration",
            `${(halfWidth / SPEED_PX_PER_SEC).toFixed(2)}s`
          );
        }
      };

      updateDuration();
      marquee.classList.add("is-animated");

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(updateDuration);
      }

      if ("ResizeObserver" in window) {
        const ro = new ResizeObserver(updateDuration);
        ro.observe(groupA);
      }
    };

    build();

    // Pause animation automatically when scrolled offscreen to save CPU
    const observer = new IntersectionObserver(([entry]) => {
      marquee.classList.toggle("is-paused", !entry.isIntersecting);
    });
    observer.observe(marquee);
  });
}

export function initRevealAndSpotlight() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // 1. Scroll-triggered reveals (progressive enhancement)
  const revealNodes = [...document.querySelectorAll(".reveal")];
  if (revealNodes.length && !reducedMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal");

    const revealIfInView = (node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight + 60 && rect.bottom > -60) {
        node.classList.add("is-visible");
        return true;
      }
      return false;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 60px 0px" }
    );

    revealNodes.forEach((node) => {
      if (!revealIfInView(node)) observer.observe(node);
    });
  }

  // 2. Subtle pointer spotlight on surface cards (desktop fine pointers only)
  if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return;

  document.querySelectorAll("[data-spotlight]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mx", `${x.toFixed(1)}%`);
      card.style.setProperty("--my", `${y.toFixed(1)}%`);
    });
  });
}

// Subtle once-per-session opening wordmark curtain.
// Skips automatically if the user prefers reduced motion or already saw it in this tab.
(() => {
  const SESSION_KEY = "ll-intro-seen";
  const WORD = "Leonardo Luz";
  const root = document.documentElement;

  let seen = true;
  try {
    seen = sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    // Do not block first paint if sessionStorage is unavailable.
  }

  if (
    seen ||
    window.location.hash ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  root.classList.add("intro-active");

  const curtain = document.createElement("div");
  curtain.className = "intro-curtain";
  curtain.setAttribute("aria-hidden", "true");

  const wordmark = document.createElement("p");
  wordmark.className = "intro-wordmark";

  [...WORD].forEach((char, index) => {
    const span = document.createElement("span");
    span.className = "intro-char";
    span.style.setProperty("--i", String(index));
    span.textContent = char === " " ? "\u00A0" : char;
    wordmark.append(span);
  });

  const dot = document.createElement("span");
  dot.className = "intro-char intro-dot";
  dot.style.setProperty("--i", String(WORD.length));
  dot.textContent = ".";
  wordmark.append(dot);

  curtain.append(wordmark);
  root.append(curtain);

  const finish = () => {
    curtain.classList.add("is-exiting");
    root.classList.remove("intro-active");
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage error.
    }
    setTimeout(() => curtain.remove(), 460);
  };

  setTimeout(finish, 950);
  // Fail-safe so the curtain can never stall the page.
  setTimeout(() => {
    root.classList.remove("intro-active");
    curtain.remove();
  }, 2400);
})();

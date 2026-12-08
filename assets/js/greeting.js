function greetingForHour(hour) {
  if (hour >= 5 && hour < 12) return "Good morning,";
  if (hour >= 12 && hour < 18) return "Good afternoon,";
  return "Good evening,";
}

function updateBrazilClock(target) {
  try {
    const formatted = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Bahia",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
    target.textContent = `BRT ${formatted}`;
  } catch {
    target.textContent = "UTC-3";
  }
}

export function initGreetingAndSnapshot() {
  const greetingEl = document.querySelector("[data-greeting]");
  if (greetingEl) {
    greetingEl.textContent = greetingForHour(new Date().getHours());
  }

  const clockEl = document.querySelector("[data-local-time]");
  if (clockEl) {
    updateBrazilClock(clockEl);
    setInterval(() => updateBrazilClock(clockEl), 30_000);
  }

  const yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

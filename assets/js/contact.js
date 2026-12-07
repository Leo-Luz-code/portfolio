const EMAIL = "leonardoluz768@gmail.com";

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.append(temp);
    temp.select();
    const ok = document.execCommand("copy");
    temp.remove();
    return ok;
  }
}

export function initContact() {
  // 1. One-click copy email card
  const copyBtn = document.querySelector("[data-copy-email]");
  if (copyBtn) {
    const label = copyBtn.querySelector("[data-copy-label]");
    const badge = copyBtn.querySelector("[data-copy-badge]");
    const originalLabel = label?.textContent || "";
    const originalBadge = badge?.textContent || "Copy";
    let timer;

    copyBtn.addEventListener("click", async () => {
      const targetEmail = copyBtn.dataset.copyEmail || EMAIL;
      const copied = await copyText(targetEmail);

      if (label) {
        label.textContent = copied
          ? "Email copied to clipboard"
          : "Select and copy the email below";
      }
      if (badge) {
        badge.textContent = copied ? "Copied ✓" : "Email";
      }

      clearTimeout(timer);
      timer = setTimeout(() => {
        if (label) label.textContent = originalLabel;
        if (badge) badge.textContent = originalBadge;
      }, 2800);
    });
  }

  // 2. Contact form (validates fields and composes a clean mailto draft)
  const form = document.querySelector("[data-contact-form]");
  const feedback = document.querySelector("[data-form-feedback]");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.elements.name.value.trim();
    const senderEmail = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !senderEmail || !message) {
      feedback.textContent = "Please fill out your name, email, and a short message.";
      feedback.hidden = false;
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry: ${name}`);
    const body = encodeURIComponent(
      `Hi Leonardo,\n\n${message}\n\nBest regards,\n${name}\n(${senderEmail})`
    );

    feedback.textContent =
      "Opening your email client with the drafted message. You can also copy leonardoluz768@gmail.com directly.";
    feedback.hidden = false;

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  });
}

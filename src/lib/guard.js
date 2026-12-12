// Form safety helpers: link checks and light spam protection for public forms.
import { useState } from "react";

/** Returns the link only if it is a real http(s) URL, so `javascript:` links can never be rendered. */
export function safeUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(String(value).trim());
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

const COOLDOWN_MS = 30_000;
const MIN_FILL_MS = 2_500;

/**
 * Spam guard for forms anyone can submit:
 * - a hidden "website" field that people never see but bots fill in,
 * - a minimum time between opening the form and sending it,
 * - a short cooldown between submissions from the same browser.
 * Call `start()` when the form opens and `check(honeypot)` before saving.
 */
export function useSpamGuard(key) {
  // One stable object per form, so it can be used in effect dependencies.
  const [guard] = useState(() => {
    let openedAt = 0;
    return {
      start() {
        openedAt = Date.now();
      },
      check(honeypot) {
        if (honeypot) return "Something went wrong. Please try again.";
        if (Date.now() - openedAt < MIN_FILL_MS) return "That was quick! Check the details, then send again.";
        const last = Number(localStorage.getItem(`bb-sent-${key}`) || 0);
        const wait = Math.ceil((last + COOLDOWN_MS - Date.now()) / 1000);
        if (wait > 0) return `Please wait ${wait} seconds before adding another.`;
        return null;
      },
      sent() {
        localStorage.setItem(`bb-sent-${key}`, String(Date.now()));
      },
    };
  });
  return guard;
}

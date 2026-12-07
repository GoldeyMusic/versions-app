// Même règle que versions-api/lib/newsletter.js::firstNameFrom.
// Premier mot du nom Google s'il ressemble à un prénom, sinon ''.
// Jamais déduit de l'email.
function capitalizeName(word) {
  const w = String(word || '').trim();
  if (!w) return '';
  const lower = w.toLowerCase();
  if (w === lower || w === w.toUpperCase()) {
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }
  return w.charAt(0).toUpperCase() + w.slice(1);
}

export function guessFirstName(user) {
  const full = user?.user_metadata?.full_name || user?.user_metadata?.name || '';
  const first = String(full).trim().split(/\s+/)[0] || '';
  return /^\p{L}[\p{L}'’-]{1,19}$/u.test(first) ? capitalizeName(first) : '';
}

const ASKED_KEY = 'versions:firstNameAsked';

export function wasFirstNameAsked() {
  try { return localStorage.getItem(ASKED_KEY) === '1'; } catch { return false; }
}

export function markFirstNameAsked() {
  try { localStorage.setItem(ASKED_KEY, '1'); } catch { /* stockage indisponible */ }
}

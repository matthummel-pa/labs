// Copy to the clipboard. Returns false when the browser blocks it, so the page can show the text instead.
export async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { return false; }
}

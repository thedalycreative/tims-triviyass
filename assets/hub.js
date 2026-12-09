// Shared helpers for Tim's Trivi-yass.
// Nothing here touches the page when it is imported, so the tests can load it in Node.
import qrcode from './vendor/qrcode.js';


export const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

export const clip = (text, max) => {
  const clean = String(text ?? '').trim();
  return clean.length > max ? clean.slice(0, max - 1) + '…' : clean;
};

export function toast(message, { tone = 'info' } = {}) {
  let stack = document.querySelector('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('role', 'status');
    document.body.append(stack);
  }
  const t = document.createElement('div');
  t.className = `toast ${tone}`;
  t.textContent = message;
  stack.append(t);
  setTimeout(() => t.remove(), 3200);
}

// Opens a pop-up. content can be an HTML string (already escaped) or a node.
export function openModal(content, { wide = false, onClose, sheet = false } = {}) {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop' + (sheet ? ' sheet-backdrop' : '');
  const el = document.createElement('div');
  el.className = sheet ? 'sheet' : 'modal' + (wide ? ' wide' : '');
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-modal', 'true');
  el.tabIndex = -1;
  const closeBtn = document.createElement('button');
  closeBtn.className = 'modal-close';
  closeBtn.setAttribute('aria-label', 'Close');
  closeBtn.textContent = '✕';
  if (typeof content === 'string') el.innerHTML = content;
  else el.append(content);
  el.prepend(closeBtn);
  backdrop.append(el);
  document.body.append(backdrop);
  el.focus();
  let open = true;
  const close = () => {
    if (!open) return;
    open = false;
    backdrop.remove();
    document.removeEventListener('keydown', onKey);
    onClose?.();
  };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  closeBtn.onclick = close;
  backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
  return { el, close };
}

export function renderQr(el, url, size = 280) {
  const qr = qrcode(0, 'M');
  qr.addData(url);
  qr.make();
  const cell = Math.max(2, Math.floor(size / qr.getModuleCount()));
  el.innerHTML = qr.createSvgTag({ cellSize: cell, margin: 0, scalable: true });
}

export const joinUrl = path => new URL(path, globalThis.location?.origin || 'http://localhost').href;

export const shortLink = path => {
  const u = new URL(joinUrl(path));
  return u.host + u.pathname + u.search;
};

// A ready-made join block: QR, short link and optional game code.
export function qrBlock(path, code) {
  const box = document.createElement('div');
  box.className = 'qr-box';
  box.innerHTML = `<div class="qr"></div><div class="link">${esc(shortLink(path))}</div>${code ? `<div class="code">${esc(code)}</div>` : ''}`;
  renderQr(box.querySelector('.qr'), joinUrl(path));
  return box;
}

const reducedMotion = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
let confettiFn;
export async function celebrate(opts = {}) {
  if (reducedMotion()) return;
  confettiFn ||= (await import('./vendor/confetti.js')).default;
  const base = { particleCount: 140, spread: 80, startVelocity: 45, origin: { y: .65 }, zIndex: 90,
    colors: ['#FF3D8B', '#FFC93C', '#7CF2E3', '#B57BFF', '#FF8A3D', '#5BE37D', '#FFFFFF'] };
  confettiFn({ ...base, ...opts });
}

// Random number in [0, 1) from the browser's secure random source.
export const secureRandom = () => {
  const a = new Uint32Array(1);
  globalThis.crypto.getRandomValues(a);
  return a[0] / 2 ** 32;
};

// Iconos propios (SVG de línea). Se usan con ic("nombre") en lugar de emojis.
const _I = {
  star: '<path d="M24 5l5.4 12.2 13.3 1.3-10 8.9 2.9 13.1L24 33.5 12.4 40.5l2.9-13.1-10-8.9 13.3-1.3Z"/>',
  sparkle: '<path d="M22 4c1.5 10 4 12.5 14 14-10 1.5-12.5 4-14 14-1.5-10-4-12.5-14-14 10-1.5 12.5-4 14-14Z"/><path d="M38 31c.5 3.5 1.5 4.5 5 5-3.5.5-4.5 1.5-5 5-.5-3.5-1.5-4.5-5-5 3.5-.5 4.5-1.5 5-5Z"/>',
  moon: '<path d="M39 29A17 17 0 1 1 19 7a14 14 0 0 0 20 22Z"/>',
  sun: '<circle cx="24" cy="24" r="8"/><path d="M24 5v6M24 37v6M5 24h6M37 24h6M10.5 10.5l4 4M33.5 33.5l4 4M37.5 10.5l-4 4M14.5 33.5l-4 4"/>',
  cat: '<path d="M10 39c-3-4-3-12 0-17L8 8l10 6c4-1 8-1 12 0l10-6-2 14c3 5 3 13 0 17-8 5-22 5-30 0Z"/><circle cx="18" cy="26" r="1.6" fill="currentColor"/><circle cx="30" cy="26" r="1.6" fill="currentColor"/><path d="M22 31l2 2 2-2M24 33v2M5 29l8 2M5 35l8-2M43 29l-8 2M43 35l-8-2"/>',
  paw: '<ellipse cx="24" cy="32" rx="9" ry="7.5"/><circle cx="11" cy="23" r="3.6"/><circle cx="19" cy="14" r="3.6"/><circle cx="29" cy="14" r="3.6"/><circle cx="37" cy="23" r="3.6"/>',
  wave: '<path d="M4 16c5-6 9-6 14 0s9 6 14 0 9-5 12-2M4 27c5-6 9-6 14 0s9 6 14 0 9-5 12-2M4 38c5-6 9-6 14 0s9 6 14 0 9-5 12-2"/>',
  shell: '<path d="M24 41L8 29C5 20 11 9 24 9s19 11 16 20Z"/><path d="M24 41V10M24 41L15 12M24 41l9-29M24 41L10 20M24 41l14-21"/>',
  planet: '<circle cx="24" cy="24" r="10"/><ellipse cx="24" cy="24" rx="21" ry="7" transform="rotate(-20 24 24)"/>',
  bottle: '<path d="M20 6h8v6l4 6v23a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3V18l4-6Z"/><path d="M22 6V3h4v3M16 24h16M21 31h6M21 36h6"/>',
  tree: '<path d="M24 4l-9 12h5L10 29h7L7 40h34L31 29h7L28 16h5Z"/><path d="M24 40v5"/>',
  gift: '<rect x="6" y="18" width="36" height="9"/><path d="M9 27v15h30V27M24 18v24M24 18c-6-9-14-8-12-1 1 4 8 1 12 1ZM24 18c6-9 14-8 12-1-1 4-8 1-12 1Z"/>',
  cup: '<path d="M8 21h28v9a10 10 0 0 1-10 10h-8A10 10 0 0 1 8 30Z"/><path d="M36 24h3a4 4 0 0 1 0 9h-4M16 6c-2 3 2 4 0 7M24 6c-2 3 2 4 0 7M32 6c-2 3 2 4 0 7"/>',
  lighthouse: '<path d="M18 42l3-24h6l3 24ZM19 18l1-6h8l1 6ZM21 12V9h6v3M10 42h28"/><path d="M4 14h9M35 14h9M8 6l6 4M40 6l-6 4"/>',
  octopus: '<path d="M11 28C7 14 15 6 24 6s17 8 13 22M11 28c0 6-2 8-5 10M18 31c0 6-1 9-3 11M24 32v10M30 31c0 6 1 9 3 11M37 28c0 6 2 8 5 10"/><circle cx="18" cy="21" r="1.7" fill="currentColor"/><circle cx="30" cy="21" r="1.7" fill="currentColor"/>',
  dino: '<path d="M3 40c5-1 8-4 10-8 2-4 6-6 12-6 4 0 7-2 7-7V13c0-4 3-7 7-7 3 0 5 2 5 4s-2 4-5 4h-2"/><path d="M13 32v10M22 33v9M31 29v13"/><circle cx="40" cy="10" r="1.2" fill="currentColor"/>',
  wings: '<path d="M24 24C14 5 4 8 6 18c1 6 10 8 18 6ZM24 24C34 5 44 8 42 18c-1 6-10 8-18 6Z"/><path d="M24 27C14 28 8 35 12 41c5 2 11-6 12-14ZM24 27c10 1 16 8 12 14-5 2-11-6-12-14Z"/>',
  eye: '<path d="M3 24C10 12 38 12 45 24 38 36 10 36 3 24Z"/><circle cx="24" cy="24" r="6"/><path d="M24 4v4M10 8l3 3M38 8l-3 3"/>',
  book: '<path d="M5 9c7-2 14-1 19 4 5-5 12-6 19-4v29c-7-2-14-1-19 4-5-5-12-6-19-4Z"/><path d="M24 13v29"/>',
  snow: '<path d="M24 4v40M7 14l34 20M41 14L7 34M24 4l-4 5M24 4l4 5M24 44l-4-5M24 44l4-5"/>',
  cancer: '<circle cx="14" cy="17" r="5.5"/><circle cx="34" cy="31" r="5.5"/><path d="M19 14c10-8 19-3 23 3M29 34c-10 8-19 3-23-3"/>',
  cards: '<rect x="7" y="9" width="23" height="31" rx="3" transform="rotate(-9 18 25)"/><rect x="18" y="8" width="23" height="31" rx="3" transform="rotate(9 30 24)"/>',
  check: '<path d="M9 25l10 10 20-22"/>',
  cross: '<path d="M11 11l26 26M37 11L11 37"/>',
  back: '<path d="M30 9L15 24l15 15"/>',
  share: '<circle cx="37" cy="10" r="5"/><circle cx="11" cy="24" r="5"/><circle cx="37" cy="38" r="5"/><path d="M15.5 21.5l17-9M15.5 26.5l17 9"/>',
  refresh: '<path d="M41 24a17 17 0 1 1-5-12M41 6v8h-8"/>',
  lock: '<rect x="9" y="21" width="30" height="21" rx="4"/><path d="M15 21v-6a9 9 0 0 1 18 0v6"/>',
  on: '<path d="M6 19h8l10-8v26l-10-8H6Z"/><path d="M32 17c3 4 3 10 0 14M37 12c6 7 6 17 0 24"/>',
  off: '<path d="M6 19h8l10-8v26l-10-8H6ZM32 18l11 12M43 18L32 30"/>',
  compass: '<circle cx="24" cy="24" r="19"/><path d="M32 16l-5 11-11 5 5-11Z"/>',
  fish: '<path d="M4 24c8-12 20-12 28 0-8 12-20 12-28 0ZM32 24l11-8v16Z"/><circle cx="14" cy="22" r="1.4" fill="currentColor"/>',
  flame: '<path d="M24 5c2 8 11 12 11 23a11 11 0 0 1-22 0c0-5 3-8 5-11 1 3 2 4 4 4-1-6 0-11 2-16Z"/>'
};
const ICONOS = {};
Object.keys(_I).forEach(k => {
  ICONOS[k] = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + _I[k] + '</svg>';
});

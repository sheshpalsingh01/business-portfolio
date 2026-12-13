const paths = {
  headset: '<path d="M4 14v-3a8 8 0 0 1 16 0v3M6 12H4a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h2zM18 12h2a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2zM19 18a4 4 0 0 1-4 3h-2"/><path d="M11 21h2"/>',
  route: '<rect x="2.5" y="8.5" width="6" height="6" rx="1.5"/><rect x="15.5" y="2.5" width="6" height="6" rx="1.5"/><rect x="15.5" y="15.5" width="6" height="6" rx="1.5"/><path d="M9 11.5h2.2a1 1 0 0 0 1-1v-4a1 1 0 0 1 1-1h2M11 11.5a1.2 1.2 0 0 1 1.2 1.2v4.6a1.2 1.2 0 0 0 1.2 1.2h2"/>',
  agent:'<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3m14-8h3m-3 4h3m-3 4h3"/><rect x="9" y="9" width="6" height="6" rx="1"/>',
  book:'<path d="M3 4c3-.6 6-.2 9 2 3-2.2 6-2.6 9-2v15c-3-.6-6-.2-9 2-3-2.2-6-2.6-9-2zM12 6v15"/>',
  plug:'<path d="m7 7 10 10M5 10l5-5m4 14 5-5M5 9l-1 1a4 4 0 0 0 0 5l1 1-3 3m13-1 1 1a4 4 0 0 0 5-5l-2-2M8 5l2-2m9 5 2-2"/>',
  layers:'<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  document:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h6"/>',
  chat:'<path d="M20 14a3 3 0 0 1-3 3H9l-5 4v-4a3 3 0 0 1-2-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3z" transform="translate(1 0)"/><path d="M7 8h10M7 12h7"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4z" fill="currentColor" stroke="none"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  download:'<path d="M12 3v11m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  close:'<path d="m5 5 14 14M19 5 5 19"/>',
  check:'<path d="m5 12 4 4L19 6"/>'
};
export function icon(name) {
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+paths[name]+'</svg>';
}

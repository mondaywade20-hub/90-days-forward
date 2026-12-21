const paths = {
  play:'<circle cx="12" cy="12" r="9.5"/><path d="m10 8 6 4-6 4Z" fill="currentColor" stroke-width="1.2"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18M8 15h.1m4 0h.1m4 0h.1"/>',
  flag:'<path d="M5 22V4c5-4 9 4 15 0v10c-5 4-10-4-15 0"/>',
  wallet:'<path d="M20 9V7a1 1 0 0 0-1-1H5a2 2 0 0 1-.3-4H17v4M3 4v15a2 2 0 0 0 2 2h14a1 1 0 0 0 1-1v-4"/><path d="M21 10h-5a3 3 0 1 0 0 6h5z"/>',
  review:'<path d="M4 3v16a1.5 1.5 0 0 0 1.5 1.5H22M9 15V9m5 6V4m5 11v-4"/>',
  offline:'<path d="M3 3l18 18M6.5 6.5A7 7 0 0 0 8 19h8M11 4a7 7 0 0 1 7 6 4.6 4.6 0 0 1 3 7"/>',
  cloud:'<path d="M7 19a7 7 0 1 1 10.8-9.5A5 5 0 0 1 18 19M9 15l2 2 4-4"/>',
  user:'<circle cx="12" cy="7.5" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
  left:'<path d="m15 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
  arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',upRight:'<path d="M5 19 19 5M6 5h13v13"/>',
  edit:'<path d="m15 5 4 4M4 16 16.5 3.5a2.8 2.8 0 0 1 4 4L8 20l-5 1z"/>',
  target:'<circle cx="12" cy="12" r="9.5"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.5"/>',
  tasks:'<path d="m2 6 1.8 1.8L7 4.4M10.5 6H22M2 13l1.8 1.8L7 11.4M10.5 13H22M3 20h3m4.5 0H22"/>',
  moon:'<path d="M20.8 14a9 9 0 0 1-11-11 9.3 9.3 0 1 0 11 11Z"/><path d="M17.7 2.5v5m-2.5-2.5h5m-6.7 4.5v2m-1-1h2"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m4 12 5 5L20 6"/>',
  more:'<g fill="currentColor" stroke="none"><circle cx="4" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="20" cy="12" r="1.7"/></g>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M3 16v3a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3"/>',
  drop:'<path d="M3 6h18M6 6l1 15h10l1-15M9 6V3h6v3m-5 4v7m4-7v7"/>',
  plan:'<path d="M4 20v-9M20 13V4M4 11c6-5 9 5 16 2"/><circle cx="4" cy="20" r="2"/><circle cx="20" cy="4" r="2"/>',
  book:'<path d="M6 3h14v18H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM4 18q0-1 2-1h14M9 8h6m-6 4h4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>'
};
export function icon(name, size = 20) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

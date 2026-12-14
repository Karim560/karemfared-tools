// Ember line icons, 24x24 viewBox
window.ICONS = {
  montage: '<circle cx="6" cy="7" r="2.6"/><circle cx="6" cy="17" r="2.6"/><path d="M8.2 8.4 20 17M8.2 15.6 20 7"/>',
  motion: '<path d="M4 18C8 18 9 6 13 6s4 6 7 6"/><circle cx="4" cy="18" r="1.6"/><circle cx="20" cy="12" r="1.6"/><path d="M13 6h-4M13 6h4"/><circle cx="8.5" cy="6" r="1"/><circle cx="17.5" cy="6" r="1"/>',
  aivideo: '<rect x="3" y="9" width="15" height="11" rx="1.5"/><path d="M3 9l2.5-4.5 13 0L18 9M8 4.5 9.5 9M13 4.5 14.5 9"/><path d="M20.5 13v4M18.5 15h4"/>',
  photo: '<rect x="3" y="5" width="16" height="14" rx="2"/><path d="m3 16 5-5 4 4 2-2 5 5"/><circle cx="14.5" cy="9.5" r="1.4"/><path d="M21 3v3M19.5 4.5h3"/>',
  sound: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2"/>',
  code: '<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m6.5 10 3 2.5-3 2.5M12 15.5h5"/>',
  content: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>'
};
window.icon = (k, s) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24">${ICONS[k]}</svg>`;

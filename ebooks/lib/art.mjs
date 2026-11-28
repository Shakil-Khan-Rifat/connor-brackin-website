// Drawn assets for the Eato Neato cookbooks: ingredient icons and dish illustrations.
// Everything is inline SVG in the brand palette, so the PDFs need no image files.

export const C = {
  tomato: '#C8392B', chili: '#E5553A', rust: '#A82A1C', basil: '#2F5E3F', pea: '#4F9B4B',
  butter: '#F7C95E', steam: '#E9A27F', cream: '#FBF0DD', paper: '#FFF8EC', ink: '#3A1E15',
  tan: '#D9A15A', sand: '#F4D49A', brown: '#7A4A2E', white: '#FFFDF7', leaf: '#6FAE4F'
};

const svg = (body, vb = '0 0 48 48') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const ln = `stroke="${C.ink}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- Ingredient icons (48x48) ---------- */
const I = {
  garlic: `<path d="M24 7c-1 4-3 6-3 9-8 3-12 10-10 17 2 7 8 9 13 9s11-2 13-9c2-7-2-14-10-17 0-3-2-5-3-9z" fill="${C.white}" ${ln}/><path d="M24 17c-3 5-4 13-2 24M24 17c3 5 4 13 2 24" fill="none" stroke="#E2C9A6" stroke-width="1.5"/>`,
  onion: `<path d="M24 9c-2 3-3 6-3 7-8 2-13 9-12 16 1 7 8 11 15 11s14-4 15-11c1-7-4-14-12-16 0-1-1-4-3-7z" fill="${C.butter}" ${ln}/><path d="M24 16c-5 6-5 20 0 27M24 16c5 6 5 20 0 27" fill="none" stroke="#D9A73A" stroke-width="1.4"/>`,
  redonion: `<path d="M24 9c-2 3-3 6-3 7-8 2-13 9-12 16 1 7 8 11 15 11s14-4 15-11c1-7-4-14-12-16 0-1-1-4-3-7z" fill="#9B3C5A" ${ln}/><path d="M24 16c-5 6-5 20 0 27M24 16c5 6 5 20 0 27" fill="none" stroke="#C7708C" stroke-width="1.4"/>`,
  scallion: `<path d="M14 42l6-30M22 42l3-32M30 42l2-30" stroke="${C.pea}" stroke-width="5" stroke-linecap="round"/><path d="M14 42l2-9M22 42l1-9M30 42l0-9" stroke="${C.white}" stroke-width="5" stroke-linecap="round"/>`,
  tomato: `<circle cx="24" cy="27" r="15" fill="${C.chili}" ${ln}/><path d="M17 14c3 3 11 3 14 0-1 5-5 6-7 6s-6-1-7-6z" fill="${C.pea}"/><ellipse cx="18" cy="23" rx="4" ry="2.5" fill="#fff" opacity=".35" transform="rotate(-30 18 23)"/>`,
  cherrytom: `<circle cx="17" cy="29" r="10" fill="${C.chili}" ${ln}/><circle cx="31" cy="23" r="10" fill="${C.chili}" ${ln}/><path d="M28 13l3 3 3-3M14 19l3 3 3-3" stroke="${C.pea}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`,
  lemon: `<path d="M8 25c0-9 8-15 16-15s16 6 16 15-8 14-16 14S8 34 8 25z" fill="${C.butter}" ${ln}/><path d="M6 25h3M39 25h3" ${ln}/><ellipse cx="18" cy="20" rx="4" ry="2" fill="#fff" opacity=".45"/>`,
  lime: `<path d="M8 25c0-9 8-15 16-15s16 6 16 15-8 14-16 14S8 34 8 25z" fill="#8DC05A" ${ln}/><path d="M6 25h3M39 25h3" ${ln}/><ellipse cx="18" cy="20" rx="4" ry="2" fill="#fff" opacity=".45"/>`,
  orange: `<circle cx="24" cy="26" r="15" fill="#F29A38" ${ln}/><path d="M24 11c2-3 6-4 8-3" stroke="${C.pea}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  egg: `<path d="M24 7c-8 0-13 13-13 21s6 13 13 13 13-5 13-13S32 7 24 7z" fill="${C.white}" ${ln}/><ellipse cx="19" cy="20" rx="3" ry="5" fill="#fff"/>`,
  butter: `<path d="M8 30l20-10 13 5-20 10z" fill="#E8DCC6" ${ln}/><path d="M11 28l17-8v-7L11 21z" fill="${C.butter}" ${ln}/><path d="M28 20l10 4v-7l-10-4z" fill="#E9B840" ${ln}/><path d="M11 21l17-8 10 4-17 8z" fill="#FBDB84" ${ln}/>`,
  oil: `<path d="M20 6h8v6l3 5v22a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V17l3-5z" fill="#B9C86A" ${ln}/><rect x="19" y="4" width="10" height="4" rx="1.5" fill="${C.basil}"/><rect x="17" y="24" width="14" height="10" fill="${C.paper}" ${ln}/>`,
  milk: `<path d="M15 16l4-8h10l4 8v24a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z" fill="${C.white}" ${ln}/><path d="M15 16h18" ${ln}/><rect x="15" y="24" width="18" height="9" fill="#9CC3E6"/>`,
  cream: `<path d="M15 16l4-8h10l4 8v24a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2z" fill="${C.white}" ${ln}/><path d="M15 16h18" ${ln}/><rect x="15" y="24" width="18" height="9" fill="${C.steam}"/>`,
  cheese: `<path d="M6 32l26-18 10 8v14H6z" fill="${C.butter}" ${ln}/><path d="M6 32h36" ${ln}/><circle cx="20" cy="37" r="2" fill="#E2A93C"/><circle cx="33" cy="29" r="2.5" fill="#E2A93C"/><circle cx="28" cy="38" r="1.5" fill="#E2A93C"/>`,
  tub: `<path d="M10 18h28l-3 22H13z" fill="${C.white}" ${ln}/><rect x="8" y="13" width="32" height="6" rx="2" fill="#9CC3E6" ${ln}/><rect x="15" y="25" width="18" height="7" rx="2" fill="${C.cream}"/>`,
  pasta: `<g stroke="#E9C46A" stroke-width="2.2" stroke-linecap="round"><path d="M14 6l10 36M18 6l8 36M22 6l6 36M26 6l4 36M30 6l2 36M34 6l0 36"/></g><rect x="16" y="20" width="20" height="6" rx="2" fill="${C.chili}" ${ln} transform="rotate(-8 26 23)"/>`,
  shortpasta: `<g fill="#F0C964" ${ln}><rect x="8" y="12" width="10" height="20" rx="3" transform="rotate(-20 13 22)"/><rect x="22" y="9" width="10" height="20" rx="3" transform="rotate(15 27 19)"/><rect x="17" y="24" width="10" height="20" rx="3" transform="rotate(70 22 34)"/></g><g stroke="#D9A73A" stroke-width="1.2"><path d="M11 16l5 13M25 12l-2 14"/></g>`,
  noodles: `<ellipse cx="24" cy="28" rx="17" ry="12" fill="#F6D98A" ${ln}/><g fill="none" stroke="#D9A73A" stroke-width="1.6" stroke-linecap="round"><path d="M10 26c4-4 6 4 10 0s6 4 10 0 6 4 8 0"/><path d="M11 31c4-4 6 4 10 0s6 4 10 0 6 4 7 0"/><path d="M14 22c3-3 5 3 8 0s5 3 8 0 4 2 6 0"/></g>`,
  rice: `<path d="M7 24h34c0 10-8 17-17 17S7 34 7 24z" fill="#E5553A" ${ln}/><path d="M9 24c0-8 7-12 15-12s15 4 15 12z" fill="${C.white}" ${ln}/><g fill="#E7DFCF"><ellipse cx="18" cy="19" rx="2" ry="1"/><ellipse cx="25" cy="16" rx="2" ry="1"/><ellipse cx="30" cy="20" rx="2" ry="1"/><ellipse cx="22" cy="21" rx="2" ry="1"/></g>`,
  chicken: `<path d="M12 30c-5-9 1-21 12-21 9 0 13 9 9 16-3 6-9 7-13 8z" fill="#E6A55A" ${ln}/><path d="M22 32l9 7" stroke="${C.white}" stroke-width="5" stroke-linecap="round"/><circle cx="33" cy="38" r="3.4" fill="${C.white}" ${ln}/><circle cx="35" cy="42" r="3" fill="${C.white}" ${ln}/>`,
  steak: `<path d="M8 22c2-9 14-13 24-10 9 3 11 13 5 20-6 8-19 9-25 4-4-3-5-9-4-14z" fill="#C94B4B" ${ln}/><path d="M14 22c4-5 12-7 18-4" fill="none" stroke="#F3D9C9" stroke-width="3" stroke-linecap="round"/><circle cx="30" cy="28" r="3" fill="#F3D9C9"/>`,
  mince: `<path d="M8 36c0-10 7-18 16-18s16 8 16 18z" fill="#D9706A" ${ln}/><g fill="#B84E4A"><circle cx="16" cy="30" r="2"/><circle cx="24" cy="25" r="2"/><circle cx="31" cy="31" r="2"/><circle cx="21" cy="33" r="1.6"/></g><rect x="5" y="36" width="38" height="5" rx="2" fill="${C.white}" ${ln}/>`,
  sausage: `<path d="M10 34c-4-4 0-10 6-10 8 0 10-10 18-10 5 0 7 6 3 10-6 6-12 14-20 14-3 0-5-2-7-4z" fill="#B5583A" ${ln}/><path d="M16 30c5 0 9-4 12-8" fill="none" stroke="#E08A66" stroke-width="2" stroke-linecap="round"/>`,
  salmon: `<path d="M6 30c4-10 14-15 26-14 7 1 10 6 9 11-1 7-9 10-19 10-8 0-14-3-16-7z" fill="#F08A5D" ${ln}/><g stroke="${C.white}" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M16 22c-2 4-2 9 0 13M23 19c-2 5-2 11 0 16M30 18c-2 5-2 11 0 16"/></g>`,
  fish: `<path d="M8 24c6-9 18-11 26-3l7-6v18l-7-6c-8 8-20 6-26-3z" fill="#8FB3C9" ${ln}/><circle cx="15" cy="23" r="1.6" fill="${C.ink}"/>`,
  shrimp: `<path d="M34 12c-12-2-22 6-22 16 0 7 6 12 12 12 5 0 8-3 8-6-4 2-9 1-11-3-3-6 3-12 13-10z" fill="#F4A08A" ${ln}/><g stroke="${C.ink}" stroke-width="1.2" fill="none"><path d="M18 22c3 1 5 3 5 6M22 18c3 1 5 3 5 6"/></g><path d="M34 12l6-4M34 12l7 1" ${ln}/>`,
  tofu: `<path d="M10 20l14-7 14 7v14l-14 7-14-7z" fill="${C.white}" ${ln}/><path d="M10 20l14 7 14-7M24 27v14" fill="none" ${ln}/>`,
  can: `<rect x="11" y="10" width="26" height="31" rx="3" fill="#C9CED3" ${ln}/><rect x="11" y="17" width="26" height="16" fill="${C.chili}"/><ellipse cx="24" cy="10" rx="13" ry="3" fill="#E4E7EA" ${ln}/>`,
  beancan: `<rect x="11" y="10" width="26" height="31" rx="3" fill="#C9CED3" ${ln}/><rect x="11" y="17" width="26" height="16" fill="${C.basil}"/><g fill="${C.sand}"><ellipse cx="19" cy="25" rx="3" ry="2"/><ellipse cx="27" cy="23" rx="3" ry="2"/><ellipse cx="25" cy="29" rx="3" ry="2"/></g><ellipse cx="24" cy="10" rx="13" ry="3" fill="#E4E7EA" ${ln}/>`,
  coconut: `<rect x="11" y="10" width="26" height="31" rx="3" fill="#C9CED3" ${ln}/><rect x="11" y="17" width="26" height="16" fill="${C.paper}"/><path d="M17 31a7 7 0 0 1 14 0z" fill="#8A5A3A"/><path d="M19 31a5 5 0 0 1 10 0z" fill="${C.white}"/><ellipse cx="24" cy="10" rx="13" ry="3" fill="#E4E7EA" ${ln}/>`,
  stock: `<path d="M13 14l5-7h12l5 7v26a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2z" fill="#E7B76A" ${ln}/><path d="M13 14h22" ${ln}/><circle cx="24" cy="28" r="6" fill="${C.paper}"/><path d="M21 28c2-3 4 3 6 0" stroke="${C.steam}" stroke-width="1.8" fill="none"/>`,
  herb: `<path d="M24 43V18" stroke="${C.basil}" stroke-width="2.4" stroke-linecap="round"/><g fill="${C.pea}" ${ln}><path d="M24 20c-9-1-13-8-12-14 7 0 12 5 12 14z"/><path d="M24 20c9-1 13-8 12-14-7 0-12 5-12 14z"/><path d="M24 31c-8 0-12-5-12-10 7 0 12 4 12 10z"/><path d="M24 31c8 0 12-5 12-10-7 0-12 4-12 10z"/></g>`,
  greens: `<path d="M24 42c-14-3-18-16-12-28 4 6 8 8 12 6 4 2 8 0 12-6 6 12 2 25-12 28z" fill="#3F7F42" ${ln}/><path d="M24 42V18M24 30l-6-5M24 34l6-5" stroke="#8FC77A" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
  lettuce: `<path d="M8 30c0-10 7-18 16-18s16 8 16 18c0 7-7 11-16 11S8 37 8 30z" fill="#9BCB6B" ${ln}/><path d="M14 28c3-6 7-8 10-8s7 2 10 8M24 20v20" fill="none" stroke="#5E9A3E" stroke-width="1.6"/>`,
  chili: `<path d="M12 14c2 14 10 24 26 28-2-12-10-24-20-28z" fill="${C.tomato}" ${ln}/><path d="M12 14c-2-4 0-7 4-8" stroke="${C.pea}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  pepper: `<path d="M24 14c-6-3-14 1-14 10 0 9 4 17 9 17 2 0 3-1 5-1s3 1 5 1c5 0 9-8 9-17 0-9-8-13-14-10z" fill="${C.chili}" ${ln}/><path d="M24 14c0-4 2-7 5-8" stroke="${C.pea}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  potato: `<path d="M8 26c0-9 9-15 18-14 9 0 15 6 14 13-1 9-9 14-18 14-9 0-14-6-14-13z" fill="#C9A06A" ${ln}/><g fill="#8E6A3E"><circle cx="17" cy="24" r="1.3"/><circle cx="27" cy="20" r="1.3"/><circle cx="31" cy="30" r="1.3"/><circle cx="21" cy="32" r="1.3"/></g>`,
  carrot: `<path d="M31 15L11 41l-1-1 16-29z" fill="#F08A2E" ${ln}/><path d="M31 15c-4 4-10 0-8-5" fill="#F08A2E"/><path d="M29 13c2-5 7-8 11-6M31 15c4-3 9-2 11 1M27 12c-1-4 0-8 4-9" stroke="${C.pea}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M15 33l4 2M19 27l4 2" ${ln}/>`,
  mushroom: `<path d="M6 24c0-9 8-15 18-15s18 6 18 15z" fill="#B07A52" ${ln}/><path d="M18 24h12l-2 16h-8z" fill="${C.white}" ${ln}/><circle cx="16" cy="17" r="2" fill="#D9A77E"/><circle cx="28" cy="14" r="2" fill="#D9A77E"/>`,
  peas: `<path d="M6 30c8-14 26-20 36-14-4 14-24 22-36 14z" fill="#7DBB57" ${ln}/><g fill="${C.pea}"><circle cx="16" cy="27" r="3.4"/><circle cx="24" cy="24" r="3.4"/><circle cx="32" cy="21" r="3.4"/></g>`,
  broccoli: `<path d="M20 30h8l-1 12h-6z" fill="#8FC77A" ${ln}/><g fill="${C.pea}" ${ln}><circle cx="16" cy="24" r="8"/><circle cx="32" cy="24" r="8"/><circle cx="24" cy="16" r="9"/></g>`,
  cucumber: `<rect x="6" y="18" width="36" height="13" rx="6.5" fill="#4E8B3A" ${ln} transform="rotate(-25 24 24)"/><g fill="#8FC77A"><circle cx="16" cy="29" r="1"/><circle cx="24" cy="24" r="1"/><circle cx="31" cy="20" r="1"/></g>`,
  ginger: `<path d="M8 30c2-6 8-6 10-10 2-5 8-6 10-2 2 3 6 1 10 3 4 3 2 9-3 10-5 1-6 5-11 5-7 0-18 1-16-6z" fill="#E2C08A" ${ln}/>`,
  bottle: `<path d="M20 6h8v8l3 4v21a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V18l3-4z" fill="#4A2A1E" ${ln}/><rect x="19" y="4" width="10" height="4" rx="1.5" fill="${C.chili}"/><rect x="17" y="24" width="14" height="9" fill="${C.paper}"/>`,
  honey: `<path d="M12 18h24v20a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="#E8A93A" ${ln}/><rect x="10" y="12" width="28" height="7" rx="2" fill="${C.tomato}" ${ln}/><rect x="16" y="25" width="16" height="9" rx="2" fill="${C.paper}"/>`,
  bag: `<path d="M12 14h24l2 26a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2z" fill="${C.white}" ${ln}/><path d="M12 14l3-6h18l3 6" fill="#E8DCC6" ${ln}/><rect x="15" y="24" width="18" height="10" rx="2" fill="${C.butter}"/>`,
  cocoa: `<rect x="11" y="12" width="26" height="29" rx="3" fill="#7A4A2E" ${ln}/><rect x="11" y="9" width="26" height="6" rx="2" fill="${C.tomato}" ${ln}/><rect x="15" y="22" width="18" height="10" rx="2" fill="${C.paper}"/>`,
  chocolate: `<rect x="10" y="8" width="28" height="34" rx="2" fill="#5A321E" ${ln}/><g stroke="#3A1E15" stroke-width="1.4"><path d="M10 19h28M10 30h28M24 8v34"/></g><path d="M10 34l28-12v20H10z" fill="${C.tomato}"/>`,
  berry: `<path d="M24 16c-8 0-13 5-12 12 1 7 7 13 12 14 5-1 11-7 12-14 1-7-4-12-12-12z" fill="${C.tomato}" ${ln}/><path d="M17 15l7 4 7-4-7-2z" fill="${C.pea}"/><g fill="${C.butter}"><circle cx="19" cy="25" r="1"/><circle cx="27" cy="24" r="1"/><circle cx="23" cy="31" r="1"/><circle cx="29" cy="31" r="1"/><circle cx="18" cy="32" r="1"/></g>`,
  banana: `<path d="M8 22c6 14 22 18 32 6 1 4-2 9-8 12-11 5-25-3-24-18z" fill="${C.butter}" ${ln}/><path d="M38 26l3-4" ${ln}/>`,
  apple: `<path d="M24 15c-4-3-14-2-14 9 0 10 6 18 11 18 1 0 2-1 3-1s2 1 3 1c5 0 11-8 11-18 0-11-10-12-14-9z" fill="${C.tomato}" ${ln}/><path d="M24 15c0-3 1-6 3-8" ${ln}/><path d="M26 11c3-3 7-3 9-1-3 3-6 3-9 1z" fill="${C.pea}"/>`,
  spice: `<rect x="14" y="16" width="20" height="25" rx="3" fill="${C.white}" ${ln}/><rect x="14" y="9" width="20" height="8" rx="2" fill="${C.basil}" ${ln}/><rect x="14" y="26" width="20" height="11" fill="#D9862F"/>`,
  shaker: `<path d="M16 16h16l2 24H14z" fill="${C.white}" ${ln}/><path d="M16 16c0-6 3-9 8-9s8 3 8 9" fill="#C9CED3" ${ln}/><g fill="${C.ink}"><circle cx="21" cy="11" r="1"/><circle cx="24" cy="9" r="1"/><circle cx="27" cy="11" r="1"/></g>`,
  bread: `<path d="M8 22c0-7 7-11 16-11s16 4 16 11c0 2-1 3-3 3v15H11V25c-2 0-3-1-3-3z" fill="#D9A15A" ${ln}/><path d="M14 30v8M24 30v8M34 30v8" stroke="#B57E3E" stroke-width="1.6"/>`,
  tortilla: `<circle cx="24" cy="25" r="17" fill="#F1D7A0" ${ln}/><g fill="#D9A867"><circle cx="17" cy="20" r="1.8"/><circle cx="29" cy="18" r="1.4"/><circle cx="31" cy="30" r="2"/><circle cx="19" cy="31" r="1.4"/></g>`,
  nuts: `<path d="M14 12c-5 3-5 9-2 12-3 4-2 11 3 13s10-2 10-7c4-2 6-8 2-12-2-3-4-3-5-4-1-3-4-5-8-2z" fill="#D9A15A" ${ln}/><path d="M33 20c-4 0-6 4-5 8s4 10 8 9 6-6 4-10-3-7-7-7z" fill="#B57E3E" ${ln}/>`,
  corn: `<path d="M24 6c-6 0-9 10-9 20s4 16 9 16 9-6 9-16-3-20-9-20z" fill="${C.butter}" ${ln}/><g fill="#E9B840"><circle cx="21" cy="16" r="1.6"/><circle cx="27" cy="16" r="1.6"/><circle cx="21" cy="24" r="1.6"/><circle cx="27" cy="24" r="1.6"/><circle cx="21" cy="32" r="1.6"/><circle cx="27" cy="32" r="1.6"/></g><path d="M15 26c-5 6-4 14 3 17M33 26c5 6 4 14-3 17" fill="${C.pea}" ${ln}/>`,
  avocado: `<path d="M24 6c-7 0-9 10-11 16-3 9 2 20 11 20s14-11 11-20C33 16 31 6 24 6z" fill="#4E8B3A" ${ln}/><path d="M24 12c-5 0-7 8-8 12-2 7 2 14 8 14s10-7 8-14c-1-4-3-12-8-12z" fill="#C9E08A"/><circle cx="24" cy="29" r="5" fill="#8A5A3A"/>`,
  olive: `<g fill="#6A7F2E" ${ln}><ellipse cx="17" cy="28" rx="7" ry="9" transform="rotate(-20 17 28)"/><ellipse cx="30" cy="24" rx="7" ry="9" transform="rotate(15 30 24)"/></g><g fill="${C.chili}"><circle cx="17" cy="27" r="2"/><circle cx="30" cy="23" r="2"/></g>`,
  coffee: `<path d="M10 18h24v12a10 10 0 0 1-10 10h-4a10 10 0 0 1-10-10z" fill="${C.white}" ${ln}/><path d="M34 21h3a5 5 0 0 1 0 10h-3" fill="none" ${ln}/><ellipse cx="22" cy="19" rx="11" ry="2.5" fill="#5A321E"/><path d="M18 12c-2-2 2-3 0-6M25 12c-2-2 2-3 0-6" stroke="${C.steam}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
  wine: `<path d="M15 8h18c0 12-4 17-9 17s-9-5-9-17z" fill="#F3E6B5" ${ln}/><path d="M24 25v12M17 40h14" ${ln}/>`,
  pesto: `<path d="M12 18h24v20a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="#5E8F2E" ${ln}/><rect x="10" y="12" width="28" height="7" rx="2" fill="${C.butter}" ${ln}/><rect x="16" y="25" width="16" height="9" rx="2" fill="${C.paper}"/>`,
  sauce: `<path d="M12 18h24v20a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="${C.tomato}" ${ln}/><rect x="10" y="12" width="28" height="7" rx="2" fill="${C.butter}" ${ln}/><rect x="16" y="25" width="16" height="9" rx="2" fill="${C.paper}"/>`,
  pickle: `<path d="M14 12c6-6 20 8 22 18s-6 14-12 8S8 18 14 12z" fill="#7A9A3A" ${ln}/><g fill="#B9C86A"><circle cx="18" cy="16" r="1.2"/><circle cx="26" cy="24" r="1.2"/><circle cx="30" cy="34" r="1.2"/></g>`,
  water: `<path d="M24 6c-6 10-12 16-12 23a12 12 0 0 0 24 0c0-7-6-13-12-23z" fill="#9CC3E6" ${ln}/><ellipse cx="19" cy="28" rx="2" ry="4" fill="#fff" opacity=".6"/>`,
  oats: `<path d="M7 24h34c0 10-8 17-17 17S7 34 7 24z" fill="${C.basil}" ${ln}/><path d="M9 24c0-6 7-10 15-10s15 4 15 10z" fill="#E8D3A4" ${ln}/><g fill="#C9A06A"><ellipse cx="17" cy="20" rx="2.5" ry="1.4"/><ellipse cx="25" cy="17" rx="2.5" ry="1.4"/><ellipse cx="31" cy="21" rx="2.5" ry="1.4"/></g>`,
  vanilla: `<path d="M20 8h8v6l3 4v20a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3V18l3-4z" fill="#6B3E22" ${ln}/><rect x="17" y="23" width="14" height="9" fill="${C.paper}"/><path d="M38 8C30 18 30 30 34 42" stroke="#3A1E15" stroke-width="2" fill="none" stroke-linecap="round"/>`,
  celery: `<g stroke-linecap="round"><path d="M16 42l2-28M24 42V12M32 42l-2-28" stroke="#9BCB6B" stroke-width="6"/></g><g fill="${C.pea}"><circle cx="18" cy="12" r="4"/><circle cx="24" cy="9" r="4"/><circle cx="30" cy="12" r="4"/></g>`,
  squash: `<path d="M20 6h8v4c0 5 4 8 4 14 0 7 6 9 6 14 0 4-6 6-14 6s-14-2-14-6c0-5 6-7 6-14 0-6 4-9 4-14z" fill="#E9A048" ${ln}/><path d="M24 6V3" stroke="${C.pea}" stroke-width="3" stroke-linecap="round"/>`,
  gnocchi: `<g fill="#F1D7A0" ${ln}><ellipse cx="15" cy="20" rx="7" ry="5"/><ellipse cx="32" cy="18" rx="7" ry="5"/><ellipse cx="23" cy="31" rx="7" ry="5"/></g><g stroke="#D9A867" stroke-width="1.2"><path d="M12 18v4M15 18v4M18 18v4M29 16v4M32 16v4M35 16v4M20 29v4M23 29v4M26 29v4"/></g>`,
  seeds: `<g fill="${C.sand}" ${ln}><ellipse cx="16" cy="18" rx="3" ry="5" transform="rotate(-30 16 18)"/><ellipse cx="28" cy="15" rx="3" ry="5" transform="rotate(20 28 15)"/><ellipse cx="22" cy="28" rx="3" ry="5" transform="rotate(60 22 28)"/><ellipse cx="33" cy="31" rx="3" ry="5" transform="rotate(-10 33 31)"/><ellipse cx="14" cy="34" rx="3" ry="5" transform="rotate(40 14 34)"/></g>`,
  edamame: `<path d="M8 32c6-12 24-20 34-14-4 12-22 20-34 14z" fill="#8FC77A" ${ln}/><g fill="#5FA34A"><ellipse cx="17" cy="28" rx="4" ry="3.4"/><ellipse cx="26" cy="24" rx="4" ry="3.4"/><ellipse cx="34" cy="20" rx="4" ry="3.4"/></g>`,
  cracker: `<rect x="10" y="10" width="28" height="28" rx="3" fill="#D9A15A" ${ln}/><g fill="#B57E3E"><circle cx="17" cy="17" r="1.3"/><circle cx="24" cy="17" r="1.3"/><circle cx="31" cy="17" r="1.3"/><circle cx="17" cy="24" r="1.3"/><circle cx="24" cy="24" r="1.3"/><circle cx="31" cy="24" r="1.3"/><circle cx="17" cy="31" r="1.3"/><circle cx="24" cy="31" r="1.3"/><circle cx="31" cy="31" r="1.3"/></g>`,
  jar: `<path d="M12 18h24v20a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="${C.cream}" ${ln}/><rect x="10" y="12" width="28" height="7" rx="2" fill="${C.basil}" ${ln}/>`
};

// Ordered keyword rules: first match wins.
const RULES = [
  [/peanut butter|peanuts?|walnut|pecan|pine nut|almond/, 'nuts'],
  [/sesame seed|pumpkin seed|chia|fennel seed/, 'seeds'],
  [/coconut milk/, 'coconut'],
  [/cream cheese|mascarpone|ricotta|cottage|yogurt|sour cream|mayo/, 'tub'],
  [/cocoa/, 'cocoa'],
  [/chocolate/, 'chocolate'],
  [/tuna/, 'fish'],
  [/apple/, 'apple'],
  [/berr|strawberr|raisin/, 'berry'],
  [/stock|broth/, 'stock'],
  [/fish sauce|oyster sauce|soy|tamari|vinegar|sriracha|chili crisp|chili oil|teriyaki|liqueur/, 'bottle'],
  [/sesame oil|olive oil|neutral oil|\boil\b|oil spray/, 'oil'],
  [/egg noodle|udon|ramen|chow mein|noodle/, 'noodles'],
  [/gnocchi/, 'gnocchi'],
  [/spaghetti/, 'pasta'],
  [/orzo|rigatoni|penne|macaroni|fusilli|ditalini|orecchiette|pasta/, 'shortpasta'],
  [/tomato paste|crushed tomato|diced tomato|marinara|salsa|ketchup|mustard(?! powder)/, 'sauce'],
  [/cherry tomato/, 'cherrytom'],
  [/tomato/, 'tomato'],
  [/garlic powder|chili powder|curry powder|curry paste|cumin|paprika|cinnamon|turmeric|coriander|oregano|italian seasoning|mustard powder|thyme|bay lea|nutmeg/, 'spice'],
  [/\bsalt\b|black pepper|pepper$|cracked pepper/, 'shaker'],
  [/chili|jalape|pepper flakes/, 'chili'],
  [/bell pepper|red pepper/, 'pepper'],
  [/green onion|scallion|chive|leek/, 'scallion'],
  [/red onion/, 'redonion'],
  [/onion|shallot/, 'onion'],
  [/garlic/, 'garlic'],
  [/ginger/, 'ginger'],
  [/lemon/, 'lemon'],
  [/lime/, 'lime'],
  [/orange/, 'orange'],
  [/egg/, 'egg'],
  [/butter/, 'butter'],
  [/heavy cream|cream/, 'cream'],
  [/milk/, 'milk'],
  [/parmesan|cheddar|gruy|mozzarella|cheese|feta|halloumi|jack|pecorino/, 'cheese'],
  [/rice/, 'rice'],
  [/chicken/, 'chicken'],
  [/steak|sirloin|flank/, 'steak'],
  [/ground beef|ground turkey|beef|turkey/, 'mince'],
  [/sausage|chorizo/, 'sausage'],
  [/salmon/, 'salmon'],
  [/shrimp|prawn/, 'shrimp'],
  [/tofu/, 'tofu'],
  [/edamame/, 'edamame'],
  [/bean sprout|cabbage|lettuce|bok choy/, 'lettuce'],
  [/bean|chickpea|lentil/, 'beancan'],
  [/basil|parsley|cilantro|mint|herb/, 'herb'],
  [/spinach|kale|arugula|greens/, 'greens'],
  [/potato/, 'potato'],
  [/carrot/, 'carrot'],
  [/celery/, 'celery'],
  [/mushroom/, 'mushroom'],
  [/snap pea|peas/, 'peas'],
  [/broccoli/, 'broccoli'],
  [/cucumber|zucchini/, 'cucumber'],
  [/squash/, 'squash'],
  [/honey|maple|jam/, 'honey'],
  [/banana/, 'banana'],
  [/oats/, 'oats'],
  [/vanilla/, 'vanilla'],
  [/sugar|flour|cornstarch|baking soda|baking powder/, 'bag'],
  [/tortilla|flatbread|pitta|pita/, 'tortilla'],
  [/bread|baguette|ladyfinger/, 'bread'],
  [/graham|shortbread|cracker/, 'cracker'],
  [/corn/, 'corn'],
  [/avocado/, 'avocado'],
  [/olive|caper/, 'olive'],
  [/coffee|espresso/, 'coffee'],
  [/wine/, 'wine'],
  [/pesto/, 'pesto'],
  [/pickle/, 'pickle'],
  [/water/, 'water']
];

export const LABEL = {
  garlic: 'Garlic', onion: 'Onions', redonion: 'Red onion', scallion: 'Green onions', tomato: 'Tomatoes', cherrytom: 'Cherry tomatoes',
  lemon: 'Lemons', lime: 'Limes', orange: 'Oranges', egg: 'Eggs', butter: 'Butter', oil: 'Oil', milk: 'Milk', cream: 'Heavy cream',
  cheese: 'Cheese', tub: 'Yogurt & soft cheese', pasta: 'Spaghetti', shortpasta: 'Short pasta', noodles: 'Noodles', rice: 'Rice',
  chicken: 'Chicken', steak: 'Steak', mince: 'Ground meat', sausage: 'Sausage', salmon: 'Salmon', fish: 'Canned tuna', shrimp: 'Shrimp',
  tofu: 'Tofu', can: 'Cans', beancan: 'Canned beans & lentils', coconut: 'Coconut milk', stock: 'Stock', herb: 'Fresh herbs',
  greens: 'Leafy greens', lettuce: 'Crunchy greens', chili: 'Chili', pepper: 'Bell peppers', potato: 'Potatoes', carrot: 'Carrots',
  mushroom: 'Mushrooms', peas: 'Peas', broccoli: 'Broccoli', cucumber: 'Cucumber & zucchini', ginger: 'Ginger', bottle: 'Soy & sauces',
  honey: 'Honey & maple', bag: 'Flour & sugar', cocoa: 'Cocoa', chocolate: 'Chocolate', berry: 'Berries', banana: 'Bananas', apple: 'Apples',
  spice: 'Spices', shaker: 'Salt & pepper', bread: 'Bread', tortilla: 'Tortillas & flatbreads', nuts: 'Nuts & nut butter', corn: 'Corn',
  avocado: 'Avocado', olive: 'Olives & capers', coffee: 'Coffee', wine: 'Wine', pesto: 'Pesto', sauce: 'Tomato sauces', pickle: 'Pickles',
  water: 'Water', oats: 'Oats', vanilla: 'Vanilla', celery: 'Celery', squash: 'Squash', gnocchi: 'Gnocchi', seeds: 'Seeds',
  edamame: 'Edamame', cracker: 'Crackers', jar: 'Pantry'
};

export function iconKey(item) {
  const s = item.toLowerCase();
  for (const [re, k] of RULES) if (re.test(s)) return k;
  return 'jar';
}
export const icon = key => svg(I[key] || I.jar);

/* ---------- Dish illustrations (200x150) ---------- */
function rng(seed) {
  let h = 2166136261;
  for (const ch of seed) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507), h = Math.imul(h ^ (h >>> 13), 3266489909), (h ^= h >>> 16) >>> 0) / 4294967296);
}
const sc = `stroke="${C.ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;

function scatter(r, cx, cy, rx, ry, colors, n, size = [4, 8]) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * d, y = cy + Math.sin(a) * ry * d;
    const s = size[0] + r() * (size[1] - size[0]);
    const col = colors[i % colors.length];
    out += r() < .7
      ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${s.toFixed(1)}" fill="${col}"/>`
      : `<rect x="${(x - s).toFixed(1)}" y="${(y - s / 2.4).toFixed(1)}" width="${(s * 2).toFixed(1)}" height="${(s / 1.2).toFixed(1)}" rx="${(s / 3).toFixed(1)}" fill="${col}" transform="rotate(${Math.round(r() * 180)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return out;
}
function leaves(r, cx, cy, rx, ry, n = 3) {
  let out = '';
  for (let i = 0; i < n; i++) {
    const x = cx + (r() - .5) * rx * 2, y = cy + (r() - .5) * ry * 2, rot = Math.round(r() * 360);
    out += `<path d="M${x} ${y}c-6-2-9-7-8-12 6 0 9 5 8 12z" fill="${C.pea}" transform="rotate(${rot} ${x} ${y})"/>`;
  }
  return out;
}
function waves(cx, cy, w, color, rows = 3) {
  let out = '';
  for (let k = 0; k < rows; k++) {
    let d = `M${cx - w / 2} ${cy + k * 7 - 7}`;
    for (let x = 0; x < w; x += 12) d += ` q3 -6 6 0 t6 0`;
    out += `<path d="${d}" fill="none" stroke="${color}" stroke-width="4.5" stroke-linecap="round"/>`;
  }
  return out;
}
const steamLines = (xs, y, col = C.steam) => `<g fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round">${xs.map(x => `<path d="M${x} ${y}c-6-6 6-10 0-17c-5-6 4-10 0-15"/>`).join('')}</g>`;

export function dish(spec, seed) {
  const [v, base = C.butter, bitsStr = '', extra = ''] = spec.split('|');
  const bits = bitsStr ? bitsStr.split(',') : [];
  const r = rng(seed);
  const has = k => extra.split(',').includes(k);
  let b = `<ellipse cx="100" cy="140" rx="78" ry="7" fill="${C.ink}" opacity=".12"/>`;
  switch (v) {
    case 'bowl':
      if (has('steam')) b += steamLines([78, 100, 122], 46);
      b += `<path d="M24 78h152c0 38-34 60-76 60S24 116 24 78z" fill="${C.chili}" ${sc}/>`;
      b += `<ellipse cx="100" cy="78" rx="76" ry="16" fill="${base}" ${sc}/>`;
      if (has('noodles')) b += waves(100, 76, 110, has('lightnoodle') ? '#FBE7AE' : '#E9C46A');
      b += scatter(r, 100, 77, 60, 9, bits, bits.length ? 12 : 0, [3.5, 7]);
      if (has('herb')) b += leaves(r, 100, 76, 50, 6, 4);
      if (has('chopsticks')) b += `<path d="M150 20l-46 58M166 26l-52 54" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
      if (has('spoon')) b += `<path d="M156 30l-38 46" stroke="${C.basil}" stroke-width="7" stroke-linecap="round"/><ellipse cx="160" cy="24" rx="9" ry="13" fill="${C.basil}" transform="rotate(40 160 24)"/>`;
      break;
    case 'plate':
      b += `<ellipse cx="100" cy="100" rx="88" ry="34" fill="${C.white}" ${sc}/><ellipse cx="100" cy="98" rx="66" ry="24" fill="${C.cream}"/>`;
      b += `<ellipse cx="100" cy="92" rx="54" ry="18" fill="${base}" ${sc}/>`;
      if (has('noodles')) b += waves(100, 92, 84, has('lightnoodle') ? '#FBE7AE' : '#E9C46A');
      if (has('fillet')) b += `<path d="M62 84c10-14 50-16 74-6 6 6 0 16-12 18-22 4-56 2-62-12z" fill="${has('salmon') ? '#F08A5D' : '#E6A55A'}" ${sc}/>` + (has('salmon') ? `<g stroke="${C.white}" stroke-width="2.4" fill="none"><path d="M84 78c-3 5-3 11 0 16M100 76c-3 5-3 12 0 18M116 77c-3 5-3 11 0 16"/></g>` : `<path d="M74 86l52-4" stroke="#B5743A" stroke-width="3" stroke-linecap="round"/>`);
      if (has('meatballs')) b += [[78, 88], [100, 82], [122, 88], [90, 98], [112, 98]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#9A4A32" ${sc}/>`).join('');
      if (has('slices')) b += [70, 88, 106, 124].map(x => `<rect x="${x}" y="78" width="14" height="24" rx="4" fill="#B5583A" transform="rotate(12 ${x + 7} 90)" ${sc}/>`).join('');
      if (has('wrap')) b += `<path d="M48 104c0-30 40-44 104-30 4 8-4 24-28 32-30 10-60 10-76-2z" fill="#F1D7A0" ${sc}/><path d="M56 98c16-18 50-24 84-20" stroke="${C.pea}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M60 102c18-14 48-18 78-14" stroke="${C.chili}" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="6 8"/>`;
      if (has('taco')) b += [64, 110].map(x => `<path d="M${x} 96c0-24 34-24 34 0z" fill="#F1D7A0" ${sc}/><path d="M${x + 4} 92c6-10 20-10 26 0" stroke="${C.pea}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${x + 6} 86c6-4 16-4 22 0" stroke="#9A4A32" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('');
      if (has('quesadilla')) b += [0, 1, 2].map(i => `<path d="M100 92l${[-46, 40, -10][i]} ${[-14, -12, 18][i]}a46 18 0 0 1 ${[44, -2, 54][i]} ${[2, 30, -12][i]}z" fill="#E8C37E" ${sc}/>`).join('') + `<circle cx="100" cy="92" r="5" fill="${C.butter}"/>`;
      if (has('pitta')) b += `<path d="M52 100c0-26 28-38 56-36 26 2 44 12 42 26-2 12-30 20-54 20-24 0-44-2-44-10z" fill="#E8C37E" ${sc}/><path d="M66 90c14-14 40-16 66-8" stroke="${C.chili}" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M68 96c14-10 38-12 62-6" stroke="${C.pea}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      if (has('cookies')) b += [[72, 88], [118, 84], [96, 102]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="24" ry="14" fill="#D9A15A" ${sc}/><g fill="#5A321E"><circle cx="${x - 8}" cy="${y - 3}" r="3"/><circle cx="${x + 6}" cy="${y - 5}" r="3"/><circle cx="${x + 2}" cy="${y + 4}" r="3"/></g>`).join('');
      if (has('bars')) b += [[66, 80], [100, 76], [84, 96], [118, 92]].map(([x, y]) => `<rect x="${x - 16}" y="${y - 10}" width="34" height="20" rx="3" fill="#D9A15A" ${sc}/><g fill="${C.white}"><circle cx="${x - 6}" cy="${y - 2}" r="2.5"/><circle cx="${x + 6}" cy="${y + 3}" r="2.5"/></g>`).join('');
      if (has('apples')) b += [76, 124].map(x => `<path d="M${x} 66c-6-4-22-2-22 14 0 14 9 22 22 22s22-8 22-22c0-16-16-18-22-14z" fill="${C.tomato}" ${sc}/><ellipse cx="${x}" cy="70" rx="10" ry="5" fill="#B57E3E"/><path d="M${x} 66c0-6 2-10 6-12" ${sc} fill="none"/>`).join('');
      b += scatter(r, 100, 90, 44, 10, bits, bits.length ? 10 : 0, [3, 6]);
      if (has('herb')) b += leaves(r, 100, 86, 40, 8, 4);
      break;
    case 'pan':
      b += `<rect x="150" y="88" width="48" height="13" rx="6.5" fill="${C.ink}"/>`;
      b += `<ellipse cx="88" cy="94" rx="76" ry="42" fill="${C.ink}"/><ellipse cx="88" cy="90" rx="64" ry="32" fill="${base}"/>`;
      if (has('eggs')) b += [[62, 84], [96, 78], [118, 98], [72, 106]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="14" ry="10" fill="${C.white}"/><circle cx="${x}" cy="${y}" r="6" fill="${C.butter}"/>`).join('');
      if (has('gnocchi')) b += scatter(r, 88, 90, 52, 22, ['#E8C37E', '#D9A15A'], 16, [6, 8]);
      if (has('pieces')) b += scatter(r, 88, 90, 50, 22, ['#E6A55A', '#C98A4A'], 7, [8, 12]);
      if (has('fillet')) b += [[64, 86], [110, 94]].map(([x, y]) => `<path d="M${x - 22} ${y}c6-10 36-12 46-2 2 8-8 12-20 12s-26-2-26-10z" fill="${has('salmon') ? '#D96A3A' : '#E6A55A'}"/>`).join('');
      b += scatter(r, 88, 90, 54, 24, bits, bits.length ? 16 : 0, [4, 8]);
      if (has('herb')) b += leaves(r, 88, 88, 46, 18, 5);
      break;
    case 'pot':
      b += steamLines([76, 100, 124], 40, has('lightsteam') ? '#FFF8EC' : C.steam);
      b += `<rect x="12" y="76" width="24" height="12" rx="6" fill="${C.ink}"/><rect x="164" y="76" width="24" height="12" rx="6" fill="${C.ink}"/>`;
      b += `<path d="M30 66h140v50c0 14-12 24-26 24H56c-14 0-26-10-26-24z" fill="${C.basil}" ${sc}/><rect x="24" y="60" width="152" height="14" rx="7" fill="${C.ink}"/>`;
      b += `<ellipse cx="100" cy="66" rx="70" ry="7" fill="${base}"/>`;
      b += scatter(r, 100, 66, 56, 3, bits, bits.length ? 8 : 0, [2.5, 4]);
      break;
    case 'glass':
      const glassPath = 'M60 30h80l-8 104c-1 6-5 8-10 8H78c-5 0-9-2-10-8z';
      const cid = 'g' + Math.floor(r() * 1e9);
      const layers = (extra.match(/layers=([^,]+)/) || [])[1];
      const cols = layers ? layers.split('/') : [base];
      const top = 50, h = (142 - top) / cols.length;
      b += `<defs><clipPath id="${cid}"><path d="${glassPath}"/></clipPath></defs><path d="${glassPath}" fill="${C.white}"/>`;
      b += `<g clip-path="url(#${cid})">${cols.map((c, i) => `<rect x="50" y="${(top + i * h).toFixed(1)}" width="100" height="${(h + .5).toFixed(1)}" fill="${c}"/>`).join('')}</g>`;
      b += `<path d="${glassPath}" fill="none" ${sc}/>`;
      b += scatter(r, 100, 50, 26, 4, bits, bits.length ? 6 : 0, [4, 7]);
      if (has('herb')) b += leaves(r, 100, 46, 14, 3, 2);
      break;
    case 'mug':
      b += steamLines([86, 108], 38);
      b += `<path d="M150 74h10a18 18 0 0 1 0 36h-10" fill="none" stroke="${C.ink}" stroke-width="8"/>`;
      b += `<path d="M50 60h100v62c0 10-8 18-18 18H68c-10 0-18-8-18-18z" fill="${C.tomato}" ${sc}/>`;
      b += `<ellipse cx="100" cy="60" rx="50" ry="10" fill="${base}" ${sc}/>`;
      b += scatter(r, 100, 58, 34, 4, bits, bits.length ? 6 : 0, [3, 6]);
      if (has('icecream')) b += `<circle cx="100" cy="50" r="18" fill="${C.white}" ${sc}/>`;
      break;
    case 'muffins':
      b += [[56, 100], [100, 92], [144, 100]].map(([x, y]) => `<path d="M${x - 26} ${y - 6}h52l-8 40h-36z" fill="${C.chili}" ${sc}/><path d="M${x - 30} ${y - 6}c0-22 12-30 30-30s30 8 30 30z" fill="#B57E3E" ${sc}/><g fill="#7A4A2E"><circle cx="${x - 10}" cy="${y - 18}" r="3"/><circle cx="${x + 8}" cy="${y - 22}" r="3"/><circle cx="${x + 2}" cy="${y - 12}" r="3"/></g>`).join('');
      break;
    case 'ramekin':
      b += [[64, 96], [136, 96]].map(([x, y]) => `<path d="M${x - 34} ${y - 10}h68v32c0 8-6 12-14 12h-40c-8 0-14-4-14-12z" fill="${C.white}" ${sc}/><path d="M${x - 34} ${y - 10}c0-16 16-24 34-24s34 8 34 24z" fill="${base}" ${sc}/>` + scatter(r, x, y - 18, 22, 6, bits, 6, [3, 6])).join('');
      break;
    default:
      b += `<circle cx="100" cy="80" r="50" fill="${base}"/>`;
  }
  return svg(b, '0 0 200 150');
}

/* ---------- The Eato Neato bowl (small mascot for tips and covers) ---------- */
export const mascot = (w = 60) => `<svg width="${w}" viewBox="0 0 120 110" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="${C.steam}" stroke-width="5" stroke-linecap="round"><path d="M44 30c-6-6 6-10 0-17c-5-6 4-10 0-12"/><path d="M60 26c-6-6 6-10 0-17c-5-6 4-10 0-12"/><path d="M76 30c-6-6 6-10 0-17c-5-6 4-10 0-12"/></g><path d="M18 46C24 28 96 28 102 46z" fill="${C.butter}"/><circle cx="42" cy="40" r="5" fill="${C.pea}"/><circle cx="62" cy="36" r="4" fill="${C.pea}"/><circle cx="78" cy="41" r="4.5" fill="${C.chili}"/><rect x="12" y="44" width="96" height="10" rx="5" fill="#E0502F"/><path d="M16 52C16 88 40 100 60 100s44-12 44-48z" fill="${C.chili}"/><rect x="46" y="98" width="28" height="8" rx="3" fill="${C.rust}"/><g fill="none" stroke="${C.ink}" stroke-width="3.4" stroke-linecap="round"><path d="M38 66q6-6 12 0M70 66q6-6 12 0M52 78q8 8 16 0"/></g><circle cx="36" cy="76" r="5" fill="#F79A84"/><circle cx="84" cy="76" r="5" fill="#F79A84"/></svg>`;

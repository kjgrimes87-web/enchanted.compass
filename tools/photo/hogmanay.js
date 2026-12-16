// Edinburgh's Hogmanay 2026/27: REAL PHOTOS (Wikimedia Commons, credited). No illustrations (PLAYBOOK rule 8).
const { C, photo, ctr, items, render, panel, head, cover } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const o = (sub, mark, dotBg, dotFg) => ({ gap: 16, h: 30, b: 26, sub, mark, dotBg, dotFg });
const foot = (fg, sw) => `<div class="hd" style="color:${fg};bottom:24px">@enchanted.compass</div><div class="sw" style="color:${sw};bottom:24px">SWIPE →</div>`;
const S = {
 'hg-1': cover('hg1.jpg', '42% 50%', 'Hogmanay torchlight procession · Photo: photojenni · CC BY 2.0', 'SCOTLAND · NEW YEAR', CORAL, N, CORAL,
   `Hogmanay in<br><span style="color:${SUN}">Edinburgh</span>`,
   'Torches, a street party and midnight fireworks: what to know for 29 Dec 2026 to 1 Jan 2027.'),

 'hg-2': `${photo('hg2.jpg', 0, 600, '50% 45%', 'Edinburgh Castle · Photo: Ad Meskens · CC BY-SA 3.0')}${ctr(2, N, CORAL)}${panel(CORAL, 600, SUN)}
  ${head('29 DEC · TORCHLIGHT PROCESSION', 'Carry a flame', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Starts 18:30 at The Meadows', 'It runs until about 20:30.'],
    ['Torch voucher: £22', 'Or £8.50 to walk with someone who has a torch.'],
    ['Limited places left', 'Check the age advice when you book.'],
    ['Wind can stop it', 'It was cancelled at the last minute in 2024 because of high winds.'],
  ], o('#FFF1EC', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'hg-3': `${photo('hg3.jpg', 0, 600, '50% 55%', 'Hogmanay stage, Princes Street Gardens, 2013/14 · Photo: Northmetpit · CC BY-SA 3.0')}${ctr(3, N, PLUM)}${panel(PLUM, 600)}
  ${head('30–31 DEC · CONCERTS', 'Live music', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['30 Dec: The Fratellis', 'The “Night Afore” party in West Princes Street Gardens, 18:00.'],
    ['30 Dec: Julie Fowlis', 'Scottish folk singer, with guest Pippa Blundell, 18:00.'],
    ['31 Dec: Underworld', 'In West Princes Street Gardens, with LF System. Doors 20:00, from £79.'],
    ['Gardens rules', 'Ages 12+, under-18s with an adult. No alcohol, no camping chairs.'],
  ], o('#E9E3F5', i => i + 1, i => i % 2 ? CORAL : SUN, i => i % 2 ? '#fff' : INK))}</div>${foot('#fff', SUN)}`,

 'hg-4': `${photo('hg4.jpg', 0, 600, '50% 60%', 'Princes Street at Hogmanay 2013/14 · Photo: Northmetpit · CC BY-SA 3.0')}${ctr(4, N, TEAL)}${panel(TEAL, 600)}
  ${head('31 DEC · STREET PARTY', 'Princes Street', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Gates open 20:00', 'Last entry 23:00. The party ends around 00:50.'],
    ['Tickets £39', '£33 for Edinburgh (EH postcode) residents. Silent disco: £10 extra.'],
    ['Ages 12+ only', 'Under-16s must be with an adult aged 18+.'],
    ['Pick your gate: South, East or West', 'You can’t change it after you buy.'],
  ], o('#E6FAF7', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'hg-5': `${photo('hg5.jpg', 0, 600, '50% 45%', 'New Year fireworks, Edinburgh, 2013 · Photo: M J Richardson · CC BY-SA 2.0')}${ctr(5, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('MIDNIGHT & STREET PARTY RULES', 'What to bring', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px">
  ${items([
    ['Fireworks + Auld Lang Syne at midnight', 'Short firework “teasers” every hour from 21:00.'],
    ['Drinks: plastic or metal, under 500 ml', 'Up to 4 per person. No glass.'],
    ['Small bags only', 'Nothing bigger than A3 (30 × 42 cm). Bags may be searched.'],
    ['Leave at home', 'Umbrellas, drones, sky lanterns, flares, fireworks and dogs (assistance dogs are fine).'],
  ], o('#4A4030', i => i + 1, i => i % 2 ? INK : CORAL, () => '#fff'))}</div>${foot(INK, CORAL)}`,

 'hg-6': `${photo('hg6.jpg', 0, 520, '50% 40%', 'Edinburgh Castle from the Grassmarket · Photo: Kevin Gibbons · CC BY 2.0')}${ctr(6, N, JADE)}${panel(CREAM, 520, JADE)}
  ${head('GOOD TO KNOW', 'Before you go', JADE, INK, 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:745px">
  ${items([
    ['Buy only from official sellers', 'edinburghshogmanay.com, Ticketmaster, Tickets Scotland. Resales aren’t valid.'],
    ['Weather can cancel events', 'High winds stopped the 2024/25 Street Party. Watch for updates.'],
    ['1 Jan: First Footin’', 'A free trail of live music around the city.'],
    ['Plan your way home', 'Check Lothian Buses and Edinburgh Trams for New Year services.'],
  ], { gap: 16, h: 30, b: 26, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1196px;text-align:center;font:900 42px/1.2 Fraunces">Torches, street party or fireworks?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/hg/');

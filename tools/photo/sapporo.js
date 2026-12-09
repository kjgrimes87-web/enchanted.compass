// Sapporo Snow Festival 2027 (Japan): REAL PHOTOS (Wikimedia Commons, credited). No illustrations (PLAYBOOK rule 8).
const { C, photo, ctr, items, render, panel, head, cover } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const o = (sub, mark, dotBg, dotFg) => ({ gap: 16, h: 30, b: 26, sub, mark, dotBg, dotFg });
const foot = (fg, sw) => `<div class="hd" style="color:${fg};bottom:24px">@enchanted.compass</div><div class="sw" style="color:${sw};bottom:24px">SWIPE →</div>`;
const S = {
 'sa-1': cover('sa3.jpg', '50% 50%', 'Odori site, 2014 · Photo: t-konno · CC BY-SA 3.0', 'JAPAN · FEBRUARY 2027', AEGEAN, N, AEGEAN,
   `Sapporo<br><span style="color:${SUN}">Snow Festival</span>`,
   '4–11 February 2027 in Hokkaido, Japan. Free to visit, but book your hotel now.'),

 'sa-2': `${photo('sa2.jpg', 0, 600, '50% 62%', 'Odori Park during the festival, 2007 · Photo: Eckhard Pecher · CC BY 2.5')}${ctr(2, N, AEGEAN)}${panel(AEGEAN, 600)}
  ${head('THE BASICS', 'Eight days, three sites', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['4–11 February 2027', 'The 77th festival. All three sites run on the same dates.'],
    ['Free to enter', 'Food, drinks and souvenirs cost extra.'],
    ['It began in 1950', 'Local school students built six snow statues in Odori Park.'],
    ['About 2.39 million visitors', 'That was the 2024 festival.'],
  ], o('#E3EEFF', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'sa-3': `${photo('sa6.jpg', 0, 600, '50% 60%', 'Odori site and TV Tower, 2007 · Photo: Materialscientist · CC BY-SA 3.0')}${ctr(3, N, PLUM)}${panel(PLUM, 600)}
  ${head('ODORI SITE', 'Snow, ice and lights', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['In Odori Park, central Sapporo', 'From West 1-chome to West 11-chome.'],
    ['Five large snow sculptures', 'Plus medium and small ones (the 2027 plan).'],
    ['Lit up until 22:00', 'These were the 2025 hours. Check snowfes.com for 2027.'],
    ['Nearly 30,000 tonnes of snow', 'That is how much a typical year uses.'],
  ], o('#E9E3F5', i => i + 1, i => i % 2 ? CORAL : SUN, i => i % 2 ? '#fff' : INK))}</div>${foot('#fff', SUN)}`,

 'sa-4': `${photo('sa4.jpg', 0, 600, '50% 0%', 'Susukino site, 2016 · Photo: Ominae · CC BY-SA 4.0')}${ctr(4, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('SUSUKINO SITE', 'Ice on the streets', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px">
  ${items([
    ['Ice sculptures on the street', 'Ekimae-dori, from South 4-jo to South 6-jo, in the nightlife district.'],
    ['About 100 ice sculptures', 'Carved from clear blocks of ice.'],
    ['Lit up until 23:00', 'Until 22:00 on the last day (2025 hours).'],
  ], { ...o('#4A4030', () => '★', i => i % 2 ? INK : CORAL, () => '#fff'), gap: 22 })}</div>${foot(INK, CORAL)}`,

 'sa-5': `${photo('sa5.jpg', 0, 600, '50% 45%', 'Tube slides at Tsudome, 2020 · Photo: 禁樹なずな · CC BY-SA 4.0')}${ctr(5, N, TEAL)}${panel(TEAL, 600)}
  ${head('TSUDOME SITE', 'Slides and snow play', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Big tube slides and snow rafting', 'Great for children. Food stalls and rest areas indoors.'],
    ['Daytime only: 10:00–16:00', 'These were the 2025 hours.'],
    ['At Sapporo Community Dome', 'In Higashi-ku, a walk from Sakaemachi subway station.'],
  ], { ...o('#E6FAF7', () => '→', () => SUN, () => INK), gap: 22 })}</div>${foot('#fff', SUN)}`,

 'sa-6': `${photo('sa4b.jpg', 0, 520, '50% 35%', 'Susukino site, 2016 · Photo: Ominae · CC BY-SA 4.0')}${ctr(6, N, JADE)}${panel(CREAM, 520, JADE)}
  ${head('PLAN AHEAD', 'Before you go', JADE, INK, 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:745px">
  ${items([
    ['Book your hotel now', 'Rooms in Sapporo sell out fast for the festival.'],
    ['Hotel tax: ¥300–¥1,000', 'Per person, per night, since 1 April 2026 (Hokkaido + Sapporo City).'],
    ['Airport train: 33–37 min, ¥1,230', 'JR Airport trains, New Chitose Airport to Sapporo.'],
    ['About −2°C in February', 'Pavements are icy: wear boots with good grip.'],
  ], { gap: 12, h: 29, b: 25, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1165px;text-align:center;font:900 42px/1.2 Fraunces">Snow or ice: which site would you see first?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/sap/');

// Hallstatt in winter (Austria): REAL PHOTOS (Wikimedia Commons, credited). No illustrations (PLAYBOOK rule 8).
const { C, photo, ctr, items, render, panel, head, cover } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const o = (sub, mark, dotBg, dotFg) => ({ gap: 16, h: 30, b: 26, sub, mark, dotBg, dotFg });
const foot = (fg, sw) => `<div class="hd" style="color:${fg};bottom:24px">@enchanted.compass</div><div class="sw" style="color:${sw};bottom:24px">SWIPE →</div>`;
const S = {
 'ha-1': cover('ha1.jpg', '72% 50%', 'Hallstatt in winter · Photo: Thomas Fabian · CC BY-SA 2.0', 'AUSTRIA · WINTER', TEAL, N, TEAL,
   `Hallstatt<br>in <span style="color:${SUN}">winter</span>`,
   'The lakeside salt town under snow: how to get there, what is open, and the rules.'),

 'ha-2': `${photo('ha2.jpg', 0, 600, '50% 62%', 'Hallstatt in December · Photo: Evgenia Jarabik · CC BY-SA 4.0')}${ctr(2, N, AEGEAN)}${panel(AEGEAN, 600)}
  ${head('WHY GO', 'A salt town on a lake', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['UNESCO World Heritage', 'Part of the Hallstatt-Dachstein / Salzkammergut Cultural Landscape.'],
    ['Salt mined here for over 3,000 years', 'Salt made the town rich until the mid-20th century.'],
    ['A tiny village', 'About 770 people live here (2019 figure).'],
    ['Up to 10,000 day visitors', 'On the busiest days (2019 figure).'],
  ], o('#E3EEFF', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'ha-3': `${photo('ha3.jpg', 0, 600, '62% 50%', 'Lake Hallstatt · Photo: Ioan Sendroiu · CC0')}${ctr(3, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('GETTING THERE', 'Train, boat or bus', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px">
  ${items([
    ['Train to Hallstatt station', 'It is across the lake. A ferry meets the trains: €4 one way, cash only.'],
    ['The ferry can be cancelled', 'In bad weather. Check before you travel.'],
    ['Bus from Bad Ischl', 'Lines 542 and 543 to the Hallstatt Lahn stop.'],
    ['No cars in the old centre', 'Park at P1 (open all year): €5 for 1 hour, €15 for 7–12 hours.'],
  ], o('#4A4030', i => i + 1, i => i % 2 ? INK : CORAL, () => '#fff'))}</div>${foot(INK, CORAL)}`,

 'ha-4': `${photo('ha4.jpg', 0, 600, '50% 96%', '')}<div class="cr" style="top:60px;left:72px;right:auto">View from above Hallstatt, Dec 2023 · Photo: MarinaBaranova · CC BY-SA 4.0</div>${ctr(4, N, PLUM)}${panel(PLUM, 600)}
  ${head('SALT MINE + SKYWALK', 'Above the rooftops', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['New funicular since 29 Aug 2026', 'Up to the Skywalk, about 350 m above the village.'],
    ['Funicular return: €29', 'Ages 4–15: €14. With the salt mine tour: €49 / €23.'],
    ['Winter: 9:00–16:30', 'Closed 24 and 31 Dec. No hours listed yet for 7–29 Jan 2027.'],
    ['Mine tour: 90 min, about 8°C', 'Registration needed. Footpath closed since 1&nbsp;Dec&nbsp;2026.'],
  ], o('#E9E3F5', i => i + 1, i => i % 2 ? CORAL : SUN, i => i % 2 ? '#fff' : INK))}</div>${foot('#fff', SUN)}`,

 'ha-5': `${photo('ha5.jpg', 0, 600, '50% 30%', 'Beinhaus (bone house), Hallstatt · Photo: Wolfgang Sauber · CC BY-SA 4.0')}${ctr(5, N, TEAL)}${panel(TEAL, 600)}
  ${head('THE BONE HOUSE', 'Painted skulls', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['At the Catholic parish church', 'Many skulls are painted with names, dates and flowers.'],
    ['Winter: Wed–Sun, 11:30–15:30', '1 Nov to 31 Mar. Closed Monday and Tuesday.'],
    ['€2 for adults', 'Cash only. Hours can change.'],
  ], { ...o('#E6FAF7', () => '→', () => SUN, () => INK), gap: 22 })}</div>${foot('#fff', SUN)}`,

 'ha-6': `${photo('ha1b.jpg', 0, 520, '50% 62%', 'Hallstatt in winter · Photo: Daniela Castro · CC0')}${ctr(6, N, JADE)}${panel(CREAM, 520, JADE)}
  ${head('GOOD TO KNOW', 'Before you go', JADE, INK, 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:745px">
  ${items([
    ['Tour buses must book a slot', '€126 per bus (from 1 May 2026). Stay at least 2 h 20 min.'],
    ['Winter shuttle from car park P1', 'Daily 09:00–19:00. Car park P2 is closed in winter.'],
    ['Please, no drones', 'The village asks visitors not to fly drones over it.'],
  ], { gap: 28, h: 30, b: 26, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1125px;text-align:center;font:900 44px/1.2 Fraunces">Would you visit Hallstatt in the snow?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/hal/');

// Finnish Lapland winter activities: REAL PHOTOS (Wikimedia Commons, credited). No illustrations (PLAYBOOK rule 8).
const { C, photo, ctr, items, render, panel, head, cover } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const o = (sub, mark, dotBg, dotFg) => ({ gap: 16, h: 30, b: 26, sub, mark, dotBg, dotFg });
const foot = (fg, sw) => `<div class="hd" style="color:${fg};bottom:24px">@enchanted.compass</div><div class="sw" style="color:${sw};bottom:24px">SWIPE →</div>`;
const S = {
 'la-1': cover('la1.jpg', '55% 50%', 'Husky sled, Saariselkä · Photo: KotaiB · CC BY-SA 4.0', 'FINLAND · WINTER', AEGEAN, N, AEGEAN,
   `Lapland<br>in <span style="color:${SUN}">winter</span>`,
   'Huskies, reindeer, snowmobiles and Santa: what to know before you book.'),

 'la-2': `${photo('la2.jpg', 0, 600, '50% 55%', 'Husky safari, Finland · Photo: Markus Trienke · CC BY-SA 2.0')}${ctr(2, N, TEAL)}${panel(TEAL, 600)}
  ${head('HUSKY SAFARIS', 'Drive your own team', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Taster trip: about 4 hours, ~20 km', 'You get full instruction on driving the dogs.'],
    ['Overnight trips: 2–5 days', '25–40 km a day, your own team of 4–6 dogs. Often 18+ only.'],
    ['Family trips: about 17 km', 'Children ride in the guide’s sled.'],
    ['Warm overalls and boots included', 'On most trips. Season: December to late March.'],
  ], o('#E6FAF7', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'la-3': `${photo('la3.jpg', 0, 600, '50% 8%', 'Reindeer farm, Inari · Photo: Manfred Werner (Tsui) · CC BY-SA 3.0')}${ctr(3, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('REINDEER', 'Meet the locals', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px">
  ${items([
    ['Reindeer graze freely in the north', 'The herding area is split into 54 herding cooperatives.'],
    ['Sleigh ride + farm visit', 'Example in Rovaniemi: a 30-min ride and a farm visit, from €160.'],
    ['Learn about Sámi culture', 'The Sámi are an Indigenous people. Visit the Siida museum in Inari.'],
    ['Give reindeer space', 'Don’t disturb them, keep dogs away, and drive with care.'],
  ], o('#4A4030', i => i + 1, i => i % 2 ? INK : CORAL, () => '#fff'))}</div>${foot(INK, CORAL)}`,

 'la-4': `${photo('la4.jpg', 0, 600, '50% 70%', 'Snowmobile at dusk, Finland · Photo: Timo Newton-Syms · CC BY-SA 2.0')}${ctr(4, N, PLUM)}${panel(PLUM, 600)}
  ${head('SNOWMOBILES', 'Know the rules', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Finnish law: age 15+', 'And at least a T-class licence on official routes and to cross roads.'],
    ['Safari firms ask for more', 'Most want drivers aged 18+ with a full driving licence.'],
    ['Helmets for driver and passenger', 'Max one passenger. Safest on a guided safari.'],
    ['Speed limits', '60 km/h on land, 80 km/h on frozen lakes, 40 km/h pulling a sled.'],
  ], o('#E9E3F5', i => i + 1, i => i % 2 ? CORAL : SUN, i => i % 2 ? '#fff' : INK))}</div>${foot('#fff', SUN)}`,

 'la-5': `${photo('la5.jpg', 0, 600, '50% 50%', 'Arctic Circle line, Santa Claus Village · Photo: Pete (comedynose) · CC BY 2.0')}${ctr(5, N, CORAL)}${panel(CORAL, 600, SUN)}
  ${head('SANTA CLAUS VILLAGE', 'On the Arctic Circle', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Open every day of the year', 'About 8 km north of Rovaniemi. Bus 8 from the station and centre.'],
    ['Meeting Santa is free', 'Office: 8:00–20:00 to 3 Jan 2027, then 9:00–18:00 to 31 Mar.'],
    ['Arctic Circle certificate', 'At the tourist info: 8:00–19:00 in Dec, 9:00–18:00 in Jan.'],
    ['24–25 Dec: check each business', 'Some shops and cafés close or open shorter hours.'],
  ], o('#FFF1EC', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'la-6': `${photo('la6.jpg', 0, 520, '50% 55%', 'Reindeer farm, Inari · Photo: Manfred Werner (Tsui) · CC BY-SA 3.0')}${ctr(6, N, JADE)}${panel(CREAM, 520, JADE)}
  ${head('GOOD TO KNOW', 'Before you go', JADE, INK, 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:745px">
  ${items([
    ['Polar night in Rovaniemi', 'Around 21–22 Dec the sun doesn’t rise. Dec daylight: ~2.5 h.'],
    ['Very cold', 'Rovaniemi: about −20 to −10°C in Dec, −30 to −15°C in Jan.'],
    ['Book responsible local firms', 'Look for the Sustainable Travel Finland label.'],
    ['Private yards are for residents', 'Ask before you photograph people.'],
  ], { gap: 20, h: 30, b: 26, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1168px;text-align:center;font:900 42px/1.2 Fraunces">Huskies, reindeer or snowmobile: which first?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/lap/');

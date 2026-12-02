// Wieliczka Salt Mine (Poland): REAL PHOTOS (Wikimedia Commons, credited)
const { C, photo, ctr, items, render, panel, chip, head } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const S = {
 'wi-1': `${photo('wi3.jpg', 0, 820, '50% 50%', 'St Kinga’s Chapel · Photo: Андрей Романенко · CC BY-SA 4.0')}
  <div class="tag" style="background:${CORAL}">POLAND · INDOOR TRIP</div>${ctr(1, N, AEGEAN)}
  <div style="position:absolute;left:0;right:0;top:820px;bottom:0;background:${INK};border-top:10px solid ${SUN}"></div>
  <div style="position:absolute;left:72px;right:72px;top:885px;color:#fff">
    <div style="font:900 92px/0.98 Fraunces;letter-spacing:-2px">A chapel carved<br>from <span style="color:${SUN}">salt</span></div>
    <div style="font:500 32px/1.34 Inter;margin-top:20px;color:#DCE9FF">Wieliczka Salt Mine near Kraków: a perfect winter day trip, deep underground.</div></div>
  <div class="hd" style="color:#fff;bottom:32px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:32px">SWIPE →</div>`,

 'wi-2': `${photo('wx0.jpg', 0, 600, '50% 50%', 'Horse-powered winch · Photo: Kriskros · CC BY-SA 3.0 PL')}${ctr(2, N, AEGEAN)}${panel(AEGEAN, 600)}
  ${head('THE STORY', '700+ years of salt', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:860px;color:#fff">
  ${items([
    ['Mined since the 13th century', 'Salt production stopped in 1996.'],
    ['On UNESCO’s first list, in 1978', 'Today listed with the Bochnia mine and Wieliczka’s Saltworks Castle.'],
    ['Built by miners, by hand', 'Chambers, chapels and statues, all cut from rock salt.'],
  ], { gap: 22, h: 31, b: 27, sub: '#E3EEFF', mark: i => i + 1, dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff;bottom:30px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:30px">SWIPE →</div>`,

 'wi-3': `${photo('wx8.jpg', 0, 600, '50% 40%', 'Salt formations · Photo: Piotrus · CC BY-SA 3.0')}${ctr(3, N, TEAL)}${panel(TEAL, 600)}
  ${head('THE TOURIST ROUTE', 'What to expect', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['3.5 km on foot, 2–3 hours', 'Guided only. You can’t leave your group.'],
    ['About 800 steps', 'About 380 of them on the way down at the start.'],
    ['64 m to 135 m deep', 'A lift brings everyone back up.'],
    ['17–18°C all year', 'Bring a light layer and comfy shoes.'],
  ], { gap: 16, h: 30, b: 26, sub: '#E6FAF7', mark: () => '✓', dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff;bottom:26px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:26px">SWIPE →</div>`,

 'wi-4': `${photo('wi6.jpg', 0, 600, '50% 45%', 'St Anthony’s Chapel · Photo: Bjoertvedt · CC BY-SA 4.0')}${ctr(4, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('THE HIGHLIGHT', 'St Kinga’s Chapel', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px">
  ${items([
    ['About 101 m underground', 'Nearly 1,000 m² and 12 m high.'],
    ['Everything is salt', 'Floor, altars, chandeliers. Miners carved all the sculptures.'],
    ['Dug out from 1896', 'The mine has other chapels too, like St Anthony’s in the photo.'],
    ['Lunch at 125 m', 'There is an underground restaurant on the route.'],
  ], { gap: 16, h: 30, b: 26, sub: '#4A4030', mark: () => '★', dotBg: () => INK, dotFg: () => SUN })}</div>
  <div class="hd" style="bottom:26px">@enchanted.compass</div><div class="sw" style="color:${CORAL};bottom:26px">SWIPE →</div>`,

 'wi-5': `${photo('wl1.jpg', 0, 520, '50% 60%', 'Erazm Barącz Chamber · Photo: ErwinMeier · CC BY-SA 4.0')}${ctr(5, N, PLUM)}${panel(PLUM, 520)}
  ${head('TICKETS · TO 31 DEC 2026', 'Prices and hours', SUN, '#fff', 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:740px;display:flex;gap:18px;color:${INK}">
    ${[['143 zł', 'Adult'], ['121 zł', 'Reduced'], ['430 zł', 'Family 2+2']].map((p, i) => `<div style="flex:1;background:${[SUN, CREAM, CREAM][i]};border-radius:22px;padding:16px 10px;text-align:center;box-shadow:0 6px 0 ${CORAL}"><div style="font:900 50px/1.05 Fraunces">${p[0]}</div><div style="font:700 24px Inter;margin-top:4px">${p[1]}</div></div>`).join('')}</div>
  <div style="position:absolute;left:72px;right:72px;top:905px;color:#fff;font:500 23px/1.3 Inter;text-align:center;color:#E9E3F5">Tour in a foreign language, low season. Family 2+1: 358 zł. Under-4s free. From January, check the new prices.</div>
  <div style="position:absolute;left:72px;right:72px;top:1000px;color:#fff">
  ${items([
    ['Open 09:00–17:00', 'Closed 24–25 Dec, 1 Jan, Easter Sunday and 1 Nov.'],
    ['Book online', 'Not required, but foreign-language tours can fill up.'],
  ], { gap: 14, h: 29, b: 25, sub: '#E9E3F5', mark: () => '!', dotBg: i => [SUN, CORAL][i], dotFg: i => [INK, '#fff'][i] })}</div>
  <div class="hd" style="color:#fff;bottom:22px;font-size:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:22px;font-size:24px">SWIPE →</div>`,

 'wi-6': `${photo('wm0.jpg', 0, 560, '50% 50%', 'Daniłowicz Shaft · Photo: Ingo Mehling · CC BY-SA 4.0')}${ctr(6, N, JADE)}${panel(CREAM, 560, JADE)}
  ${head('GETTING THERE', 'From Kraków', JADE, INK, 600)}</div>
  <div style="position:absolute;left:72px;right:72px;top:790px">
  ${items([
    ['Train SKA1: about 25 min', 'Kraków Główny → Wieliczka Rynek-Kopalnia, then a short walk. The same line runs from Kraków airport.'],
    ['Bus 304: about 40 min', 'From Kraków’s main station area.'],
    ['Wheelchair users', 'A shorter route on Levels II–III. Book ahead by email.'],
  ], { gap: 18, h: 30, b: 25, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1192px;text-align:center;font:900 44px/1.2 Fraunces">Would you go 135 m underground?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/wie/');

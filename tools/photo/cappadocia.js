// Cappadocia in winter (Türkiye): REAL PHOTOS (Wikimedia Commons, credited). No illustrations (PLAYBOOK rule 8).
const { C, photo, ctr, items, render, panel, head, cover } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const S = {
 'cp-1': cover('cp1.jpg', '50% 30%', 'Göreme in winter · Photo: Kubilay Bal · CC BY-SA 4.0', 'TÜRKİYE · WINTER', CORAL, N, CORAL,
   `Cappadocia<br>under <span style="color:${SUN}">snow</span>`,
   'Fairy chimneys, balloons and underground cities: what to know before a winter trip.'),

 'cp-2': `${photo('cp2.jpg', 0, 600, '50% 34%', 'Uçhisar in winter · Photo: Rayclover · CC BY-SA 4.0')}${ctr(2, N, AEGEAN)}${panel(AEGEAN, 600)}
  ${head('WHY WINTER', 'Quiet, cold and white', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['UNESCO World Heritage since 1985', 'Göreme National Park and the Rock Sites of Cappadocia.'],
    ['December: about 6°C by day, −1°C at night', 'January: about 4°C by day, −4°C at night (Nevşehir averages).'],
    ['Rain or snow on about 12 days a month', 'In December and January. Snow is likely but never guaranteed.'],
    ['Short, grey days', 'Only about 3 hours of sunshine a day on average.'],
  ], { gap: 14, h: 29, b: 25, sub: '#E3EEFF', mark: i => i + 1, dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff;bottom:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:24px">SWIPE →</div>`,

 'cp-3': `${photo('cp3.jpg', 0, 600, '50% 40%', 'Near Göreme at dawn · Photo: MusikAnimal · CC BY-SA 4.0')}${ctr(3, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('HOT-AIR BALLOONS', 'Have a plan B', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px">
  ${items([
    ['Weather decides, every morning', 'Balloons fly only when the aviation authority (SHGM) says it is safe.'],
    ['About 220 flying days a year', 'But only 90 from January to June 2026, after a wet, windy winter.'],
    ['Grounded for days', 'In February 2025, wind, rain and fog stopped flights 13 days in a row.'],
    ['Book your first morning', 'Then you have spare days. Ask about refunds before you pay.'],
  ], { gap: 14, h: 29, b: 25, sub: '#4A4030', mark: () => '!', dotBg: i => i % 2 ? INK : CORAL, dotFg: () => '#fff' })}</div>
  <div class="hd" style="bottom:24px">@enchanted.compass</div><div class="sw" style="color:${CORAL};bottom:24px">SWIPE →</div>`,

 'cp-4': `${photo('cp4.jpg', 0, 600, '50% 50%', 'Derinkuyu · Photo: Nevit Dilmen · CC BY-SA 3.0')}${ctr(4, N, PLUM)}${panel(PLUM, 600)}
  ${head('COLD OUTSIDE?', 'Go underground', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Derinkuyu: about 85 m deep', 'Stables, cellars, a church and a school, all cut into the rock.'],
    ['Only about 10% is open', 'It opened to visitors in 1965.'],
    ['Winter: 08:00–17:00 every day', 'Ticket office closes at 16:15.'],
    ['€13 for foreign visitors aged 8+', 'Under 8: free. Passages are low and narrow.'],
  ], { gap: 14, h: 29, b: 25, sub: '#E9E3F5', mark: i => i + 1, dotBg: i => i % 2 ? CORAL : SUN, dotFg: i => i % 2 ? '#fff' : INK })}</div>
  <div class="hd" style="color:#fff;bottom:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:24px">SWIPE →</div>`,

 'cp-5': `${photo('cp5.jpg', 0, 600, '50% 50%', 'Göreme Open-Air Museum · Photo: Bernard Gagnon · CC BY-SA 3.0')}${ctr(5, N, TEAL)}${panel(TEAL, 600)}
  ${head('GÖREME OPEN-AIR MUSEUM', 'Painted rock churches', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['A monastery valley in the rock', 'Monks lived here from the 4th to the 13th century.'],
    ['Winter: 08:00–17:00 every day', 'Ticket office closes at 16:15.'],
    ['€20 for foreign visitors aged 8+', 'Under 8: free.'],
    ['Museum Pass Cappadocia: €65', '10+ state sites in Nevşehir and Aksaray for 3 days (not night visits).'],
  ], { gap: 14, h: 29, b: 25, sub: '#E6FAF7', mark: () => '→', dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff;bottom:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:24px">SWIPE →</div>`,

 'cp-6': `${photo('cp6.jpg', 0, 520, '50% 45%', 'Ortahisar in January · Photo: Theugursevinc · CC BY-SA 4.0')}${ctr(6, N, JADE)}${panel(CREAM, 520, JADE)}
  ${head('GOOD TO KNOW', 'Before you go', JADE, INK, 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:745px">
  ${items([
    ['Two airports', 'Nevşehir Kapadokya (NAV) and Kayseri (ASR).'],
    ['Skiing nearby', 'Erciyes, near Kayseri: 41 runs, 112 km. Opening depends on snow.'],
    ['Pack for ice', 'Warm layers, waterproof boots and good grip.'],
    ['Safety', 'The UK advises against travel within 10 km of the Syria border. Cappadocia is far from it.'],
  ], { gap: 12, h: 29, b: 25, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1205px;text-align:center;font:900 44px/1.2 Fraunces">Snow or summer: when would you go?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/cap/');

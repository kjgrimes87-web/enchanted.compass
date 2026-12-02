// Northern lights in Europe, winter 2026-27: REAL PHOTOS (Wikimedia Commons, credited)
const { C, photo, ctr, items, render, panel, chip, head } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const MINT = '#8DF5B5';
const S = {
 'au-1': `${photo('nt2.jpg', 0, 820, '50% 40%', 'Kvaløya, Tromsø · Photo: Alshemal Norway · CC BY 4.0')}
  <div class="tag" style="background:${CORAL}">EUROPE · WINTER 2026–27</div>${ctr(1, N, AEGEAN)}
  <div style="position:absolute;left:0;right:0;top:820px;bottom:0;background:${INK};border-top:10px solid ${SUN}"></div>
  <div style="position:absolute;left:72px;right:72px;top:885px;color:#fff">
    <div style="font:900 92px/0.98 Fraunces;letter-spacing:-2px">Where to see the<br><span style="color:${MINT}">northern lights</span></div>
    <div style="font:500 32px/1.34 Inter;margin-top:20px;color:#DCE9FF">Tromsø, Abisko and Rovaniemi: seasons, prices, getting there and safety.</div></div>
  <div class="hd" style="color:#fff;bottom:32px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:32px">SWIPE →</div>`,

 'au-2': `${photo('na5.jpg', 0, 600, '50% 40%', 'Abisko · Photo: ClaudiaTen · CC BY-SA 4.0')}${ctr(2, N, AEGEAN)}${panel(AEGEAN, 600)}
  ${head('THE BASICS', 'When to look up', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Season: September to early April', 'You need dark nights, so summer doesn’t work.'],
    ['Best time: about 22:00–02:00', 'You need a clear sky and no city lights.'],
    ['The Sun is still active', 'Solar maximum was in late 2024. Activity is now falling, but strong storms can still happen.'],
  ], { gap: 18, h: 30, b: 26, sub: '#E3EEFF', mark: i => i + 1, dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff;bottom:26px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:26px">SWIPE →</div>`,

 'au-3': `${photo('nt1.jpg', 0, 560, '50% 50%', 'Tromsø · Photo: Andi Gentsch · CC BY-SA 2.0')}${ctr(3, N, TEAL)}${panel(TEAL, 560)}
  ${head('NORWAY', 'Tromsø', SUN, '#fff', 600)}</div>
  <div style="position:absolute;left:72px;right:72px;top:790px;color:#fff">
  ${items([
    ['Right under the aurora zone', 'Tours run from September to early April.'],
    ['Polar night', 'The sun doesn’t rise from about late November to mid-January.'],
    ['Milder than you think', 'Normal average: −1.7°C in December, −3°C in January.'],
    ['Getting there', 'About 1 h 50 min by plane from Oslo. No train.'],
  ], { gap: 14, h: 29, b: 25, sub: '#E6FAF7', mark: () => '✓', dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff;bottom:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:24px">SWIPE →</div>`,

 'au-4': `${photo('na3.jpg', 0, 560, '50% 30%', 'Abisko · Photo: Fabricio Cardenas · CC BY-SA 4.0')}${ctr(4, N, CORAL)}${panel(SUN, 560, CORAL)}
  ${head('SWEDEN', 'Abisko', CORAL, INK, 600)}</div>
  <div style="position:absolute;left:72px;right:72px;top:790px">
  ${items([
    ['Known for clear skies', 'Often clear when nearby areas are cloudy. Best: mid-Nov to mid-March.'],
    ['Aurora Sky Station', 'Open 19 Oct 2026 – 27 Mar 2027. Chairlift from 260 SEK, Night Visit from 1,295 SEK.'],
    ['Getting there', 'Fly to Kiruna (about 1 h 30 min from Stockholm), then about 1 h 15 min by bus. Or take the night train.'],
  ], { gap: 16, h: 29, b: 25, sub: '#4A4030', mark: i => i + 1, dotBg: () => INK, dotFg: () => SUN })}</div>
  <div class="hd" style="bottom:24px">@enchanted.compass</div><div class="sw" style="color:${CORAL};bottom:24px">SWIPE →</div>`,

 'au-5': `${photo('nf3.jpg', 0, 560, '50% 40%', 'Arktikum, Rovaniemi · Photo: Pekka Koski · CC BY-SA 3.0')}${ctr(5, N, PLUM)}${panel(PLUM, 560)}
  ${head('FINLAND', 'Rovaniemi', SUN, '#fff', 600)}</div>
  <div style="position:absolute;left:72px;right:72px;top:790px;color:#fff">
  ${items([
    ['On the Arctic Circle', 'About 150 aurora nights a year in Finnish Lapland.'],
    ['Half of clear, dark nights', 'Auroras show on about 50% of them, says the Finnish weather institute.'],
    ['Very cold', 'December: −20 to −10°C. January: −30 to −15°C.'],
    ['Easy to reach', '40+ direct flights from Europe, and trains from Helsinki.'],
  ], { gap: 14, h: 29, b: 25, sub: '#E9E3F5', mark: () => '★', dotBg: i => i % 2 ? CORAL : SUN, dotFg: i => i % 2 ? '#fff' : INK })}</div>
  <div class="hd" style="color:#fff;bottom:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:24px">SWIPE →</div>`,

 'au-6': `${photo('nf2.jpg', 0, 520, '50% 35%', 'Pello, Finnish Lapland · Photo: YosemiteYamper · CC BY-SA 4.0')}${ctr(6, N, JADE)}${panel(CREAM, 520, JADE)}
  ${head('STAY SAFE', 'Before you go', JADE, INK, 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:745px">
  ${items([
    ['Never stop on the road', 'Use safe stopping areas for photos. Keep your lights on.'],
    ['Dress for −25°C or colder', 'Wind makes it feel even colder.'],
    ['Hiking near Tromsø?', 'Check avalanche warnings on varsom.no first.'],
    ['Check the forecast', 'NOAA’s 30-minute aurora forecast, plus a cloud forecast.'],
  ], { gap: 12, h: 29, b: 25, sub: '#3B4660', mark: () => '!', dotBg: i => i % 2 ? CORAL : JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1200px;text-align:center;font:900 44px/1.2 Fraunces">Which one is on your list?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/aur/');

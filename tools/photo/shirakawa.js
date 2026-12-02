// Shirakawa-go winter light-up 2027 (Japan): REAL PHOTOS (Wikimedia Commons, credited)
const { C, photo, ctr, items, render, panel, chip, head } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const YI = 'Photo: Yoshiyuki Ito · CC BY-SA 3.0';
const S = {
 'sh-1': `${photo('sw4.jpg', 0, 820, '50% 50%', YI)}
  <div class="tag" style="background:${CORAL}">JAPAN · JANUARY 2027</div>${ctr(1, N, AEGEAN)}
  <div style="position:absolute;left:0;right:0;top:820px;bottom:0;background:${INK};border-top:10px solid ${SUN}"></div>
  <div style="position:absolute;left:72px;right:72px;top:885px;color:#fff">
    <div style="font:900 92px/0.98 Fraunces;letter-spacing:-2px">Shirakawa-go<br>lit up in <span style="color:${SUN}">snow</span></div>
    <div style="font:500 32px/1.34 Inter;margin-top:20px;color:#DCE9FF">The 2027 winter light-up: dates, how to book and how to get there.</div></div>
  <div class="hd" style="color:#fff;bottom:32px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:32px">SWIPE →</div>`,

 'sh-2': `${photo('sg0.jpg', 0, 600, '30% 50%', 'Ogimachi · Photo: そらみみ · CC BY-SA 4.0')}${ctr(2, N, AEGEAN)}${panel(AEGEAN, 600)}
  ${head('THE VILLAGE', 'Houses built for snow', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['UNESCO World Heritage since 1995', 'With the nearby villages of Gokayama.'],
    ['“Gassho” = hands in prayer', 'The steep thatched roofs stop heavy snow from piling up.'],
    ['Over 100 gassho buildings', 'In Ogimachi, the main village. People still live in many of them.'],
    ['Lots of snow', 'About 1.5 m in a light year, 2–3 m in a heavy one.'],
  ], { gap: 14, h: 29, b: 25, sub: '#E3EEFF', mark: i => i + 1, dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff;bottom:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:24px">SWIPE →</div>`,

 'sh-3': `${photo('sw0.jpg', 0, 600, '50% 50%', 'Photo: tsuda · CC BY-SA 2.0')}${ctr(3, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('LIGHT-UP 2027', 'Four evenings only', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:820px;display:grid;grid-template-columns:1fr 1fr;gap:16px">
    ${[['11 Jan', 'Monday (holiday)'], ['17 Jan', 'Sunday'], ['24 Jan', 'Sunday'], ['31 Jan', 'Sunday']].map((d, i) => `<div style="background:${i ? CREAM : INK};color:${i ? INK : '#fff'};border-radius:22px;padding:14px 10px;text-align:center;box-shadow:0 6px 0 ${CORAL}"><div style="font:900 54px/1.05 Fraunces">${d[0]}</div><div style="font:700 24px Inter;margin-top:2px">${d[1]}</div></div>`).join('')}</div>
  <div style="position:absolute;left:72px;right:72px;top:1105px;text-align:center">
    <div style="font:900 50px/1.1 Fraunces">17:30 – 19:30</div>
    <div style="font:600 25px/1.35 Inter;margin-top:8px;color:#4A4030">Dates change every year. These are for 2027 only.</div></div>
  <div class="hd" style="bottom:26px">@enchanted.compass</div><div class="sw" style="color:${CORAL};bottom:26px">SWIPE →</div>`,

 'sh-4': `${photo('sw2.jpg', 0, 560, '50% 60%', YI)}${ctr(4, N, PLUM)}${panel(PLUM, 560)}
  ${head('IMPORTANT', 'You must book ahead', SUN, '#fff', 600)}</div>
  <div style="position:absolute;left:72px;right:72px;top:790px;color:#fff">
  ${items([
    ['No entry without a booking', 'You can only go if you stay overnight in the village, book a parking space, or join a bus or travel-agency tour.'],
    ['Parking: sold out', 'Both online rounds (¥7,000 for 1–5 people in round 2) were shown as sold out on the official site on 2 Dec.'],
    ['Viewpoint deck', 'Only with an overnight stay or some bus tours. Drivers can’t buy it.'],
  ], { gap: 16, h: 29, b: 25, sub: '#E9E3F5', mark: () => '!', dotBg: i => i % 2 ? CORAL : SUN, dotFg: i => i % 2 ? '#fff' : INK })}</div>
  <div class="hd" style="color:#fff;bottom:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:24px">SWIPE →</div>`,

 'sh-5': `${photo('sw3.jpg', 0, 560, '50% 45%', 'Ogimachi · Photo: そらみみ · CC BY-SA 4.0')}${ctr(5, N, TEAL)}${panel(TEAL, 560)}
  ${head('ANY OTHER DAY', 'Getting there by bus', SUN, '#fff', 600)}</div>
  <div style="position:absolute;left:72px;right:72px;top:790px;color:#fff">
  ${items([
    ['From Takayama: about 50 min', '¥2,900. From Toyama: about 1 h 20 min, ¥2,400.'],
    ['From Kanazawa: 1 h 15–25 min', '¥2,900. From Nagoya: about 2 h 30 min.'],
    ['Some buses need a seat booking', 'Book early in busy months.'],
    ['Driving? Winter tyres only', 'On light-up days, studless winter tyres are a must.'],
  ], { gap: 14, h: 29, b: 25, sub: '#E6FAF7', mark: () => '→', dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff;bottom:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:24px">SWIPE →</div>`,

 'sh-6': `${photo('sw5.jpg', 0, 520, '50% 45%', 'Snow model of a gassho house · Photo: そらみみ · CC BY-SA 4.0')}${ctr(6, N, JADE)}${panel(CREAM, 520, JADE)}
  ${head('BE A GOOD GUEST', 'Village rules and tips', JADE, INK, 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:745px">
  ${items([
    ['People live here', 'Don’t walk onto private land or into houses.'],
    ['No drones, no bins', 'Take your rubbish with you. Smoke only in marked areas.'],
    ['Dress for −10 to 0°C', 'Waterproof boots, ice cleats and a torch.'],
    ['Open houses to visit', 'Wada House and Kanda House: ¥400 for adults.'],
  ], { gap: 12, h: 29, b: 25, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1200px;text-align:center;font:900 44px/1.2 Fraunces">Would you brave the snow for this?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/shi/');

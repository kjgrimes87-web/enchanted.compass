// Jigokudani snow monkeys, Nagano: REAL PHOTOS (Wikimedia Commons, credited). No illustrations (PLAYBOOK rule 8).
const { C, photo, ctr, items, render, panel, head, cover } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const o = (sub, mark, dotBg, dotFg) => ({ gap: 16, h: 30, b: 26, sub, mark, dotBg, dotFg });
const foot = (fg, sw) => `<div class="hd" style="color:${fg};bottom:24px">@enchanted.compass</div><div class="sw" style="color:${sw};bottom:24px">SWIPE →</div>`;
const S = {
 'sm-1': cover('sm13.jpg', '50% 50%', 'Jigokudani, Nagano · Photo: spDuchamp · CC BY 2.0', 'JAPAN · WINTER', CORAL, N, CORAL,
   `Japan’s<br><span style="color:${SUN}">snow monkeys</span>`,
   'Wild monkeys warming up in a steaming pool in the snow. How to see them this winter.').replace('height:780px;background:linear-gradient(rgba(22,33,58,0),rgba(22,33,58,.9) 42%', 'height:640px;background:linear-gradient(rgba(22,33,58,0),rgba(22,33,58,.88) 45%'),

 'sm-2': `${photo('sm3.jpg', 0, 600, '50% 40%', 'Jigokudani, Jan 2025 · Photo: Ashley98lee · CC BY 4.0')}${ctr(2, N, PLUM)}${panel(PLUM, 600)}
  ${head('JIGOKUDANI YAEN-KOEN · SINCE 1964', 'Wild, not a zoo', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Wild Japanese macaques', 'A troop of over 200 lives in this valley in Nagano.'],
    ['They bathe to keep warm', 'In a man-made pool filled with natural hot-spring water.'],
    ['Not every day', 'They are wild and may not come. Check the park’s live camera first.'],
    ['Best time: December to March', 'Snow covers the valley. January and February are the peak.'],
  ], o('#E9E3F5', i => i + 1, i => i % 2 ? CORAL : SUN, i => i % 2 ? '#fff' : INK))}</div>${foot('#fff', SUN)}`,

 'sm-3': `${photo('sm9.jpg', 0, 600, '50% 45%', 'Jigokudani · Photo: Bryan Ledgard · CC BY 2.0')}${ctr(3, N, TEAL)}${panel(TEAL, 600)}
  ${head('HOURS & TICKETS', 'Open every day', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Nov–Mar: 9:00–16:00', 'Apr–Oct: 8:30–17:00. Arrive at least 30 min before closing.'],
    ['Adults (18+): ¥1,000', 'Or ¥880 online. New prices from 1 Dec 2026. No senior discount.'],
    ['Children: ¥500 (¥440 online)', 'Primary to high school age. Under 6: free, with an adult.'],
    ['Buy online in winter', 'Dec–Apr, online tickets get priority. Busy days may sell out.'],
  ], o('#E6FAF7', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'sm-4': `${photo('sm2.jpg', 0, 600, '50% 42%', 'Jigokudani, Jan 2025 · Photo: Ashley98lee · CC BY 4.0')}${ctr(4, N, AEGEAN)}${panel(AEGEAN, 600)}
  ${head('GETTING THERE', 'Train, bus, walk', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Tokyo → Nagano: about 80 min', 'Hokuriku Shinkansen “Kagayaki” (all seats reserved).'],
    ['Nagano → park by express bus', 'From Nagano Station East Exit to the “Snow Monkey Park” stop, about 40–45 min.'],
    ['Or train + local bus', 'Nagaden Limited Express to Yudanaka (about 45 min, ¥930), then about 10 minutes by local bus.'],
    ['Then walk 30–40 minutes', 'A forest trail from Kanbayashi Onsen. Snowy and icy in winter.'],
  ], o('#E4EDFB', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'sm-5': `${photo('sm7.jpg', 0, 600, '50% 40%', 'Jigokudani · Photo: Bryan Ledgard · CC BY 2.0')}${ctr(5, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('PARK RULES', 'Look, don’t touch', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px">
  ${items([
    ['Don’t feed, touch or stare', 'Keep your distance. Rule-breakers are asked to leave.'],
    ['No selfie sticks or drones', 'No cameras in the bath. Photos and flash are fine.'],
    ['No pets', 'Not even assistance dogs.'],
    ['No wheelchairs or pushchairs', 'The paths are unpaved. Hold small children’s hands.'],
  ], o('#4A4030', i => i + 1, i => i % 2 ? INK : CORAL, () => '#fff'))}</div>${foot(INK, CORAL)}`,

 'sm-6': `${photo('sm8.jpg', 0, 520, '50% 45%', 'Jigokudani · Photo: Bryan Ledgard · CC BY 2.0')}${ctr(6, N, JADE)}${panel(CREAM, 520, JADE)}
  ${head('GOOD TO KNOW', 'Before you go', JADE, INK, 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:745px">
  ${items([
    ['Wear snow boots', 'Bring simple crampons, or rent them at the trailhead.'],
    ['Snow Monkey Pass (1 day)', 'Transport and entry in one ticket: ¥5,100 with train and local bus, or ¥6,800 with the express bus. Children pay half.'],
    ['Leave the car', 'The Jigokudani car park is closed 1 Dec–31 Mar. Use public transport.'],
    ['Weather can close it', 'The park may shorten hours or close without notice.'],
  ], { gap: 16, h: 30, b: 26, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1196px;text-align:center;font:900 42px/1.2 Fraunces">Would you make the trip?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/sm/');

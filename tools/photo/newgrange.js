// Newgrange / Brú na Bóinne at the winter solstice: REAL PHOTOS (Wikimedia Commons, credited). No illustrations (PLAYBOOK rule 8).
const { C, photo, ctr, items, render, panel, head } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const o = (sub, mark, dotBg, dotFg) => ({ gap: 16, h: 30, b: 26, sub, mark, dotBg, dotFg });
const foot = (fg, sw) => `<div class="hd" style="color:${fg};bottom:24px">@enchanted.compass</div><div class="sw" style="color:${sw};bottom:24px">SWIPE →</div>`;
const S = {
 'ng-1': `${photo('nw1.jpg', 0, 1350, '50% 100%', '')}
  <div style="position:absolute;left:0;right:0;top:0;height:640px;background:linear-gradient(${INK},rgba(22,33,58,.88) 60%,rgba(22,33,58,0))"></div>
  <div style="position:absolute;left:0;right:0;bottom:0;height:200px;background:linear-gradient(rgba(22,33,58,0),rgba(22,33,58,.85))"></div>
  <div class="tag" style="background:${JADE}">IRELAND · SOLSTICE</div>${ctr(1, N, JADE)}
  <div style="position:absolute;left:72px;right:72px;top:160px;color:#fff">
    <div style="font:900 100px/0.98 Fraunces;letter-spacing:-2px">Newgrange<br>at the <span style="color:${SUN}">solstice</span></div>
    <div style="font:500 34px/1.34 Inter;margin-top:22px;color:#ECE6FA">A 5,000-year-old tomb lit up by the winter sunrise, in Ireland’s Boyne Valley.</div></div>
  <div class="cr" style="top:1210px;right:72px">Newgrange entrance and roof-box · Photo: Cathalgibbons · CC BY-SA 4.0</div>
  <div class="hd" style="color:#fff">@enchanted.compass</div><div class="sw" style="color:${SUN}">SWIPE →</div>`,

 'ng-2': `${photo('nw2.jpg', 0, 600, '50% 45%', 'Passage to the chamber · Photo: O’Dea · CC BY-SA 4.0')}${ctr(2, N, AEGEAN)}${panel(AEGEAN, 600)}
  ${head('THE LIGHT', 'Older than the pyramids', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Built around 3200 BC', 'About 400 years before the main pyramids at Giza, and centuries before Stonehenge’s big stones.'],
    ['Sunrise, 18–22 Dec every year', 'A beam enters the “roof-box” above the door and lights the chamber.'],
    ['19 metres, 17 minutes', 'The light travels up to 19 m along the passage, then fades.'],
    ['UNESCO World Heritage since 1993', 'Together with the nearby tombs of Knowth and Dowth.'],
  ], o('#E3ECFB', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'ng-3': `${photo('nw3.jpg', 0, 600, '50% 60%', 'Newgrange in December · Photo: Jimmy Harris · CC BY 2.0')}${ctr(3, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('SOLSTICE 2026', 'Who gets inside?', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px">
  ${items([
    ['Only lottery winners at sunrise', '38 winners (each with a guest) were drawn from 34,263 entries.'],
    ['Live on TV on 21 Dec', 'RTÉ’s broadcast from the tomb was set for 08:40 Irish time. Look for it on RTÉ Player or OPW’s YouTube.'],
    ['Free early entry 18–22 Dec', 'The Visitor Centre is free until 08:30. On 22 Dec it opens at 07:30.'],
    ['Shuttle bus only', 'No car park at the tomb and no walking route from the Visitor Centre.'],
  ], o('#4A4030', i => i + 1, i => i % 2 ? INK : CORAL, () => '#fff'))}</div>${foot(INK, CORAL)}`,

 'ng-4': `${photo('nw4.jpg', 0, 600, '50% 55%', 'Newgrange mound · Photo: Tjp finn · CC BY-SA 4.0')}${ctr(4, N, TEAL)}${panel(TEAL, 600)}
  ${head('HOW TO VISIT', 'Book ahead', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Brú na Bóinne Visitor Centre', 'Donore, Co. Meath. All visits start here: you can’t enter the tombs directly.'],
    ['Guided tours only', 'Book only at brunaboinne.admit-one.eu. Resold tickets are not valid.'],
    ['Winter (2 Nov–28 Feb): Newgrange only', 'A tour with the chamber, about 2 hours. Tickets go on sale 7 days before.'],
    ['Knowth: 1 March to 1 November', 'Under-18s must come with an adult.'],
  ], o('#E6FAF7', i => i + 1, () => SUN, () => INK))}</div>${foot('#fff', SUN)}`,

 'ng-5': `${photo('nw5.jpg', 0, 600, '50% 70%', 'Carved entrance stone · Photo: young shanahan · CC BY 2.0')}${ctr(5, N, PLUM)}${panel(PLUM, 600)}
  ${head('PRICES & HOURS', 'Winter 2026/27', SUN, '#fff', 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:830px;color:#fff">
  ${items([
    ['Adult €10 · Senior (60+) €8', 'Student or child 12–17: €5. Family: €25.'],
    ['Under 12: free', 'But every child needs a ticket.'],
    ['Open 09:00–16:15 (Nov–Feb)', 'Summer tour with Knowth (1 Mar–1 Nov): adult €18.'],
    ['Closed 23–27 Dec and 1 Jan', 'Regular tours stop 18–22 Dec for the solstice.'],
  ], o('#E9E3F5', i => i + 1, i => i % 2 ? CORAL : SUN, i => i % 2 ? '#fff' : INK))}</div>${foot('#fff', SUN)}`,

 'ng-6': `${photo('nw6.jpg', 0, 520, '50% 50%', 'Newgrange in December · Photo: Jimmy Harris · CC BY 2.0')}${ctr(6, N, JADE)}${panel(CREAM, 520, JADE)}
  ${head('GOOD TO KNOW', 'Getting there', JADE, INK, 556)}</div>
  <div style="position:absolute;left:72px;right:72px;top:745px">
  ${items([
    ['About 45 minutes by car from Dublin', 'Use the Visitor Centre Eircode: A92 EH5C.'],
    ['By public transport', 'Train or bus to Drogheda, then local bus 163 (about 35 min). Check times on TFI.'],
    ['No bus 25 & 26 Dec or 1 Jan', 'Route 163 doesn’t run on those days.'],
    ['Want to be inside in 2027?', 'Enter the OPW solstice lottery online at solsticelottery.ie.'],
  ], { gap: 20, h: 30, b: 26, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1168px;text-align:center;font:900 42px/1.2 Fraunces">Would you enter the lottery?</div>
  <div class="hd" style="bottom:28px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/ng/');

// Abraham Lake ice bubbles (Alberta, Canada): REAL PHOTOS (Wikimedia Commons, credited)
const { C, photo, ctr, items, render, panel, chip, head, cover } = require('./lib');
const { SUN, CORAL, TEAL, INK, CREAM, AEGEAN, PLUM, JADE } = C; const N = 6;
const JR = 'Photo: Joli Rumi · CC BY-SA 4.0';
const S = {
 'ab-1': `${photo('ab0.jpg', 0, 820, '50% 62%', 'Photo: Jakub Fryš · CC BY-SA 4.0')}
  <div class="tag" style="background:${CORAL}">CANADA · WINTER</div>${ctr(1, N, AEGEAN)}
  <div style="position:absolute;left:0;right:0;top:820px;bottom:0;background:${INK};border-top:10px solid ${SUN}"></div>
  <div style="position:absolute;left:72px;right:72px;top:885px;color:#fff">
    <div style="font:900 92px/0.98 Fraunces;letter-spacing:-2px">The lake with<br><span style="color:#7FE0FF">frozen bubbles</span></div>
    <div style="font:500 32px/1.34 Inter;margin-top:20px;color:#DCE9FF">Abraham Lake, Alberta: what the bubbles are, when to go and how to stay safe on the ice.</div></div>
  <div class="hd" style="color:#fff;bottom:32px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:32px">SWIPE →</div>`,

 'ab-2': `${photo('ab3.jpg', 0, 620, '50% 70%', JR)}${ctr(2, N, AEGEAN)}${panel(AEGEAN)}
  ${head('THE SCIENCE', 'What are the bubbles?', SUN, '#fff')}</div>
  <div style="position:absolute;left:72px;right:72px;top:860px;color:#fff">
  ${items([
    ['Methane gas', 'Plants on the lakebed decay and release it.'],
    ['Frozen in layers', 'When the lake freezes, the gas is trapped in stacks of bubbles.'],
    ['Why here?', 'The lake is a reservoir that flooded a former forest.'],
  ], { gap: 24, h: 33, b: 28, sub: '#E3EEFF', mark: i => i + 1, dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff">@enchanted.compass</div><div class="sw" style="color:${SUN}">SWIPE →</div>`,

 'ab-3': `${photo('ab2.jpg', 0, 560, '50% 50%', JR)}${ctr(3, N, TEAL)}${panel(TEAL, 560)}
  ${head('WHERE', 'Alberta, Canada', SUN, '#fff', 600)}<div style="font:500 28px/1.35 Inter;margin-top:12px;color:#E6FAF7">A man-made lake (dam finished 1972), about 34 km long, beside the David Thompson Highway (Hwy 11).</div></div>
  <div style="position:absolute;left:72px;right:72px;top:905px;color:#fff">
  ${items([
    ['Nordegg: about 30 min away', 'The nearest village with fuel, food and places to stay.'],
    ['Calgary → Nordegg: about 3 hours', 'Edmonton → Nordegg: 3 to 3.5 hours in winter.'],
    ['Banff: 178 km away', ''],
  ], { gap: 20, h: 31, b: 26, sub: '#E6FAF7', mark: () => '→', dotBg: () => SUN, dotFg: () => INK })}</div>
  <div class="hd" style="color:#fff;bottom:30px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:30px">SWIPE →</div>`,

 'ab-4': `${photo('ab1.jpg', 0, 600, '50% 50%', JR)}${ctr(4, N, CORAL)}${panel(SUN, 600, CORAL)}
  ${head('WHEN TO GO', 'Mid-December to February', CORAL, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:880px">
  ${items([
    ['It needs a hard freeze', 'Several days near −30°C. The lake is usually frozen by late December.'],
    ['Early season: clearer bubbles', 'Later on, there are more cracks and patterns.'],
    ['Wind is your friend', 'It blows the snow off the ice so you can see the bubbles.'],
  ], { gap: 22, h: 31, b: 27, sub: '#4A4030', mark: () => '✓', dotBg: () => INK, dotFg: () => SUN })}</div>
  <div class="hd">@enchanted.compass</div><div class="sw" style="color:${CORAL}">SWIPE →</div>`,

 'ab-5': `${photo('ab7.jpg', 0, 560, '50% 30%', JR)}${ctr(5, N, PLUM)}${panel(PLUM, 560)}
  ${head('SAFETY FIRST', 'Before you step on', SUN, '#fff', 600)}</div>
  <div style="position:absolute;left:72px;right:72px;top:770px;color:#fff">
  ${items([
    ['Ice at least 10 cm thick', 'Alberta government rule for walking. Never drive on ice under 30 cm.'],
    ['The water level changes', 'Ice can be thin, broken or hollow underneath.'],
    ['Wear ice cleats', 'The ice is very slippery, and the wind is strong.'],
    ['No flames', 'Methane is a flammable gas.'],
    ['Check roads on 511 Alberta', 'Use winter tyres.'],
  ], { gap: 14, h: 29, b: 25, sub: '#E9E3F5', mark: () => '!', dotBg: i => i % 2 ? CORAL : SUN, dotFg: i => i % 2 ? '#fff' : INK })}</div>
  <div class="hd" style="color:#fff;bottom:24px">@enchanted.compass</div><div class="sw" style="color:${SUN};bottom:24px">SWIPE →</div>`,

 'ab-6': `${photo('ab9.jpg', 0, 600, '50% 75%', JR)}${ctr(6, N, JADE)}${panel(CREAM, 600, JADE)}
  ${head('GOOD TO KNOW', 'Plan your visit', JADE, INK, 640)}</div>
  <div style="position:absolute;left:72px;right:72px;top:810px">
  ${items([
    ['No pass needed for a day visit', 'Alberta’s camping pass is only for camping on public land.'],
    ['Guided tours', 'Day and after-dark tours from Nordegg. Private day tours from Banff.'],
    ['Stay in Nordegg', 'Two gas stations, restaurants, one hotel and cabins.'],
  ], { gap: 22, h: 31, b: 27, sub: '#3B4660', mark: i => i + 1, dotBg: () => JADE, dotFg: () => '#fff' })}</div>
  <div style="position:absolute;left:72px;right:72px;top:1190px;text-align:center;font:900 46px/1.2 Fraunces">Would you walk on this ice?</div>
  <div class="hd" style="bottom:34px">@enchanted.compass</div>`,
};
render(S, '/home/claude/ig/out/abr/');

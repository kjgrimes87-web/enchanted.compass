# @enchanted.compass — posting playbook

Read this whole file before making or scheduling any post. These are the owner's standing rules.

## What the page is
Global travel: interesting and lesser-known places, beautiful things, practical travel tips.
Audience: Europe and Asia first (not the US). China is fine occasionally, but most posts should be elsewhere.

## Schedule
- 3 posts a week: **Monday, Wednesday, Friday at 18:00 Asia/Shanghai** (10:00 London, 11:00 Paris).
- Metricool blogId **7791083**, timezone **Asia/Shanghai**, network Instagram, carousel 1080x1350.
- If a slot is empty and its time has passed, post at the next slot rather than skip a day.
- Never schedule two posts for the same day. Check `getScheduledPosts` first.

## Hard rules
1. **Never guess.** Every fact must come from credible, current sources (official sites, government pages, major outlets). Search in the local language too. Check that the source is about the current season/year.
2. **Complete information.** Give all options, exceptions, requirements, prices, dates, and who a rule applies to. Say when something is unknown ("no published price") instead of filling it in.
3. **Safety.** If a destination has a government warning (US State Dept, UK FCDO), say so plainly and name safer alternatives.
4. **Triple check before scheduling:**
   - Facts: complete and current, each matched to a source.
   - Wording: plain, simple English; no unclear references ("below the rock" — which rock?); dates say if they're fixed every year or for this year only.
   - Visuals: open every slide at full size. Check every edge, every subject, every person (no faces cut off), no orphan words on a line by themselves, nothing overlapping, nothing stretched.
5. **Design: bright editorial "A2" style. Never boring, never business-like.**
   - Fonts: Fraunces 900 for headings/big numbers, Inter for body. Big sizes (headings ~80px, body 30–34px).
   - Colors: SUN #FFC93C, CORAL #FF5A3C, TEAL #0FA3A3, INK #16213A, CREAM #FFF7E8, AEGEAN #1F5FBF, PLUM #3A2A5C, JADE #127A5E. A different bold background per slide.
   - Text centered or aligned sensibly. No strange layouts. Stacked text in circles/stickers must be centered.
   - No pointless stickers (e.g. "My own photos").
   - Slide counter top-right, @enchanted.compass bottom-left, SWIPE → bottom-right (not on the last slide).
6. **Photos:** never stretch or distort. Crop/zoom only. Measure the subject against the frame's aspect ratio before cropping; change the frame shape if needed.
7. Don't call man-made pools "hot springs". Don't present the owner's neutral comments as complaints.
8. **REAL PHOTOS ONLY (owner's standing order, 2026-11-28). NEVER use illustrations, cartoons, drawings, SVG art, Blender/3D renders or AI images, on any slide, cover or background.** Every post needs real photographs of the actual place/subject: the owner's photos in `photos/`, or properly licensed real photos (credit the photographer and licence on the slide and in the caption). Graphic text slides on a plain colour are fine, but the cover and the post as a whole must show real photos. The old `tools/monarch/bfly.js`, `tools/eta/scene_eta.py`, and the illustrated covers in `tools/xmas`, `tools/icecave`, `tools/euair` are banned; do not copy them.
   - If no real photo can be obtained for a topic (e.g. the photo sites are blocked from this environment), do NOT build or schedule the post. Leave the slot empty and notify the owner with what photos are needed.
9. Never draw copyrighted characters, logos or real artworks.

## Caption format
Hook line, 3–6 short paragraphs or bullet lines with the key facts, a question to drive comments, "Sources:" line naming the sources, 15–25 relevant hashtags. Keep it in plain English.

## How to build a post
1. Research (WebSearch/WebFetch). Note each fact's source.
2. Get real photos first (rule 8). Wikimedia Commons API works with a descriptive User-Agent (see `tools/photo/` and the search helper notes there); it rate-limits (HTTP 429), so go slowly. Credit every photo on the slide (photographer + licence) and in the caption. Licensed photos used so far are in `photos/commons/`. Copy a photo-based generator (`tools/athens/slides.js` or `tools/glx/slides.js`) and edit the slide HTML.
3. Setup once per machine:
   `npm i -g playwright && npx playwright install chromium`
   `mkdir -p /home/claude/ig/design && cd /home/claude/ig/design && npm i @fontsource/fraunces @fontsource/caveat`
   Run with `NODE_PATH=$(npm root -g) node slides.js`.
4. Review every PNG at full size (rule 4). Fix and re-render until clean.
5. Commit PNGs to `posts/YYYY-MM-DD-slug/` in this repo and push.
6. Verify each URL returns HTTP 200:
   `https://raw.githubusercontent.com/kjgrimes87-web/enchanted.compass/main/posts/<folder>/<file>.png`
7. Schedule with Metricool `createScheduledPost`: autoPublish true, draft false, Instagram carousel, publicationDate `YYYY-MM-DDT18:00:00` timezone Asia/Shanghai.
8. Confirm it appears in `getScheduledPosts`.

## Topic ideas (not yet used)
- Where to go in December / January (Europe & Asia)
- Lesser-known UNESCO sites in Europe and Asia
- Plitvice Lakes in winter, Croatia (researched 2026-12-23 from np-plitvicka-jezera.hr: winter rate 1 Nov 2026–31 Mar 2027, adults €10, students €6, ages 7–18 €4, under 7 free; ticket sales 8:00–13:00 at Entrance 1 and Flora; parking 7:00–17:00). Not built: no real photos (Wikimedia, Flickr and Openverse all rate-limited or blocked from the cloud environment).
- Hatsumode, Japan's first shrine visit of the year (1–3 Jan; Meiji Jingu open all night on 31 Dec per GO TOKYO). Not built for the same reason; only fits a late-December/early-January slot.

## Posted so far
2026-11-03 China visa · 11-04 China payments · 11-06 Asia-Pacific punctual airlines · 11-09 UK/Europe entry rules (ETA/EES/ETIAS) · 11-11 Acropolis & Athens · 11-13 Hezhong hot spring pools, Qingyuan · 11-23 Monarch butterfly sanctuaries, Mexico · 11-25 Christmas markets beyond the famous ones (Montreux, Tallinn, Valkenburg, Kaysersberg) · 11-27 Iceland ice caves · 11-29 (all four posted at once on the owner's request) Europe's most on-time airlines & airports 2025 (Cirium), Christmas markets, Iceland ice caves, Monarch butterflies (real-photo versions) · 12-02 Abraham Lake ice bubbles, Canada · 12-04 Wieliczka Salt Mine, Poland · 12-07 Northern lights in Europe (Tromsø, Abisko, Rovaniemi) · 12-09 Shirakawa-go winter light-up 2027, Japan · 12-11 Cappadocia in winter, Türkiye · 12-14 Sapporo Snow Festival 2027, Japan · 12-16 Hallstatt in winter, Austria · 12-18 Finnish Lapland in winter (huskies, reindeer, snowmobiles, Santa Claus Village) · 12-21 Newgrange / Brú na Bóinne winter solstice, Ireland · 12-23 Edinburgh's Hogmanay 2026/27, Scotland · 12-25 Jigokudani snow monkeys, Nagano, Japan (all real Commons photos; generators in tools/photo/)

Note: Commons search and upload.wikimedia.org rate-limit hard (HTTP 429). Use short queries, sleep 10–20 s between calls, and retry downloads with back-off.

Note: the original illustrated posts (11-09 entry rules renders, 11-23 monarchs, 11-25 Christmas markets, 11-27 ice caves) were rejected by the owner; the owner deletes them in Instagram.

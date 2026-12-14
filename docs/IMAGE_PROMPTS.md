# Image prompts (ChatGPT)

AI images are mood only: no ZenGcar people, showroom or specific model. Each prompt runs in a new ChatGPT chat; save the file to `public/images/raw/<filename>` and run `npm run images`.

**Status (14 Dec 2026):** all four generated in ChatGPT (Free plan), one chat each, and in use. ChatGPT returned 1672 × 941 and 941 × 1672 rather than the sizes asked for. Both hero cars carried grille badges, which were removed locally before `npm run images` (DECISIONS.md, "The mood photographs").


There are four images (doctrine I4 bans AI-generated people, so the key-handover shot is gone: their own handover reels do that job; the lane-macro texture had no place left in the day/night rhythm), each generated in a new ChatGPT chat, saved to `public/images/raw/<filename>`, then `npm run images`. None shows ZenGcar's showroom, team, customers or a specific model. Alt text stays generic (now "A car with its headlights on, on a misty country road at blue hour"). Until they arrive, the page ships on-brand placeholders: CSS blue-hour gradients plus procedural mist (`scripts/mist.mjs`).

**1 · `hero-desktop.png` · 2560×1440 (16:9) · Hero at ≥768px (the LCP image) and the OG card background**
```
Create a photorealistic, cinematic landscape photograph for a website hero.

Final size: 2560 × 1440 pixels. Aspect ratio: 16:9 (landscape). Format: PNG.

Scene: blue hour, about 20 minutes after sunset, on a straight, empty two-lane highway crossing the flat farmland of Haryana, North India, in winter. Dense, soft ground mist lies over young green wheat fields on both sides. A thin line of tall eucalyptus trees fades into the fog far away. One clean white modern compact SUV of generic design (no badge, no logo, no grille emblem, number plate blank and unreadable) drives toward the camera in its own lane with its headlights on; the warm white beams glow softly through the mist and reflect faintly on the asphalt. The road has a dashed white centre line.

Composition: the horizon sits low, at about 62% of the image height, so the sky fills most of the frame. The road enters from the bottom edge between 55% and 95% of the width and runs to a vanishing point about 72% across and 60% down. The SUV is small, about 12% of the image width, in the right third, centred near 70% across and 66% down. Keep the left 55% of the frame, from 10% to 85% of the height, calm and low in detail (sky gradient, mist and distant fog only), because a headline and buttons will sit there. Keep the top 10% clean for a floating navigation bar. Nothing important within 4% of any edge.

Camera: full-frame camera, 35 mm lens, eye level about 1.5 m above the road, f/5.6, tripod, sharp focus on the SUV, natural perspective, no tilt.

Light and colour: cool blue-hour ambient light. Sky graded from deep navy #0E1A2E at the top through steel blue #3A5A80 to a pale cool glow #A9C1DD at the horizon, with only a faint warm sliver #E9B98F right on the horizon line. Shadows in graphite #121519, never crushed to pure black. The only warm light is the headlights (#FFF1DC). The overall palette harmonises with royal blue #1E4F92 and azure #1A9AD3.

Mood and style: calm, quiet, premium, unhurried; editorial automotive photography; subtle natural film grain; realistic layered mist with depth; high dynamic range without HDR halos.

Avoid: any text, letters, numbers, logos, badges, emblems, watermarks or signatures; readable number plates; road signs, billboards, buildings, power lines, people, animals or other vehicles; extra or warped wheels, distorted body panels, duplicated cars; lens-flare streaks, oversaturated colours, heavy vignetting, motion blur on the car, a cartoon or CGI look.

Save as: hero-desktop.png

Generate the image now without asking me questions. If you can't render this exact size, render the closest size you support at the same aspect ratio and keep the subject inside the central 80% so it survives a crop.
```

**2 · `hero-mobile.png` · 1440×2560 (9:16) · Hero below 768px (the LCP image on phones)**
```
Create a photorealistic, cinematic portrait photograph for a mobile website hero.

Final size: 1440 × 2560 pixels. Aspect ratio: 9:16 (portrait). Format: PNG.

Scene: blue hour, about 20 minutes after sunset, on a straight, empty two-lane highway crossing the flat farmland of Haryana, North India, in winter. Dense, soft ground mist lies over young green wheat fields on both sides. A thin line of tall eucalyptus trees fades into the fog far away. One clean white modern compact SUV of generic design (no badge, no logo, no grille emblem, number plate blank and unreadable) drives toward the camera in its own lane with its headlights on; the warm white beams glow softly through the mist and reflect faintly on the asphalt. The road has a dashed white centre line.

Composition: the horizon sits at about 55% of the image height. Keep everything from 8% to 50% of the height calm and low in detail (sky gradient and soft mist only), because a large headline sits there. Keep the top 8% clean for a navigation bar. The road enters from the bottom edge across the middle 70% of the width and runs straight to a vanishing point at the horizon, about 52% across. The SUV is small, about 22% of the image width, centred near 55% across and 63% down. The foreground road from 75% to 100% of the height is dark asphalt with gentle texture, because buttons sit there. Nothing important within 5% of the left and right edges.

Camera: full-frame camera, 28 mm lens, eye level about 1.5 m above the road, f/5.6, tripod, sharp focus on the SUV, natural perspective, no tilt.

Light and colour: cool blue-hour ambient light. Sky graded from deep navy #0E1A2E at the top through steel blue #3A5A80 to a pale cool glow #A9C1DD at the horizon, with only a faint warm sliver #E9B98F right on the horizon line. Shadows in graphite #121519, never crushed to pure black. The only warm light is the headlights (#FFF1DC). The overall palette harmonises with royal blue #1E4F92 and azure #1A9AD3.

Mood and style: calm, quiet, premium, unhurried; editorial automotive photography; subtle natural film grain; realistic layered mist with depth; high dynamic range without HDR halos.

Avoid: any text, letters, numbers, logos, badges, emblems, watermarks or signatures; readable number plates; road signs, billboards, buildings, power lines, people, animals or other vehicles; extra or warped wheels, distorted body panels, duplicated cars; lens-flare streaks, oversaturated colours, heavy vignetting, motion blur on the car, a cartoon or CGI look.

Save as: hero-mobile.png

Generate the image now without asking me questions. If you can't render this exact size, render the closest size you support at the same aspect ratio and keep the subject inside the central 80% so it survives a crop.
```

**3 · `interior-dusk.png` · 2400×1350 (16:9) · Calculator ("your numbers") night background, darkened about 70%**
```
Create a photorealistic photograph of a calm car interior at dusk, for a website background.

Final size: 2400 × 1350 pixels. Aspect ratio: 16:9 (landscape). Format: PNG.

Subject: the view from the centre of the rear seat of a modern, generic car parked on the shoulder of an empty country road at blue hour. We see the backs of the two empty front seats, a plain steering wheel with no logo, and a clean dashboard with a thin strip of soft cool ambient light. Through the windshield: a straight road disappearing into soft mist across flat fields under a deep-blue sky. Any screens are dark or show only a soft abstract glow, with no interface, text or numbers.

Composition: the windshield view sits in the upper middle of the frame; the dashboard runs across the lower third. Keep the centre and the right third low in detail and dark enough for light text over them. Nothing important within 5% of any edge.

Camera: full-frame camera, 24 mm lens, f/4, focus on the dashboard edge, the road outside slightly soft.

Light and colour: cool blue-hour light outside (#0E1A2E to #3A5A80, horizon glow #A9C1DD); the interior in deep graphite #121519 and charcoal #2A2F36; the ambient strip in azure #1A9AD3 with a faint royal-blue #1E4F92 spill. No warm light.

Mood and style: quiet, safe, unhurried, premium; cinematic automotive photography; subtle natural grain; deep but not crushed shadows.

Avoid: any text, letters, numbers, gauge markings, logos, badges, emblems, watermarks, signatures; people, hands, faces; readable screens or user interfaces; other cars, road signs, buildings; a warped steering wheel, duplicated seats, distorted geometry; oversaturation, lens flare, a CGI look.

Save as: interior-dusk.png

Generate the image now without asking me questions. If you can't render this exact size, render the closest size you support at the same aspect ratio and keep the subject inside the central 80% so it survives a crop.
```

**4 · `final-road.png` · 2560×1440 (16:9) · Final CTA "Ready to drive calm?"; mobile uses the centre 9:16 crop**
```
Create a photorealistic landscape photograph of a misty open road at dawn, for a website's closing section.

Final size: 2560 × 1440 pixels. Aspect ratio: 16:9 (landscape). Format: PNG.

Scene: first light on a quiet two-lane country road through the flat farmland of Haryana, North India, in winter. The road is empty, with a dashed white centre line, and runs straight away from the camera before a gentle curve near the horizon. Low mist lies over young wheat fields on both sides; a few eucalyptus trees stand as soft silhouettes in the fog. The sun is not visible yet; the sky is just beginning to glow.

Composition: central and symmetric. The road starts at the bottom centre and its vanishing point sits exactly at the horizontal centre, at about 60% of the image height. The sky fills the top 55% and stays calm and smooth, because a centred headline sits there. All important content stays inside the central 30% of the width, so a tall 9:16 crop from the centre still shows the road. Nothing important within 5% of any edge.

Camera: full-frame camera, 35 mm lens, eye level about 1.5 m above the road, f/8, sharp from foreground to horizon, natural perspective, no tilt.

Light and colour: soft pre-sunrise light. Sky graded from pale blue #A9C1DD at the top to mist #E8EEF5, with a gentle warm peach glow #F2D3B8 at the horizon. Fields in muted sage, mist in soft white, asphalt in graphite #2A2F36. Overall cool and calm, with only a whisper of warmth.

Mood and style: hopeful, calm, open, premium; editorial landscape photography; subtle natural grain; airy and bright, with detail kept in the highlights.

Avoid: any text, letters, numbers, logos, watermarks, signatures; road signs, billboards, power lines, buildings; people, animals, vehicles; a visible sun disc, lens flare, oversaturated colours, heavy vignetting, an illustrated or CGI look.

Save as: final-road.png

Generate the image now without asking me questions. If you can't render this exact size, render the closest size you support at the same aspect ratio and keep the subject inside the central 80% so it survives a crop.
```

**Pipeline:** `scripts/optimize-images.mjs` (sharp) reads `public/images/raw/*`, crops to target ratios with attention-based positioning (with per-image focal overrides), and writes AVIF + WebP masters plus a 16px blur placeholder to `src/content/media.generated.ts`. next/image (Vercel optimizer, `qualities: [55, 70, 82]`) serves per-width AVIF/WebP. The hero uses `getImageProps()` + `<picture>` art direction (portrait below 768px), with `preload`, `loading="eager"` and `fetchPriority="high"` on that image only. QA per image: no text or logos, no warped car, correct framing. Otherwise one fix request in the same chat.

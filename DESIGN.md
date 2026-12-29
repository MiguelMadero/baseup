# BaseUp design system

Source of truth for anything that carries the BaseUp brand: the website, social posts, print and email. It condenses the brand guide v1.0 (Cucul Concept, December 2026) and adds the decisions made while building the site.

**Customer-facing copy is always in Spanish (Mexico).** This file is in English for the people and agents doing the work.

## 1. The brand in one minute

BaseUp is the trail and running store of La Laguna (Torreón, Coahuila), and the place its clubs and runners leave from and come back to. The brand should feel like the gear it sells: technical, honest, built to last. No seasonal fashion.

- **Expert, never showing off.** Knows footstrike, terrain and nutrition, and explains it simply.
- **Warm and close.** Speaks to you as _tú_.
- **Of the community.** Clubs and runners are the heroes, not the store.
- **One voice, no ornament.**

## 2. Color

Travertino dominates, grafito gives authority, liquen appears where there is something to do.

| Token        | Hex       | CMYK        | Use                                      |
| ------------ | --------- | ----------- | ---------------------------------------- |
| `travertino` | `#E9E2D6` | 11 11 18 0  | Base background; text and logo on dark   |
| `tarjeta`    | `#F2EDE3` | 7 7 13 0    | Cards and surfaces on travertino         |
| `grafito`    | `#2B2A27` | 70 67 66 86 | Text; dark background                    |
| `liquen`     | `#B7B26A` | 35 22 69 3  | Accent: buttons, routes, calls to action |
| `roble`      | `#5A4636` | 59 67 80 49 | Detail: labels, level dots               |
| `arena`      | `#D6CDBB` | 20 18 29 0  | Fills, charts, soft dividers             |
| `gris`       | `#6E665C` | 56 51 58 29 | Secondary text on light                  |
| `linea`      | `#A9A296` | 36 31 38 8  | Lines; secondary text on dark            |

Web only, derived for dark surfaces: `grafito-linea` `#4A4842` (dividers), `grafito-reticula` `#3A3934` (map grid).

Ask the printer for a color proof before any run. No colors outside this palette.

### Approved text pairs

| Text       | Background           | Contrast    | Verdict                                  |
| ---------- | -------------------- | ----------- | ---------------------------------------- |
| grafito    | travertino / tarjeta | 11.2 / 12.3 | Any size                                 |
| travertino | grafito              | 11.2        | Any size                                 |
| roble      | travertino / tarjeta | 6.9 / 7.6   | Any size; the default for small labels   |
| liquen     | grafito              | 6.6         | Any size                                 |
| grafito    | liquen               | 6.6         | Any size; the primary button             |
| linea      | grafito              | 5.7         | Any size                                 |
| gris       | tarjeta              | 4.8         | Any size                                 |
| gris       | travertino           | 4.4         | 17 px and up only. Below that, use roble |
| liquen     | travertino / tarjeta | 1.7 / 1.9   | **Never** for text, icons or the logo    |

## 3. Typography

**Inter speaks. Space Grotesk signals.** Both are free (SIL OFL) and in `brand/fonts`.

| Role            | Font                          | Spec                                                                                                            |
| --------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------- |
| Titles          | Inter Medium (500)            | Tracking about -3% to -3.7%, line height 0.94 to 1.08. Sentence case, ends with a period when it is a statement |
| Body            | Inter Regular                 | 17 px, line height 150%                                                                                         |
| Labels, buttons | Space Grotesk Bold            | Uppercase, tracking +20% (+16% in buttons), 12 px on web                                                        |
| Data            | Inter Medium, tabular figures | Unit smaller, regular weight, in gris: **9.6** km                                                               |

Titles use Inter's **display optical size**. On the web that is the `opsz` axis; without it, headings look wide and wrap early. In design tools choose Inter Display or set optical size to 32.

Web sizes live in `src/app/globals.css` as utilities: `titulo-hero` (54 to 132 px), `titulo` (40 to 68), `titulo-tarjeta` (22 to 36), `dato` (22 to 30), `etiqueta` (12).

Numbers use a comma for thousands and a point for decimals: `1,618 m`, `9.6 km`. Separate facts with a middle dot: `Sábado 6:30 · 10 km`.

## 4. Logo

Files: `brand/logos/BaseUp_{Isotipo|Wordmark|Firma_horizontal}_{Grafito|Travertino|Liquen|Negro|Blanco}.svg`.

- **Isotipo** (the U and the dot): the U is the base that receives you, the dot is the runner who leaves and always returns. It _opens_ a piece: avatar, favicon, first frame, site header, product.
- **Wordmark**: it _signs_ a piece: closing frame, footer, packaging, documents.
- **They stay apart**: one at the top, the other at the end. The horizontal lockup exists only for tight spaces (a small label, a stamp). Make no other combinations.
- **Clear space**: the diameter of the isotipo's dot, on every side.
- **Minimum size**: isotipo 16 px / 6 mm; wordmark 64 px / 18 mm; lockup 96 px / 25 mm.
- **Color versions**: grafito on travertino (main), travertino on grafito, liquen on grafito, black (single ink), travertino on a photo with a dark gradient.

Never stretch, rotate, outline, add shadows, recolor, put liquen on travertino, or retype the name in a font. In code, use `src/components/logo.tsx`.

## 5. Voice

Direct, informal _tú_, with facts. Explain technical things simply and recommend only what is needed.

| Yes                                     | No                                       |
| --------------------------------------- | ---------------------------------------- |
| "Para piedra suelta, este agarre."      | "¡¡Los mejores tenis del mundo!!"        |
| "Salimos a las 6:30, todos los ritmos." | "Somos líderes en running."              |
| "Pruébalos antes de decidir."           | "Corremos juntos, nadie se queda atrás." |

- **Tagline**: Todo empieza en la base.
- Nos vemos en la base. _(group runs, invitations)_
- Sales solo. Regresas con todos. _(community)_
- El punto de partida del corredor. _(campaign)_
- La comunidad se lleva puesta. _(product, apparel)_

Never use "La casa del corredor": it belongs to another brand. No exclamation marks, no superlatives. Say _tenis_, _salida_, _ruta_, _corredor_.

Never invent facts. Times, distances, prices, stock and addresses come from the team or from `src/lib/site.ts` and `src/lib/routes.ts`.

## 6. Photography

Community as the base, warm light as the accent.

- Real runners from La Laguna, not models
- Low sun: dawn or dusk
- Natural movement, dust, terrain
- Groups for community; one person for advice
- No stock photos, no white studio backgrounds

Text over a photo always sits on a grafito gradient, dark at the bottom (about 90%) and lighter at the top.

> The photos in `src/assets/photos` are **art-direction references**. The brand guide says to replace them with BaseUp's own shoots for production.

## 7. Layout and components

- **Margins**: 22 px on mobile to 64 px on desktop. Sections breathe: 72 to 120 px vertically.
- **Radius**: 16 px for cards and photos; 8 px for small tags and social buttons; fully round for web buttons. (The guide's `--radio: 8px` was superseded on the web by the approved home page.)
- **No shadows.** Depth comes from color: tarjeta on travertino, or a grafito section.
- **Lines**: 1.5 px grafito for structure, 1 px arena or grafito-linea for soft dividers.
- **Rhythm**: alternate travertino and grafito sections. Each section is label, title, content.

| Component        | Rule                                                                                   |
| ---------------- | -------------------------------------------------------------------------------------- |
| Primary button   | Liquen with grafito text. One per view                                                 |
| Secondary button | 1.5 px outline in the text color                                                       |
| Route card       | Liquen track on grafito with a 1 km grid; level, name and three facts below on tarjeta |
| Data block       | Label above, value below, in columns between two lines                                 |
| Advice card      | Solid liquen with the isotipo. The only large liquen surface on a page                 |

Touch targets are at least 44 px. Keep focus outlines visible.

## 8. Routes are content

Every route is shown the same way: **grafito track over liquen relief**, altitude profile, and its facts. For small cards and reels use the dark version: liquen track on grafito.

- **Level** is three dots plus the word: ●○○ Accesible · ●●○ Intermedia · ●●● Exigente. Never dots alone.
- **Start/finish** is a ring; the **summit** is a solid dot with its altitude.
- The map always carries `N↑` and a 1 km scale.
- Profiles share one altitude scale so routes can be compared.

| Route                                    | Level        | Distance | Gain  | Max altitude | Type         |
| ---------------------------------------- | ------------ | -------- | ----- | ------------ | ------------ |
| Helipuerto, Cristo de las Noas, Torreón  | 3 Exigente   | 9.6 km   | 660 m | 1,618 m      | Ida y vuelta |
| Vizcaya, Cerro de las Antenas, Matamoros | 2 Intermedia | 11.1 km  | 410 m | 1,333 m      | Circuito     |
| Monterreycillo, Lerdo, Durango           | 1 Accesible  | 10.7 km  | 306 m | 1,420 m      | Circuito     |

**Printed QR codes point to `https://baseup.mx/rutas/<slug>`** (`helipuerto`, `vizcaya`, `monterreycillo`). These URLs are permanent.

GPX files offered to the public must not contain athlete names, activity IDs or timestamps. `scripts/import-routes.mjs` removes them.

## 9. Motion

The idea behind all motion: **the dot is the runner.** It leaves, travels the route and returns to the U.

- Titles rise from behind a mask, line by line
- Tracks and profiles draw themselves from the start
- The dot travels the profile showing km and altitude
- Enter with `cubic-bezier(0.22, 1, 0.36, 1)`, 0.8 to 0.9 s; draw a route in 2 to 2.6 s
- No bounce, spin, parallax or flashes

### Video or code?

**Footage is video. Graphics are code.**

- _Video_ only for filmed movement, which code cannot recreate. Supply separate landscape and portrait cuts, no audio, AV1 with an H.264 fallback, a still poster, and no text baked in.
- _HTML, CSS and SVG_ for text, routes, profiles, data and logo. They stay sharp at any size, weigh a few KB, can be translated and read by search engines, and respond to touch.

Rules on the site: the poster loads first and the film only after the page has finished loading; no film on data saver, slow connections or reduced motion; anything that moves for more than 5 seconds has a pause button; every page is complete with motion turned off.

## 10. Social media

Look at `brand/reference` before making a piece. Masters are in the team's OneDrive, `BaseUp/Design Assets`.

| Format                  | Size              | Reference                                           |
| ----------------------- | ----------------- | --------------------------------------------------- |
| Post                    | 1080 × 1350 (4:5) | `brand/reference/instagram/BaseUp_Post_*`           |
| Story                   | 1080 × 1920       | `brand/reference/instagram/BaseUp_Historia_*`       |
| Reel                    | 1080 × 1920       | `brand/reference/reels/BaseUp_Reel_*`               |
| Route card              | 4:5 and 9:16      | `brand/reference/rutas/*`                           |
| Highlight cover, avatar | square / circle   | `brand/reference/instagram/*Destacada*`, `*Perfil*` |

- Isotipo top left, message low on the canvas, wordmark or a closing label at the end.
- One idea per piece: label, title, and at most three facts.
- Templates available: group run, recommendation, phrase, route; for stories also announcement, community and question.
- **Reel safe zones**: keep text out of the top 11%, the bottom 21% and the right 12% of the frame. See the `_guia` files.
- Reel structure: isotipo, photo with the hook, message, route or data, close with "Nos vemos en la base."
- Tags and buttons in social pieces are rectangles with an 8 px radius, not pills.

## 11. Before you publish

- [ ] Only palette colors, and no liquen on travertino
- [ ] Inter for words, Space Grotesk only for uppercase labels
- [ ] Isotipo and wordmark kept apart, with clear space
- [ ] Copy in Spanish, _tú_, no exclamation marks, no invented facts
- [ ] Text over photos is readable on its gradient
- [ ] Route level has dots and a word
- [ ] It works without motion

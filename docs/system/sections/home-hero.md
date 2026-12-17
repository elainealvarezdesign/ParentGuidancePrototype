# HomeHero

`src/sections/HomeHero.tsx` · Used on: Home

Split hero for the home page only. Text on the left: eyebrow, the page `<h1>` (`text-pg-display`, growing
to 60–72px from 640px), one intro sentence, the hero `SearchField` with a Search button and a row of popular
topics. The `highlight` word of the title is set in the script font (`font-pg-script`, Allura) over a rough
sage brush underline.

The photo changes with the width:

| Width    | Photo                                                                                                                    |
| -------- | ------------------------------------------------------------------------------------------------------------------------ |
| < 1024px | Edge to edge under the text (square, 16:9 from 640px), fading up into the cream background. No brush.                    |
| ≥ 1024px | Fills the right half of the hero, cut by a dry-brush S stroke (one bend at the top, one sweeping right under the photo). |

The stroke is inline SVG (`BrushStroke`): a 1000×1000 box stretched over the photo, an SVG turbulence
filter for the dry edge, token colors only. The photo is clipped by the `home-hero-brush` clip path, which
follows the stroke's inner edge, so there is only one hero per page. The photo is mirrored
(`-scale-x-100`) so the people face the text.

| Field     | Type                                  | Rules                                                                                                                                                                                                          |
| --------- | ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `eyebrow` | string?                               | 2–5 words.                                                                                                                                                                                                     |
| `title`   | `Title`                               | 3–6 words; `highlight` is **one word** (it does not wrap).                                                                                                                                                     |
| `intro`   | string                                | One sentence, up to ~110 characters.                                                                                                                                                                           |
| `search`  | `{ label, placeholder, buttonLabel }` | `label` is the accessible name ("Search resources").                                                                                                                                                           |
| `popular` | `{ label, topics[] }`?                | 3–5 one- or two-word topics; each links to `/search?q=<topic>`.                                                                                                                                                |
| `image`   | `Media`                               | Portrait or square (the desktop frame is close to square), at least 700px wide, faces in the upper half. It is shown mirrored: keep people away from the original's right edge, which ends up under the brush. |

Prop `onSearch(query)` receives the submitted query. The home page sends it to the [Search page](../pages/search.md) (`/search?q=…`).

Rules: keep the script font to this one word; never use it for body text, buttons or other headings.

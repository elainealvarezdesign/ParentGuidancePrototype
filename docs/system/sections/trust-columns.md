# TrustColumns

`src/sections/TrustColumns.tsx` · Used on: Home

Why people can trust Parent Guidance, with icons and text only (no photos). Cream band: a centered
`SectionHeading`, then three open columns (`<ul>`), each a white icon in a 72px solid teal-dark circle (`shadow-pg-card`), a title, one sentence
and a short uppercase note (`text-pg-eyebrow`, teal-dark). Thin `pg-line` dividers between the columns from
768px; one column below that.

| Field           | Type                        | Rules                               |
| --------------- | --------------------------- | ----------------------------------- |
| `eyebrow`       | string?                     | 2–5 words.                          |
| `title`         | string                      | Up to ~40 characters.               |
| `intro`         | string?                     | 1–2 sentences.                      |
| `items[].icon`  | `people`, `shield`, `heart` |                                     |
| `items[].title` | string                      | 2–4 words, sentence case.           |
| `items[].body`  | string                      | One sentence, up to ~80 characters. |
| `items[].note`  | string?                     | 1–3 words.                          |

Exactly three items. For a small reassurance row at the end of a page use [`TrustStrip`](./trust-strip.md).

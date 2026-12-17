# ServiceCards

`src/sections/ServiceCards.tsx` · Used on: Home

White band that sends people to the main areas of the site: a centered `SectionHeading` (eyebrow, title,
intro), then one [`UnifiedCard`](../components/cards.md#unified-card) per area in a 1 → 2 → 4 column grid
(`<ul>`), and an optional secondary "view all" button. The band has `id="help"`.

| Field                    | Type    | Rules                                                            |
| ------------------------ | ------- | ---------------------------------------------------------------- |
| `eyebrow`                | string? | 2–4 words.                                                       |
| `title`                  | string  | Up to ~40 characters.                                            |
| `intro`                  | string? | One sentence.                                                    |
| `services[].badge`       | string  | 1–2 words: the kind of support ("Live sessions", "1:1 support"). |
| `services[].title`       | string  | The area's name, as in the navigation.                           |
| `services[].description` | string  | One sentence, up to ~70 characters.                              |
| `services[].image`       | `Media` | Decorative (`alt: ""`): the card title says what it is.          |
| `services[].cta`         | `Cta`   | One short verb ("Explore").                                      |
| `more`                   | `Cta`?  | Secondary button under the grid.                                 |

Use four services; three also fill the grid well from 1024px.

# GuidedStart

`src/sections/GuidedStart.tsx` · Used on: Home

Tint band for people who do not know where to begin. A rounded photo (`rounded-pg-2xl`, 3:2) and, next to it
from 1024px (below it on smaller screens), an eyebrow phrased as their question, a title, one or two
sentences, a primary and a secondary action, and an optional one-line note with a link.

| Field       | Type                             | Rules                                                                                                  |
| ----------- | -------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `eyebrow`   | string                           | The question people have ("Not sure where to start?").                                                 |
| `title`     | string                           | Up to ~40 characters.                                                                                  |
| `body`      | string                           | 1–2 sentences.                                                                                         |
| `primary`   | `Cta` or `{ label }`             | `{ label }` alone renders a button without a destination yet: list it as an open item in the page doc. |
| `secondary` | `Cta`?                           | Secondary button.                                                                                      |
| `note`      | `{ text, link: { label, to } }`? | One short line; the link is an in-app route or `/#anchor`.                                             |
| `image`     | `Media`                          | Landscape, people doing something together; describe it in `alt`.                                      |

Max one per page.

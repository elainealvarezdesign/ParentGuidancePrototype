# Home

Route `/` · `src/app/HomePage.tsx` · Content `src/content/home.ts`

| #   | Section             | Content                                                                    | Tone  |
| --- | ------------------- | -------------------------------------------------------------------------- | ----- |
| 1   | `HomeHero`          | `homeHero` (split hero: brush stroke on desktop, faded photo below 1024px) | cream |
| 2   | `ServiceCards`      | `homeServices` (4 cards: Series, Coaching, Courses, Ask a Therapist)       | white |
| 3   | `GuidedStart`       | `homeStart` ("Not sure where to start?")                                   | tint  |
| 4   | `TrustColumns`      | `homeTrust` (3 columns, icons and text only)                               | cream |
| 5   | `FaqSection`        | `homeFaq` (7 questions, `id="faq"`)                                        | cream |
| 6   | `PartnersStrip`     | `homePartners`                                                             | cream |
| 7   | `NewsletterSection` | `homeNewsletter` (with image)                                              | sage  |

```tsx
<HomeHero content={homeHero} onSearch={(q) => navigate(`/search?q=${q}`)} />
<ServiceCards content={homeServices} />
<GuidedStart content={homeStart} />
<TrustColumns content={homeTrust} />
<FaqSection content={homeFaq} />
<PartnersStrip content={homePartners} />
<NewsletterSection content={homeNewsletter} />
```

**Open items**

- "Take the quiz" (`GuidedStart`) has no destination yet: the quiz does not exist. It renders a button
  that does nothing until a route is added to `homeStart.primary`.

**Previous home:** `ResourceTiles` and `FeatureRows` were the previous home's sections. They stay in the
catalog (Storybook) with `homeResources` / `homeWhy` until the system retires them.

**Explorations:** `/home-v1` and `/home-v2` are alternative home layouts kept for comparison. They are not
linked, reuse the shared sections where they overlap, and can be deleted now that the home is picked.

# Page override: sample sites (/examples/*)

Each sample site uses its **own** UI UX Pro Max design system (not MASTER.md), so the
samples show range. Only the "Sample site" banner and the "See another kind of shop"
footer use the MASTER tokens.

Generated with `search.py "<business>" --design-system`. Values live in `src/content/demos.ts`.

| Sample | Skill match | Heading / body font |
|---|---|---|
| Barber shop | Typography: Retro Vintage. **Colors: fallback** (no barber palette in the skill data; color searches came back off-topic) | Abril Fatface / Merriweather |
| Laundromat | Home Services (Plumber/Electrician), the closest local-service category | Poppins / Open Sans |
| Alterations & tailoring | Luxury/Premium Brand (fashion) | Cormorant / Montserrat |
| Grocery & corner market | Grocery & Shopping List | Rubik / Nunito Sans |
| Bakery | Bakery/Cafe | Playfair Display SC / Karla |
| Auto repair | Automotive/Car Dealership colors + Bold Statement typography (the dealership's Syncopate/Space Mono is hard to read in body text) | Bebas Neue / Source Sans 3 |
| Hair & nail salon | Beauty/Spa/Wellness Service | Playfair Display / Inter |
| Pet grooming | Pet Tech App | Varela Round / Nunito Sans |

## Rules applied to every sample
- Buttons use the skill's `accent` + `on_accent`, and icons and the hero panel use `primary`.
- Small text in brand color (prices, today's hours) uses `primary` only when it passes 4.5:1 on white,
  otherwise the skill's `foreground` (salon, pet grooming, grocery).
- Fixed Call / Directions bar at the bottom on phones, buttons at least 44px tall, SVG icons only.
- A clear "Sample site, made-up business" banner on every page. Sample reviews are labeled as samples.

# Page override: sample sites (/examples/*)

Every sample site uses a **different visual style** from UI UX Pro Max (`styles.csv`), with
its own palette and fonts, to show range. Only the "Sample site" banner and the
"See another kind of shop" footer use the MASTER.md tokens.

- Data: `src/content/demos.ts` (`style`, `styleLabel`, `theme`, fonts, `skillSource`)
- Style rules: `src/demo-styles.css` (glassmorphism is in `src/index.css`)
- Hooks: `data-style` on the page root and `data-part` on each piece of the template

| Sample | Skill style | What makes it look different | Fonts (skill typography) |
|---|---|---|---|
| Barber shop | vintage-analog-retro-film | Faded cream and sepia, film grain, light leak, polaroid photo frame, double-rule headings | Abril Fatface / Merriweather (Retro Vintage) |
| Laundromat | neubrutalism | 3px black borders, hard 5px offset shadows, square corners, yellow/red/teal blocks | Lexend Mega / Public Sans (Neubrutalist Bold) |
| Alterations & tailoring | exaggerated-minimalism | Black and white with one gold accent, giant weight-900 type, huge whitespace, no decoration | Bodoni Moda / Jost (Luxury Minimalist) |
| Grocery & corner market | organic-biophilic | Beige and forest green, sky-blue light, blob shapes, varied organic corners, soft shadows | Rubik / Nunito Sans (E-commerce) |
| Bakery | vibrant-and-block-based | Big solid color blocks (sunburst, pink, cyan, lime), moving stripes, 32px+ type | Fredoka / Nunito (Playful Creative) |
| Auto repair | glassmorphism | Frosted panels (15px blur, 10% white, 1px border) over a dark navy base with red and blue glows | Bebas Neue / Source Sans 3 (Bold Statement) |
| Hair & nail salon | soft-ui-evolution | Pink-to-lavender pastels, soft multi-layer shadows, 12px corners | Playfair Display / Inter (skill match: Beauty/Spa) |
| Pet grooming | claymorphism | Pastel gradients, thick white borders, inner and outer "clay" shadows, bouncy buttons | Varela Round / Nunito Sans (skill match: Pet Tech) |

## Rules applied to every sample
- Text contrast of at least 4.5:1, including on glass, pink, orange and dark sections. Small text in brand
  colors uses a darker or lighter "ink" color where the brand color fails.
- `prefers-reduced-motion`: no moving stripes or bouncing. `prefers-reduced-transparency`: solid glass panels.
- Fixed Call / Directions bar on phones, buttons at least 44px tall, SVG icons only.
- A clear "Sample site, made-up business" banner on every page, showing the design style. Sample reviews are labeled as samples.

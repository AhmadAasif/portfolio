# Portfolio UI Design

## Direction

A minimal-premium portfolio for Ahmad Aasif S. The page uses a deep navy foundation, restrained electric-blue and cyan highlights, generous spacing, subtle surfaces, and refined display typography. It should feel considered and technical without looking like a neon-heavy sci-fi template.

## Visual system

- **Background:** deep navy #0f131d with near-black #0a0e17 hero and section surfaces.
- **Text:** cool soft white #dfe2f0 for primary copy and muted blue-gray for supporting text.
- **Accent:** electric blue #adc6ff and cyan #5de6ff for emphasis, links, status marks, and orb lighting.
- **Lines:** thin, low-contrast cool-gray borders around sections and project cards.
- **Typography:** Alatsi for display headings, Instrument Sans for reading text, and Spline Sans Mono for compact labels.
- **Layout:** centered content with a maximum width around 1120px, generous desktop spacing, and compact mobile gutters.

## Page structure

1. **Header:** compact “A.” wordmark, anchor navigation for About, Skills, Projects, and Journey, plus a connection link.
2. **Hero:** two-column introduction, role chip, project/contact actions, interactive particle orb, and editorial labels.
3. **About and skills:** student profile beside a scannable set of known technologies.
4. **Selected work:** exactly two project cards—PhishShield and NEXORA ERP—with accurate descriptions, stack tags, and repository links. NEXORA is identified as a frontend prototype using local/sample data.
5. **Journey:** two compact cards for the Mumillion Digitech internship and B.Tech Information Technology education.
6. **Contact:** invitation and GitHub profile link. No email address or phone number is fabricated.
7. **Footer:** small wordmark, author credit, and back-to-top link.

## Interactive centerpiece and motion

The hero centerpiece is a custom 2D canvas particle sphere with latitude lines, a soft blue/cyan halo, and a fine rim. It initializes on the client with a capped device pixel ratio. Visitors can drag or use arrow keys to rotate it, pause motion, or reset it. Rotation stops for reduced-motion preferences. Entrance and hover motion remain short and understated.

## Responsive behavior

- Desktop uses a two-column hero and side-by-side project cards.
- At tablet widths, hero art and decorative orbit lines scale down, and content gutters tighten.
- At small mobile widths, the hero stacks, project cards become a single column, and content grids simplify to avoid horizontal scrolling.
- Keep text readable, touch targets comfortable, and decorative labels secondary to the content.

## Accessibility

- Use semantic sections, headings, and labeled navigation.
- Keep keyboard focus visible and links understandable without relying on icons alone.
- Give the interactive orb a concise accessible description and keyboard controls; hide decorative canvas details and arrows from assistive technology.
- Respect prefers-reduced-motion; all portfolio content remains available without animation.
- Maintain clear contrast for primary text and controls against dark surfaces.

## Source files

- app/page.tsx contains page structure and portfolio content.
- app/globals.css contains colors, typography, responsive layout, and transitions.
- components/hero-orb.tsx contains the interactive canvas centerpiece and controls.
- preview/preview.html and preview/preview.css contain the standalone visual preview.

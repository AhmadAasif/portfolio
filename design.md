# Portfolio UI Design

## Direction

A quiet, editorial portfolio for Ahmad Aasif S. The design pairs a near-black navy canvas with cool blue highlights, generous spacing, restrained borders, and serif display type. The page should feel considered and technical without looking like a neon-heavy sci-fi template.

## Visual system

- **Background:** near-black `#07090d`; alternate section surfaces use `#090c12` and `#0c1018`.
- **Text:** soft white `#f0f2f7` for primary copy, muted gray for supporting text.
- **Accent:** pale electric blue `#8aabff`, reserved for emphasis, links, small status marks, and 3D lighting.
- **Lines:** thin, low-contrast cool-gray borders to divide sections and frame project cards.
- **Typography:** Georgia/Times-style serif for large editorial headings and the wordmark; Arial/Helvetica sans-serif for navigation, descriptions, metadata, and controls.
- **Layout:** centered content with a maximum width around 1200px, broad margins on desktop, and compact gutters on mobile.

## Page structure

1. **Header:** compact “A.” wordmark, anchor navigation for About, Work, and Journey, and a GitHub connection link.
2. **Hero:** two-column introduction with a large “Making ideas feel real.” headline, short bio, work/about calls to action, and a restrained abstract 3D object with orbital lines and small editorial labels.
3. **About:** full-width dark band with a short student profile and an Information Technology monogram tile.
4. **Skills:** numbered skill chips for Python, JavaScript, React, Flutter, Dart, Flask, scikit-learn, SQL, and Git/GitHub.
5. **Selected work:** two project cards only—PhishShield and NEXORA ERP—with concise descriptions, stack tags, and repository links. NEXORA is identified as a frontend prototype using local/sample data.
6. **Journey:** simple two-entry timeline for the Mumillion Digitech internship and B.Tech Information Technology education.
7. **Contact:** oversized invitation and GitHub link. No email address or phone number is fabricated.
8. **Footer:** small wordmark, author credit, and back-to-top link.

## 3D centerpiece and motion

The hero centerpiece is a blue metallic faceted form with a thin orbit ring, soft halo, and low-intensity lighting. It loads on the client, uses a capped pixel ratio and low-power renderer hint, and hides if WebGL initialization fails. Rotation is subtle and stops when the visitor requests reduced motion. Entrance and hover motion should remain short and understated.

## Responsive behavior

- Desktop uses a two-column hero and side-by-side project cards.
- At tablet widths, the hero art and decorative orbit scale down, and content gutters tighten.
- At small mobile widths, the hero stacks, project cards become a single column, and timeline/contact grids simplify to avoid horizontal scrolling.
- Keep text readable, touch targets comfortable, and decorative labels secondary to the content.

## Accessibility

- Use semantic sections, headings, and labeled navigation.
- Keep keyboard focus visible and links understandable without relying on icons alone.
- Mark decorative 3D content and arrows as hidden from assistive technology; give the hero art a concise accessible description.
- Respect `prefers-reduced-motion`; keep content available if WebGL is unsupported.
- Maintain clear contrast for primary text and controls against dark surfaces.

## Source files

- `app/page.tsx` contains the page structure and portfolio content.
- `app/globals.css` contains colors, typography, layout, responsive rules, and transitions.
- `components/scene.tsx` contains the lazy-loaded Three.js hero centerpiece.
- `preview/preview.html` and `preview/preview.css` contain the standalone visual preview.


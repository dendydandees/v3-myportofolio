# Season 04 — Brutalist Design System

High-fashion brutalist visual identity blending luxury editorial sensibilities with harsh industrial design elements. Massive typography, raw noise textures, and technical-utilitarian layout driven by a 12-column asymmetric grid.

---

## Design Tokens

### Colors

| Token | Hex | Usage |
|---|---|---|
| `bg` | `#E3E2DE` | Neutral beige background |
| `text` | `#1B0E0D` | Primary text (deep brownish-black) |
| `text-deep` | `#61220F` | Highlighted phrases, category dividers |
| `accent` | `#C72A09` | Primary accent / action buttons / hover borders |
| `accent-hover` | `#a52207` | Button hover state (darkened accent) |
| `neon` | `#31EF07` | Neon green for micro-interactions, hover states, badges |
| `border` | `#D9D9D9` | Divider lines, ghost typography |
| `dark-bg` | `#1B0E0D` | Hero background, newsletter block |
| `nav-text` | `#E3E2DE` | Navigation text (for mix-blend-mode compatibility) |

### Typography

| Role | Family | Weight | Size | Tracking | Leading |
|---|---|---|---|---|---|
| Display headings | Clash Grotesk | 700 | 13.5vw (hero), 12vw (category) | -0.04em / -0.05em | 0.75–1.0 |
| Body text | General Sans | 400–600 | 16px base | – | 1.7 |
| Technical / data | JetBrains Mono | 400–700 | 10–13px | 0.05–0.3em | – |

**Font sources:**
- Clash Grotesk → Fontshare CDN (`api.fontshare.com`)
- General Sans → Fontshare CDN (`api.fontshare.com`)
- JetBrains Mono → `next/font/google`

### Spacing & Layout

| Property | Value |
|---|---|
| Grid | 12-column asymmetric |
| Section padding (desktop) | `6rem 2.5rem` |
| Section padding (mobile) | `3rem 1.5rem` |
| Max content width | `1600px` |

---

## Global Layer

### Texture Overlay

Full-viewport SVG noise grain at `z-index: 50`:

```
<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" />
<feColorMatrix type="saturate" values="0" />
```

- Opacity: `0.08`
- `mix-blend-mode: multiply`
- `pointer-events: none`
- Applies over entire interface

### Link Hover Animation

All navigation links and interactive text use a neon green underline:

```css
::after {
  height: 2px;
  background: #31EF07;
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
}
:hover::after { transform: scaleX(1); }
```

---

## Components

### Navigation

| Property | Value |
|---|---|
| Position | `fixed`, top 0, `z-index: 100` |
| Blend mode | `mix-blend-mode: difference` |
| Height | `padding: 1.5rem 2.5rem` |
| Branding | Left, uppercase bold, 24px Clash Grotesk |
| Links | Center (desktop only), uppercase General Sans, `link-neon` hover |
| Icons | Right, 24px SVG (Search, Cart), `#E3E2DE` → neon on hover |
| Mobile | Hamburger button → full-screen `#1B0E0D` overlay menu |

### Hero

| Property | Value |
|---|---|
| Height | `100vh` |
| Background | `#1B0E0D` with grayscale high-contrast image at 60% opacity |
| Headline font | Clash Grotesk 16vw (mobile) / 13.5vw (desktop) |
| Headline line-height | `0.75` |
| Headline tracking | `-0.05em` |
| Line 1 color | `#C72A09` (burnt red), left-aligned |
| Line 2 color | `#E3E2DE` (beige), indented 20vw |
| Bottom strip | `1px solid #E3E2DE` border-top |
| Metadata | JetBrains Mono, `0.25em` tracking |
| CTA button | `#C72A09` background, `#E3E2DE` text, uppercase display font |

### Manifesto

| Property | Value |
|---|---|
| Grid | Desktop 12-col: label col 1–4, text col 5–12 |
| Label | Uppercase mono, `0.3em` tracking, top border |
| Text | General Sans 32–48px, uppercase, `font-weight: 500` |
| Text indent | `3rem` (desktop), `1.5rem` (mobile) |
| Highlights | `#61220F` on key phrases |
| Separator | `1px solid #D9D9D9` between paragraphs |

### Category Divider

| Property | Value |
|---|---|
| Borders | `1px solid #D9D9D9` top and bottom |
| Text | Clash Grotesk 12vw, `#61220F` |
| Padding | Minimal vertical (2px–8px) for ribbon effect |
| Overflow | `hidden` |

### Product Grid (Asymmetric)

Grid items alternate widths and vertical offsets for "ordered chaos":

| Position | Width | Aspect | Offset |
|---|---|---|---|
| 1st | 7 columns | 4:5 | 0 |
| 2nd | 5 columns | 3:4 | +128px |
| 3rd | 5 columns | 4:5 | -64px |
| 4th | 7 columns | 16:9 | +64px |

**ProductCard behavior:**
- Image: grayscale `contrast(1.3)`, hover → scale `1.05` + desaturate slightly
- Quick View badge: `#31EF07` bg, `10px bold uppercase mono`, absolute top-right, appears on hover with 300ms ease-in-out
- Product name: Clash Grotesk bold uppercase
- Price: JetBrains Mono
- Border-bottom: `#D9D9D9` → `#C72A09` on hover
- Label: small mono label above/below

### Editorial

| Property | Value |
|---|---|
| Grid | Desktop 12-col: empty col 1–4, content col 5–12 |
| Eyebrow | Mono `0.3em` tracking, 50% opacity |
| Quote | Clash Grotesk 28–48px, uppercase, accent on key word |
| Body | General Sans 16px, 1.7 leading, 70% opacity |

### Footer

| Property | Value |
|---|---|
| Grid | 4 columns (1 column mobile) |
| Headers | Clash Grotesk 20px bold uppercase |
| Links | General Sans 14px, 60% opacity → 100% + accent on hover |
| Newsletter block | `#1B0E0D` bg, underline-style input, `#31EF07` "Send" button |
| Input focus | Border-bottom transitions to `#31EF07` |
| Bottom ghost | Clash Grotesk 8vw, `#D9D9D9`, brand name |

---

## Responsive Behavior

| Breakpoint | Changes |
|---|---|
| ≤1024px | Manifesto label/text columns adjust; footer 2-col; product offset reduced |
| ≤768px | Nav center links hidden → hamburger menu; all grids single-column; product offsets zeroed; hero CTA full-width; editorial indent column hidden |
| ≤480px | Hero headline clamped to 4rem; hero-line-2 indent reduced to 8vw |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS 4.3.1 (CSS-first `@theme`) |
| Language | TypeScript 5.8 |
| Runtimes | React 19.2.7 (Server + Client Components) |
| Package manager | bun |
| Font loading | `next/font/google` (JetBrains Mono) + Fontshare CDN |
| Output | Static export (`output: "export"`) |

### File Structure

```
src/
  app/
    globals.css        # @import "tailwindcss" + @theme tokens + base/components
    layout.tsx         # Root layout: fonts, TextureOverlay, Navigation
    page.tsx           # Home page composing all sections
  components/
    TextureOverlay.tsx # SVG fractalNoise overlay
    Navigation.tsx     # Sticky nav + mobile menu (client)
    Hero.tsx           # Full-screen hero section
    Manifesto.tsx      # 12-col editorial manifesto
    CategoryDivider.tsx # Full-width ribbon heading
    ProductCard.tsx    # Product card with hover states (client)
    ProductGrid.tsx    # Asymmetric 12-col product grid
    Editorial.tsx      # Editorial text section
    Footer.tsx         # 4-col footer + newsletter (client)
  data/
    products.ts        # Product data + TypeScript types
```

### Component Classification

| Type | Components |
|---|---|
| Server (RSC) | TextureOverlay, Hero, Manifesto, CategoryDivider, ProductGrid, Editorial |
| Client | Navigation, ProductCard, Footer |

---

## Development

```bash
bun install
bun run dev       # http://localhost:3000 (Turbopack)
bun run build     # Static export to out/
bun run lint
```

### Tailwind v4 Migration Notes

Tailwind CSS v4 uses a **CSS-first configuration** approach. There is no `tailwind.config.ts` file:

- **Theme tokens** (colors, fonts, breakpoints, animations) are defined in `globals.css` via the `@theme { }` block
- **`@import "tailwindcss"`** replaces the old `@tailwind base/components/utilities` directives
- **`@tailwindcss/postcss`** replaces `tailwindcss` + `autoprefixer` in PostCSS config
- Custom utilities use the `@utility` directive
- Newer CSS engine (Lightning CSS) handles vendor prefixing, so `autoprefixer` is removed

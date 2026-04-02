# Services Page Dark Theme CSS Plan

## Goal: Convert current light Tailwind to **dark glassmorphism** matching auth pages

**Requirements**:
```
Dark #0f172a bg + modern cards (#1e293b)
Header: 'Our Services' + 3 stats (Rating/Express/Warranty)
Filter bar: All/Maintenance/Safety/Engine... w/ active state  
Service Cards: Emoji/Category/Title/Price(green/light-blue)/Duration/Desc/'Book Service'(blue gradient hover)
Responsive grid: 3 desktop → 1 mobile
```

**Current Services.jsx**: Light gradient, emerald theme, stats grid, filter btns, service cards, booking modal.

## Plan
**1. services-dark.css** (reuse register vars):
```
:root {
  --dark-card: #1e293b;
  --price-green: #10b981;
  --btn-blue-gradient: linear-gradient(135deg, #3b82f6, #1d4ed8);
}
.services-dark-container { bg: #0f172a; }
.service-dark-card { bg: #1e293b; glass border; }
.filter-active { bg: blue glow }
.price-highlight { color: var(--price-green); }
```

**2. Update Services.jsx**:
- Import `./services-dark.css`
- Replace Tailwind classes → `.services-dark-*`
- Price: green/light-blue highlight
- Book btn: blue gradient

**3. Features**:
- Dark glass header/stats
- Glowing active filter
- Hover-lift cards w/ emoji bounce
- Blue gradient book btn shine
- Perfect responsive grid

Create services-dark.css + refactor JSX?

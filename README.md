# Hamza Yousaf - Premium Portfolio

## Project Overview
- **Name**: Hamza Yousaf Portfolio
- **Goal**: A premium, award-worthy personal portfolio website with futuristic design, glassmorphism effects, and smooth animations
- **Tech Stack**: Hono + TypeScript + Cloudflare Pages + Vanilla JS + CSS3

## Features

### Implemented
- **Hero Section**: Fast typing animation for name, animated particles canvas, floating blobs, profile card with rotating gradient ring, floating tech badges, call-to-action buttons, social links
- **About Section**: Professional bio with glass-card layout, animated stat counters (50+ Projects, 30+ Clients, 5+ Years, 10+ Certs), horizontal timeline with career milestones
- **Skills Section**: 4-category animated progress bars (AI, Web, Python/Automation, Cloud/SaaS), tech stack icon row with tooltips and hover effects
- **Services Section**: 4 service cards (AI Solutions, Web Development, SaaS Development, Automation Systems) with feature lists, hover glow effects, 3D tilt on mousemove
- **Projects Section**: 6 project cards with gradient image placeholders, overlay with live/github links, tech stack tags, category filtering (All/AI/Web/SaaS/Automation)
- **Contact Section**: Working contact form with API backend, info card with email/location/response time, social media links with glow hover effects
- **Floating Navbar**: Glassmorphism with blur, active section tracking, scroll-triggered background change, mobile hamburger menu
- **Custom Cursor**: Dot + ring cursor that follows mouse with lag, enlarges on hover over interactive elements
- **Scroll Progress**: Gradient progress bar at top of page
- **Dark/Light Theme Toggle**: Full theme switching with localStorage persistence
- **Scroll Animations**: Intersection Observer-based reveal animations with stagger delays
- **Particle Canvas**: Interactive particles that respond to mouse movement with connecting lines
- **3D Card Tilt**: Cards follow mouse position with perspective transforms
- **Magnetic Buttons**: Buttons subtly follow cursor on hover
- **Parallax Blobs**: Background blobs move with mouse
- **Typing Sound**: Optional subtle click sound on typing (activates after user gesture)
- **Fully Responsive**: Mobile, tablet, and desktop optimized
- **SEO Optimized**: Meta tags, Open Graph, Twitter cards, semantic HTML
- **Reduced Motion**: Respects `prefers-reduced-motion` accessibility preference

### API Endpoints
- `GET /` - Main portfolio page
- `GET /api/contact` - Contact API status check
- `POST /api/contact` - Submit contact form (body: `{name, email, message}`)

## URLs
- **Live Preview**: Available via sandbox URL on port 3000
- **Static Assets**: `/static/style.css`, `/static/app.js`, `/static/favicon.svg`

## Project Structure
```
webapp/
├── src/
│   └── index.tsx          # Hono app with full HTML, API routes
├── public/
│   └── static/
│       ├── style.css      # Premium CSS (~900 lines)
│       ├── app.js         # Interactive JS (~450 lines)
│       └── favicon.svg    # SVG favicon
├── dist/                  # Build output
├── ecosystem.config.cjs   # PM2 configuration
├── vite.config.ts         # Vite + Cloudflare Pages build
├── wrangler.jsonc         # Cloudflare configuration
├── tsconfig.json          # TypeScript config
└── package.json           # Dependencies
```

## Design Style
- **Theme**: Dark by default, light mode available
- **Colors**: Neon blue (#6c63ff) + Cyan (#00d4ff) + Purple (#a855f7)
- **Typography**: Inter (body) + JetBrains Mono (code/tags)
- **Effects**: Glassmorphism, gradient accents, soft shadows, smooth animations
- **Inspiration**: Apple, Tesla, Awwwards-winning developer portfolios

## Deployment
- **Platform**: Cloudflare Pages
- **Status**: Ready for deployment
- **Last Updated**: 2026-03-26

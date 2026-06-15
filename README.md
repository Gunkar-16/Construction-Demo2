# Ironclad Construction Website

A premium, modern construction company website built with React, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- **React 18** + **TypeScript**
- **Tailwind CSS v3**
- **Framer Motion** for animations
- **Vite** for bundling

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Start dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy to Vercel, Netlify, or any static host.

## Project Structure

```
src/
├── components/
│   ├── Nav.tsx          # Fixed nav with scroll-triggered background
│   ├── Hero.tsx         # Full-screen hero with animated background
│   ├── Stats.tsx        # Animated counters section
│   ├── Projects.tsx     # Featured project cards
│   ├── WhyUs.tsx        # Feature grid
│   ├── Services.tsx     # Services with hover effects
│   ├── Process.tsx      # 4-step process timeline
│   ├── Testimonials.tsx # Animated testimonial carousel
│   ├── Team.tsx         # Team member cards
│   ├── CTA.tsx          # Quote request section
│   └── Footer.tsx       # Multi-column footer
├── hooks.ts             # useCounter, useScrolled
├── App.tsx              # Root component
├── main.tsx             # Entry point
└── index.css            # Global styles + Tailwind
```

## Customization

- **Colors**: Edit `tailwind.config.js` and the inline `#FF7A00` orange accent
- **Content**: Update text/data directly in each component file
- **Fonts**: Change the Google Fonts import in `index.html`
- **Company info**: Search for "Ironclad" and replace with your company name

## Deployment

### Vercel (recommended)
```bash
npm i -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag the dist/ folder to netlify.com/drop
```

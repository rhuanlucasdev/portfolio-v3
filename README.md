# Rhuan Lucas - Portfolio V3

A high-end personal portfolio built as a black-and-white editorial experience for a creative full-stack engineer. The site focuses on cinematic photography, large typography, restrained motion, and scrollytelling interactions.

## Overview

This portfolio presents selected work, technical craft, and professional positioning through a minimal luxury visual system. The direction is inspired by editorial art direction, monochrome photography, brutalist restraint, and premium creative developer portfolios.

The site avoids generic developer-template patterns. Instead, it uses typography, spacing, photography, and subtle motion as the core design language.

## Features

- Full-screen cinematic hero section
- Editorial About and Manifesto sections
- Animated tech stack strip
- GSAP-powered Selected Work scrollytelling
- Framer Motion reveal system
- Monochrome project previews
- Responsive mobile-first layouts
- Local custom heading font with `next/font/local`
- Google font body text with `next/font/google`
- Accessible reduced-motion behavior
- Optimized images via `next/image`

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Framer Motion
- GSAP + ScrollTrigger
- React Icons
- next/image
- next/font

## Design System

**Visual identity**

- Black and white
- Warm paper accent background
- Editorial spacing
- Cinematic photography
- Large Neue Montreal typography
- Subtle monochrome details
- Minimal borders and lines
- Slow, intentional motion

**Fonts**

- Heading: Neue Montreal
- Body: Space Grotesk

## Sections

1. **Hero**  
   Full-screen introduction with cinematic background image, large name lockup, subtle parallax, and CTA.

2. **About**  
   Editorial introduction focused on performance, accessibility, clean code, and almost 3 years of professional web development experience.

3. **More About / Manifesto**  
   A deeper positioning section with philosophy, technical stack, and monochrome portrait imagery.

4. **Selected Work**  
   GSAP ScrollTrigger section with active project transitions and visual previews.

5. **Craft / Process**  
   Behind-the-scenes process section focused on research, structure, build, and refinement.

6. **Contact**  
   Minimal final call-to-action with social and contact links.

## Selected Projects

- **Finly** - finance dashboard with full-stack product thinking
- **Portfolio V3** - this editorial portfolio experience
- **Velour** - creator SaaS concept for idea capture and hook generation

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

## Scripts

```bash
npm run dev
```

Starts the local development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Starts the production server after building.

```bash
npm run lint
```

Runs ESLint.

## Project Structure

```txt
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  components/
    About.tsx
    Contact.tsx
    Hero.tsx
    MoreAbout.tsx
    Process.tsx
    SelectedWork.tsx
  lib/
    animations.ts
public/
  fonts/
  images/
```

## Animation System

Reusable motion primitives live in:

```txt
src/lib/animations.ts
```

Included animation utilities:

- `container`
- `fadeUp`
- `fadeIn`
- `lineReveal`
- `imageReveal`
- `borderRevealX`
- `borderRevealY`
- `slowScale`

The motion language is intentionally restrained:

- opacity
- subtle `y` movement
- image scale
- clip-path reveal
- slow parallax
- minimal hover movement

## Accessibility & Performance

- Respects `prefers-reduced-motion`
- Uses semantic sections and headings
- Uses `next/image` for image optimization
- Uses font loading through `next/font`
- Avoids unnecessary visual noise and heavy effects
- Keeps GSAP usage scoped to meaningful scroll interactions

## Assets

Main visual assets are stored in:

```txt
public/images/
```

Current image set:

- `newHero.png`
- `about.png`
- `moreAbout.png`
- `setup.png`
- `finly.png`
- `portfolio.png`
- `velour.png`
- `NewCloseup.png`

## Contact

- Email: `rhcarvalhodev@gmail.com`
- GitHub: [github.com/rhuanlucasdev](https://github.com/rhuanlucasdev)
- Instagram: [@rhlucasc\_](https://www.instagram.com/rhlucasc_/)

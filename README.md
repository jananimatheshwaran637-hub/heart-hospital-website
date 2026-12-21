# Heart Hospital — GSAP Scroll-Animated Website

A responsive, modern Heart Hospital website built with **React**, **Vite**, **GSAP ScrollTrigger**, **Lenis**, and **Lucide React**. Features a true pinned, scroll-controlled hero video (no autoplay), horizontal pinned cardiology showcase, sticky split treatment pathways, scrubbed ECG heartbeat animations, facility lightbox gallery, validated appointment enquiry form, and full reduced-motion support.

## Features

- **Scroll-Controlled Cinematic Hero (`.video-section`)**
  - Pinned via GSAP `ScrollTrigger` (`pin: true`, `scrub: 1`, `invalidateOnRefresh: true`).
  - No `autoplay` and no `loop`: opens paused on frame 0 (`hero-first-frame.jpg`), advances frame-by-frame as you scroll down, freezes when you stop, and reverses smoothly as you scroll back up.
  - All-intra H.264 video (`public/videos/hero-consultation.mp4`, 96/96 I-frames, 1280×720, 24 fps) for instant, flicker-free forward and reverse seeking.
  - Responsive pin distance & composition: Desktop (`>= 1024px`) full-bleed `+=3000`, Tablet (`768px–1023px`) uncropped `16:9` stage `+=2000`, Mobile (`< 768px`) uncropped `16:9` `object-fit: contain` stage `+=1500` (plus side-by-side split layout in mobile landscape).
- **Preloader & Adaptive Navigation**: SVG ECG stroke reveal preloader, frosted scroll-adaptive navbar with progress hairline, and full-screen mobile menu drawer.
- **Full Hospital Sections**
  1. Hero Section (scroll-scrubbed consultation video)
  2. About Us (word-by-word scrubbed reading highlight, clipped atrium image, parallax stethoscope detail, care pillars)
  3. ECG Heartbeat Interlude (scroll-scrubbed SVG waveform + drifting discipline marquee)
  4. Cardiology Services (desktop pinned horizontal scrolling track with inner image parallax and `01 / 06` counter; responsive grid on tablet/mobile)
  5. Advanced Treatments (sticky visual showcase with `clip-path` masked transitions synced to scroll and interactive `01`–`05` tabs)
  6. Our Specialists (role-based placeholder profile cards)
  7. Medical Facilities (bento parallax gallery + accessible lightbox modal with `Escape` close)
  8. Patient Care Journey (scroll-scrubbed vertical crimson timeline across 4 stages)
  9. Appointment Booking (client-side validated enquiry form with demo confirmation state)
  10. Contact Us & Footer (editable placeholder contact cards, stylized map pin, monumental scrolling wordmark, Back to Top button)
- **Accessibility & Performance**
  - `gsap.context()` / `gsap.matchMedia()` cleanup for React StrictMode safety.
  - Full `prefers-reduced-motion: reduce` support.
  - Zero horizontal overflow across desktop, tablet, and mobile breakpoints.

## Tech Stack

- **React 19** & **Vite 6**
- **GSAP 3.13** (`ScrollTrigger`)
- **Lenis 1.3** (smooth wheel scrolling synced with `ScrollTrigger`)
- **Lucide React** (icons)
- Pure modern CSS with custom properties (`src/styles/`)

## Installation & Running Locally

Requires **Node.js 18+** (tested on Node.js 24.18.0) and **npm**.

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

The development server runs on `http://localhost:5173` by default.

## Project Structure

```text
hearthospital-website/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── public/
│   ├── images/              # Local optimized hospital, specialist & poster images
│   └── videos/
│       └── hero-consultation.mp4  # All-intra H.264 scroll-scrubbed hero video
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── data/
    │   └── hospitalData.js  # Centralized content & editable institutional placeholders
    ├── styles/
    │   ├── variables.css    # Palette, typography, spacing tokens
    │   ├── global.css       # Reset, utilities, buttons, reduced motion
    │   └── sections.css     # Section layouts & responsive breakpoints
    └── components/
        ├── Preloader.jsx
        ├── Navbar.jsx
        ├── EcgLine.jsx
        ├── HeroSection.jsx
        ├── AboutSection.jsx
        ├── HeartbeatBand.jsx
        ├── CardiologySection.jsx
        ├── TreatmentsSection.jsx
        ├── SpecialistsSection.jsx
        ├── FacilitiesSection.jsx
        ├── PatientCareSection.jsx
        ├── AppointmentSection.jsx
        ├── ContactSection.jsx
        └── Footer.jsx
```

## Customizing Before Production Launch

All placeholder institutional content is intentionally kept free of fabricated names, awards, credentials, or statistics. Update [src/data/hospitalData.js](src/data/hospitalData.js) with your verified details before deploying:

- Hospital name, tagline, street address, phone numbers, emergency desk line, email, and OPD hours (`SITE`)
- Verified physician names, qualifications, and bios (`SPECIALISTS`)
- Social links (`SITE.social`) and embedded map coordinates in `ContactSection.jsx`
- Connect the appointment form submit handler in `src/components/AppointmentSection.jsx` to your backend booking API, CRM, or email service (it currently operates as a client-side demo confirmation).

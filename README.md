# Vitowebsite

An animated, scroll-driven landing page for a fantasy/gaming brand ("Zentry"-style), built with React, GSAP, and Locomotive Scroll.

## The Problem

Award-winning landing pages rely heavily on smooth-scroll and scroll-triggered animation to create an immersive feel. This project is a hands-on exploration of that pattern: video-driven hero transitions, animated titles, and a smooth-scrolling page experience, built section by section with React and GSAP.

## Demo

Live: https://vitoweb.vercel.app

## Tech Stack

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?logo=greensock&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)

- React 19 + Vite
- GSAP (`@gsap/react`, `ScrollTrigger`) for scroll-driven animations
- Locomotive Scroll for smooth scrolling
- Framer Motion for additional transitions
- Tailwind CSS 4
- `react-icons`, `clsx`, `react-use`

## Architecture

- `src/App.jsx` — initializes `LocomotiveScroll` on the main scroll container and composes the page sections
- `src/components/Hero.jsx` — video-driven hero section with a clickable video-swap transition (4 looping hero videos)
- `src/components/AnimatedTitle.jsx` — reusable component that splits and animates titles on scroll via a GSAP timeline + `ScrollTrigger`
- `src/components/{About,Features,Story,Contact,Footer,Navbar,VideoPreview,Button}.jsx` — remaining page sections and shared UI
- `public/videos/` — hero and feature video clips
- `public/img/`, `public/fonts/`, `public/audio/` — gallery images, custom display fonts, and ambient audio used across sections

## Features

- Smooth scrolling via Locomotive Scroll
- Scroll-triggered title and section animations (GSAP `ScrollTrigger`)
- Video-driven hero with interactive video switching
- Image gallery and feature sections with custom fonts
- Responsive layout

## Local Setup

```bash
git clone https://github.com/Vedantd2003/Vitowebsite.git
cd Vitowebsite
npm install
npm run dev
```

Other scripts:
- `npm run build` — production build
- `npm run preview` — preview the production build
- `npm run lint` — run ESLint

## What I Learned

- Combining Locomotive Scroll's virtual scroll with GSAP `ScrollTrigger` requires syncing both libraries' scroll positions, otherwise triggers fire at the wrong offsets.
- Preloading and swapping multiple background videos smoothly (the hero section) needs careful handling of video load state to avoid flicker.
- Splitting animated titles into a reusable `AnimatedTitle` component made it easy to apply the same scroll-reveal effect consistently across sections.

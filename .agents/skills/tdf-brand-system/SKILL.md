---
name: tdf-brand-system
description: Safe local design playbook for Taller de Fotografía pages. Apply when defining visual tokens, polishing this brand, or adapting responsive and motion behavior.
---

# Taller de Fotografía — design playbook

Use the existing photography-school identity and reference site as the source of truth. Keep the workshop green, official logo, camera imagery, Spanish Argentina voice, and static HTML/Tailwind stack. Do not replace these with a generic SaaS or template aesthetic.

## Before building

- Define reusable semantic tokens first: brand colors, text/surfaces, typography, 8px spacing rhythm, radii, elevation, icon size/stroke, and motion.
- Pick a clear art direction tied to photography education; keep one memorable visual element and let surrounding UI stay quiet.
- Use SVG icons, never emoji; keep contrast AA, visible keyboard focus, touch targets, responsive layout, and `prefers-reduced-motion` support.
- Review existing `PRODUCT.md` / `DESIGN.md` if present; never invent their contents.

## Stack and motion

- This repository is a static HTML/CSS/JavaScript landing page. Do not add React, shadcn components, Motion, Anime.js, or other runtime dependencies just to style it.
- Prefer native CSS transitions on `transform` and `opacity` for small, purposeful feedback; keep controls usable during motion and disable nonessential movement for reduced-motion users.
- Only use Motion React in a React project; only use Anime.js v4 when its SVG/timeline capabilities are genuinely needed and the dependency is explicitly chosen.

## Critique

Use the verbs `polish`, `typeset`, `layout`, `colorize`, `animate`, `distill`, `clarify`, `adapt`, `critique`, and `audit` as review lenses. Avoid gradient text, decorative side stripes, nested cards, gratuitous status dots, hover-only information, and generic beige/serif or purple-gradient defaults.

Verify the finished page at 390px, 768px, and 1440px, plus keyboard focus and reduced motion. Do not claim browser verification unless a browser was actually used.

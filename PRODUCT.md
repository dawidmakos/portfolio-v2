# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Hiring teams evaluating Dawid Makos for a front-end engineering role: recruiters screening quickly, hiring managers judging fit, and engineering leads checking depth. They arrive from a CV, LinkedIn or a job application, often skimming between other candidates, and need to decide whether to reach out or move Dawid forward.

## Product Purpose

A personal portfolio for Dawid Makos, Front-end Engineer. It shows what Dawid has designed, built and shipped, explains how Dawid works, and makes getting in touch easy. Success means a hiring team gets in touch or sends an interview invitation.

## Positioning

A product-minded engineer. Dawid came to engineering from product and web roles (Product Executive at Reed, e-commerce and web content work at doTERRA and igus UK) and now builds production front-ends in TypeScript, React and Next.js. Dawid connects product decisions with engineering ones: specs, user stories and stakeholders on one side, architecture, migrations and standards on the other. Accessibility (WCAG, GDS) is a real strength, but it supports the pitch rather than being the headline.

## Operating Context

- Visitors usually read on desktop during screening, and on mobile when following a link.
- Pages: Home, Projects (index and case studies), About (experience, toolkit, life outside work), Contact.
- Contact form delivers through Resend (`RESEND_API_KEY`, `CONTACT_TO`, optional `CONTACT_FROM`).
- Bilingual: English and Polish via next-intl, with copy in `messages/en.json` and `messages/pl.json`.
- Light and dark themes with a user toggle.

## Capabilities and Constraints

- Next.js 16 App Router with `[locale]` routing, Tailwind CSS 4, Base UI, next-intl.
- Every piece of copy must exist in both locales, and layouts must cope with the length of Polish strings.
- Case studies follow Overview, The challenge, What I built, with an optional live demo link.
- Testing: node test runner for unit tests (for example contact validation) and Cypress for end-to-end tests.

## Brand Commitments

- Name: Dawid Makos. Role title: "Front-end Engineer". Home link label: "damyco".
- Tagline: "Enhancing the web, one pixel at a time."
- Voice: plain, friendly, first person, British spelling, with no hype.
- Existing copy and the isometric hero illustration (monitor, laptop, floating windows, spinning gears) are kept as they are unless Dawid approves a change.

## Evidence on Hand

- Case studies: every project in `src/features/projects/projects.ts` (copy under `Projects.items` in `messages/*.json`), each with a screenshot at `public/projects/<id>/page.png` (damyco also has `page-light.png`). Among them are the E-commerce platform (sign-in and checkout for Sign In App) and Whitehall-UI (open-source React 19 and Tailwind CSS 4 component library based on the GOV.UK Design System, on npm and as a shadcn registry, with a Storybook).
- Experience history (NEC Software Solutions, Sign In App, Reed, doTERRA, igus UK) and the toolkit in `src/features/about/about.ts`; role titles, summaries and toolkit category names in `messages/*.json`.
- Portrait: `public/about/dawid-cutout.png` (cut-out, shown on the accent disc).
- None of these exist, and none may be invented: testimonials, client logos, quantified impact metrics, employer endorsements.

## Product Principles

1. Respect the screener's time: who Dawid is, what Dawid does and how to get in touch should be clear within seconds.
2. Show the reasoning, not just the output: case studies explain the problem, the decisions and the result.
3. The site is evidence: its own quality, accessibility and performance prove the claims.
4. Stay truthful and specific: describe real work and real scope, never inflated claims.
5. Treat both languages as first-class: Polish gets the same care as English.

## Accessibility & Inclusion

WCAG 2.2 AA across the whole site: keyboard operability, screen reader support, visible focus, contrast in both light and dark themes, respect for `prefers-reduced-motion`, and accessible form errors on Contact.

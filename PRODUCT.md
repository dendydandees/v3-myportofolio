# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro with Svelte islands, static output. Canvas UI effects use its Svelte registry flavor. Chosen by the user on 2026-10-12.

## Users

Four audiences, in rough order of what the site must win:

- **Hiring managers and recruiters** evaluating Dendy Dharmawan for senior or lead engineering roles. They skim for seniority, stack, and shipped work, decide in well under a minute, and leave via email or LinkedIn.
- **Freelance and contract clients** checking whether he can own a build. "Open to select freelance" is a live offer.
- **Peer engineers**, mostly arriving from GitHub, judging taste and craft.
- **A photography audience** reading the photographs as a body of work.

No page is tuned for one audience at the cost of the others.

## Product Purpose

Personal portfolio for **Dendy Dharmawan**, software engineer based in Jember, Indonesia, currently Head of Technology at Fisiohome. It turns a cold visitor into an inbound conversation (role or contract) by demonstrating capability rather than asserting it: the site itself is the work sample. Success is a qualified email or LinkedIn message.

## Positioning

Craft is shown, not claimed. An Indonesia-based engineer with a remote track record across Singapore (Luwjistik), Australia (Shippit), and Indonesia (Telkom Indonesia, Machine Vision Indonesia), now leading technology at Fisiohome, with photography as a genuine second discipline.

## Operating Context

Usually a first and only visit. Desktop for hiring and client review; mobile heavily for social- and message-referred traffic. No signup, no funnel. The contact path is reachable from anywhere on the site.

## Capabilities and Constraints

- Static site. No backend, database, API routes, or CMS. Content lives in typed data files in the repo.
- Two surfaces: the home page (who, work history, archive, contact) and `/photography` (the photograph archive as its own full-screen experience).
- Work history is presented as the selected works. The older personal and client projects (2020-2021) are a compact archive.
- Copy is English-only.
- Canvas UI effects that need the experimental html-in-canvas API run only in supporting Chrome builds; every page must be complete without them.

## Brand Commitments

- Name: **Dendy Dharmawan**. Role line: Software Engineer. Location: Jember, Indonesia.
- Contact: dendydharmawanq@gmail.com, GitHub `dendydandees`, LinkedIn `dendy-dharmawan`.
- Voice: terse, declarative, no marketing superlatives. Register: "I build software that feels fast, reliable, and clean."
- References the user named as binding inspiration: surya-aditya.com (overall), mariavasilyeva.com (photography), canvasui.dev (components and effects).

## Evidence on Hand

**Real:**

- Work history with real dates, roles, and stacks: Fisiohome, Shippit, Luwjistik (two roles), Machine Vision Indonesia, Telkom Indonesia.
- Nine older projects (Permisi Paket, Instant WhatsApp, Portfolio v1/v2, Diagnose, Task App, ChatAja Jobs/B2B/Landing) with year, stack, and context.
- 45 photographs owned by Dendy (`public/photos/`), with titles and some places.

**Absent, never fabricate:** stats or counts (years, projects, commits, cities), testimonials, client logos, awards, benchmark numbers, project links that were not supplied, photo years or places not supplied.

## Product Principles

1. **The artifact is the argument.** A performance or polish regression is a credibility regression.
2. **Decide in one pass.** Who, what, proof, and contact land in a single scroll of the home page on any device.
3. **Never fabricate proof.** Ship real work or ship less.
4. **Engineering leads on the home page; photography owns its own room.** The photography route is a complete body of work, not hiring material, and the home page links to it without competing with the engineering case.
5. **Static and self-contained.**

## Accessibility & Inclusion

`prefers-reduced-motion` is a required branch for every animation; the static end state is the complete, readable layout. No horizontal page overflow at 390px. Hover-only affordances have a touch equivalent. Effects never hide content that is not otherwise reachable.

---
order: 2
eyebrow: "02 — Aura · AI — 2026"
titleLead: "One funnel,"
titleItalic: "one source of truth"
summary: "Analytics v2 for an AI sales platform: one funnel from sessions to AI call analyses, a shared query layer, role-scoped views and and a KPI contract with one definition per metric."
company: "Aura"
period: "2026"
role: "Senior Software Engineer"
stack: ["React", "TypeScript", "Data visualization", "AI call analysis", "LLMs"]
demo: funnel
cover: "../../assets/mockups/aura-analytics.png"
coverAlt: "Mockup of Aura Analytics v2: KPI cards, the funnel from sessions to sales, and a heatmap of when people book calls."
---

## The problem

Aura's revenue runs on one funnel — **visitor sessions → leads → booked calls → sales → AI call analyses** — but each team read it from a different place, with different definitions. Numbers disagreed in meetings, and nobody trusted the dashboard.

## What I built

Analytics v2, a redesign of the dashboard around a single, shared model of that funnel.

- **A shared query layer.** Every chart reads the same definitions, so "a lead" means the same thing on every screen.
- **Role-scoped views.** Sales, operations and leadership each see the slice they act on, built from the same data.
- **A KPI contract.** Each metric has one written definition, shared by every team.
- **"When people book".** A heatmap of booking demand by day and hour, so the team can staff calls when prospects actually want them.

## AI on top of the data

Every sales call is analysed by AI and lands in the funnel as its own stage. The same data model feeds an AI assistant that answers questions about the funnel with full context — grounded in the company's own numbers, not guesses.

Explore an illustrative version of the funnel below — focus or hover a stage to see how much carries on to the next.

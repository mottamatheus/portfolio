---
order: 3
eyebrow: "03 · Globo · 2022 to 2026"
titleLead: "A CMS behind"
titleItalic: "400+ apps"
summary: "Multi-tenant content and API administration for 80+ teams, plus micro-frontends serving 1,000+ daily clients."
company: "Globo"
period: "2022 to 2026"
role: "Fullstack Software Engineer"
stack: ["React", "TypeScript", "Next.js", "Micro-frontends"]
cover: "../../assets/mockups/globo-cms.png"
coverAlt: "Mockup of the Globo CMS: a team switcher, a table of apps with their APIs and status, and the micro-frontends loaded on the page."
---

## The problem

Globo is Brazil's largest media group. Dozens of product teams needed to manage their own content and APIs without waiting on a central team, and without each one building its own admin.

## What I built

A multi-tenant CMS/CMA platform: one administration product that every team configures for its own content and APIs.

- **80+ teams** use it to run their content and API administration.
- **400+ apps** are managed through it.
- **Micro-frontends** let teams ship their parts of the interface independently, serving **1,000+ daily clients**.

## What I learned

When 80 teams are your users, the interface is the contract. Small inconsistencies multiply, so most of the work was in shared components, clear defaults and making the right thing the easy thing.

## A decision I drove

Moving the frontend to **Module Federation**. Splitting one large frontend into independently deployed micro-frontends meant a team could ship its part without waiting on everyone else's release, and a problem in one part no longer held back the rest. Shared component libraries kept those separate parts looking and behaving like one product.

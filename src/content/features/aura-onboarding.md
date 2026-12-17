---
order: 1
eyebrow: "01 — Aura · AI — 2026"
titleLead: "The onboarding that"
titleItalic: "thinks in states"
summary: "LLM-powered onboarding for an AI sales platform: a 5-step state-machine wizard with AI profile extraction and Stripe checkout in the flow, released behind A/B experiments."
company: "Aura"
period: "2026"
role: "Senior Software Engineer"
stack: ["React", "TypeScript", "LLMs", "State machines", "Stripe", "A/B testing"]
demo: wizard
---

## The problem

Aura is an AI-native sales platform, and its sign-up was where activation was won or lost. New accounts needed a profile, a connected calendar and a plan before the product could do anything useful, and every extra screen was a chance to drop off.

## What I built

A five-step onboarding wizard — **Profile → Calendar → Plan → Checkout → Done** — modelled as an explicit state machine instead of a pile of booleans. Every step has named states and allowed transitions, so "can the user go back from checkout?" is a line in a table, not a guess.

- **AI profile extraction.** An LLM drafts the business profile from what we already know, so users correct a draft instead of filling a blank form.
- **Checkout inside the flow.** Stripe runs as one state of the machine, so payment success, failure and retries are ordinary transitions.
- **A path for people who don't pay yet.** Sign-ups without payment details are offered a short setup call booked straight into the team's calendar, and a lead score routes larger teams and solo users to the right person.
- **Released behind A/B experiments**, so each change to the flow was measured against the current one before it shipped to everyone.

## Why a state machine

Wizards fail at the edges: a back button mid-payment, a refresh on step three, an expired card. Making the states explicit turned those edge cases into design decisions the whole team could read and test.

Try the simplified machine below — it uses the same transition rules.

<!-- TODO(Matheus): confirm steps 4–5 are named Checkout and Done; confirm the setup-call path shipped (it was proposed in Aug 2026); add the measured result of the A/B tests (activation or conversion change) before launch. -->

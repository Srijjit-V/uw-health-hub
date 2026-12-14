# Paste-ready text for the Final Prototype doc

Screenshots are in `docs/screenshots/`. The onboarding screens were designed by Abby. The style guide is Edward's.

## Interactive Prototype (doc page 7)

**App/Website:** The interactive prototype is a clickable website built with React and Vite, made with Claude Code. It uses fake local data only. There is no backend, account or database.

**Hosted on:** GitHub Pages and Vercel.

- GitHub Pages: `https://srijjit-v.github.io/uw-health-hub/`
- Vercel: `https://uw-health-hub.vercel.app/`
- Code: `https://github.com/Srijjit-V/uw-health-hub`

To see the numbered usage scenario callouts, add `#/?demo=1` (Scenario 1) or `#/?demo=2` (Scenario 2) to the link.

## Onboarding slides

One title line each, no long description.

| Slide title | Screenshot |
|---|---|
| Onboarding 1: Welcome | `welcome-1440.png` |
| Onboarding 2: Features | `features-1440.png` |
| Onboarding 3: Privacy | `privacy-1440.png` |

## Usage Scenario 1: Participant A, domestic transfer student

| Slide title | Screenshot (tagged) | Clean version |
|---|---|---|
| Step 1: Home, opens the Document Checklist | `scenarios/Scenario1-1-Home.png` | `scenarios/Scenario1-1-Home-clean.png` |
| Step 2: Checklist, picks Transfer student | `scenarios/Scenario1-2-Checklist-Transfer.png` | `...-clean.png` |
| Step 3 and 4: Guide, clicks Next | `scenarios/Scenario1-3-Guide.png` | `...-clean.png` |
| Step 5: Resources, finds the free Nurse Advice Line | `scenarios/Scenario1-4-Resources.png` | `...-clean.png` |

## Usage Scenario 2: Participant B, international student

| Slide title | Screenshot (tagged) | Clean version |
|---|---|---|
| Step 1: Home, opens the Document Checklist | `scenarios/Scenario2-1-Home.png` | `scenarios/Scenario2-1-Home-clean.png` |
| Step 2: Checklist, picks International student | `scenarios/Scenario2-2-Checklist-International.png` | `...-clean.png` |
| Step 3 and 4: Glossary, searches "titer" and reads it | `scenarios/Scenario2-3-Glossary.png` | `...-clean.png` |
| Step 5: Resources, finds free Interpreter Services | `scenarios/Scenario2-4-Resources.png` | `...-clean.png` |

## Things to verify before submitting

- **"Health history form"** is in our low-fi checklist (contact: UW Medicine Medical Records). We could not find an official UW page for it, so the checklist has no link for it. Please confirm it is a real UW form, or rename it.
- **"Proof of insurance"** now lists Husky Health Center as the contact (the low-fi said "UW Student Health").
- **Onboarding wording** (Abby's Features slide) says "Organize your medical records" and "Keep track of visit summaries..." The site does not store anything. We kept Abby's words. Consider rewording to "Know what records to ask for" so it matches the no-storage promise.
- **Husky Health Center link** now goes to `https://wellbeing.uw.edu/husky-health/`. The older "about" page link returned an error.
- UW rules change. Re-check the vaccine requirements on UW's page before presenting.

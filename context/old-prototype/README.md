# RecordReady: Usage Scenarios 1 & 2, Hi-fi Prototype

**Project:** Improving Understanding and Accessibility of Medical Records for UW Students
**Course:** INFO 200, Section BF. Final deliverable: high-fidelity prototype
**This part:** Usage Scenario 1 and Usage Scenario 2 screens

---

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The working hi-fi prototype. Double-click to open it in any browser. No install, no login, no internet needed (fonts load from Google Fonts if you're online). |
| `screenshots/` | 16 PNG images of every scenario screen: 8 **with** the orange scenario tags and 8 **clean** (`-clean.png`), ready to paste into the Google Doc or slides. |
| `README.md` | This file: what the prototype shows and how it maps to our doc. |
| `HANDOFF.md` | Instructions for teammates, plus a prompt you can paste into Claude to keep working on it. |

---

## How to open and use it

1. Open `index.html` in Chrome, Safari, Edge or Firefox.
2. The dark bar at the top is **not part of the website**. It's a prototype control bar for jumping to each scenario screen and turning the orange scenario tags on or off.
3. Click around like a real user. These all work:
   - The **menu button** (top left) opens a drawer with every section
   - The **Transfer / International** toggle and the checkboxes on the checklist
   - **Next / Back** in the step-by-step guide (5 steps)
   - The **glossary search**, the **A–Z letters**, and the **Related** word buttons
   - Every **Visit site** link opens the real UW page in a new tab

Optional address tricks (type them before the `#`):
- `index.html?clean#s1-home` hides the dark prototype bar
- `index.html?clean&notags#s1-home` hides the bar and the orange tags (clean screens)

---

## Usage Scenario 1: Participant A, domestic transfer student

Participant A transferred from a community college in Spokane, has records in three portals, and already had a registration hold over a missing vaccine record.

| Step | What he does (from our doc) | Screen | Screenshot |
|---|---|---|---|
| 1 | Starts on Home and clicks the Document Checklist | Home (`#s1-home`) | `Scenario1-1-Home.png` |
| 2 | Picks "Transfer student" and sees each document and who to contact | Checklist (`#s1-checklist`) | `Scenario1-2-Checklist-Transfer.png` |
| 3 | Goes back Home and opens the Step-by-step guide | Home (`#s1-home`) | `Scenario1-1-Home.png` (tag 3) |
| 4 | Clicks Next through the guide until he understands what to do | Guide, Step 2 of 5 (`#s1-guide`) | `Scenario1-3-Guide.png` |
| 5 | Finds the free nurse advice line in the UW Resource Directory | Resources (`#s1-resources`) | `Scenario1-4-Resources.png` |

## Usage Scenario 2: Participant B, international student

Participant B is from Vietnam. Her vaccine records are handwritten in Vietnamese, UW couldn't verify two of them, and she struggles with English medical terms.

| Step | What she does (from our doc) | Screen | Screenshot |
|---|---|---|---|
| 1 | Starts on Home and clicks the Document Checklist | Home (`#s2-home`) | `Scenario2-1-Home.png` |
| 2 | Picks "International student" and sees documents and contacts | Checklist (`#s2-checklist`) | `Scenario2-2-Checklist-International.png` |
| 3 | Goes back Home and searches a medical term ("titer") | Home (`#s2-home`) | `Scenario2-1-Home.png` (tag 3) |
| 4 | Reads a plain-English explanation instead of using Google Translate | Glossary (`#s2-glossary`) | `Scenario2-3-Glossary.png` |
| 5 | Finds free UW Medicine interpreter services | Resources (`#s2-resources`) | `Scenario2-4-Resources.png` |

---

## How it matches our low-fi wireframes (Screens 1–5 in the doc)

- **Every screen:** menu button top left, and the "We do not store your information." banner at the bottom.
- **Screen 1 (Home):** search bar in the upper middle → three cards (guide, glossary, checklist) → one big resources button → banner.
- **Screen 2 (Guide):** "Step 2 of 5" progress bar, short step text with a visual next to it, Back / Next buttons, and "Don't know how to continue?" linking to UW Medicine's Medical Records page.
- **Screen 3 (Glossary):** same search bar as Home, an A–Z strip, plain-English definitions. Titer and reactive are the examples, from Participant B's interview.
- **Screen 4 (Resources):** cards with an icon, a one-line summary and a link button, including the nurse advice line, interpreter services and the Medical Records page.
- **Screen 5 (Checklist):** Transfer / International choice at the top, a list that changes to match, "Who to contact" on each item, and a link back to the guide.

### Differences from the doc to confirm with the team
1. **Site name "RecordReady"** is a placeholder; the doc doesn't name the site. To rename it, search `RecordReady` in `index.html` and replace it.
2. **Guide visual:** the doc says each step shows a MyChart screenshot. We didn't have real screenshots, so each step has a drawn example instead (where to ask, what to say, what the record should show, what to send, what happens next). It can be swapped for real MyChart screenshots.
3. **Extra content** written for the prototype: the checklist items, the 5 guide steps, the 11 glossary terms, and the 6 resource cards. Vaccine rules come from UW's public pages (sources below); have the team read them over.
4. **No phone numbers** on the resource cards, because UW's pages list conflicting numbers. The cards link to the official pages instead.
5. The footer says **"Student prototype · Not an official UW website"** so nobody mistakes it for a real UW page.

---

## Design choices (for the write-up)

- **Fonts:** *Atkinson Hyperlegible* for body text. It was designed for readability, which helps students like Participant B who read medical English as a second language. *Bricolage Grotesque* for headings.
- **Colors:** pine green `#0E5A52` (main), warm yellow `#F2B04C` (accent), off-white `#F4F6F5` (background), dark green `#0B3D38` (privacy banner). Text meets WCAG contrast (4.5:1 or better).
- **Orange `#C2410C`** is used only for the scenario tags, so they read as notes on top of the design, not as part of the site.
- **Accessibility:** real buttons, links and labeled inputs; every clickable target is at least 44px; works with the keyboard (Tab, Enter, Esc closes the menu); the layout stacks on a phone.
- **Trust:** "No login · Free for UW students" in the header and "We do not store your information." on every screen respond to Participant A ("If it's another app with another login, I'm out") and Participant B ("If I don't know who can see my records…"). The glossary says "explanations, not diagnoses," responding to Participant A ("I want it explained, not diagnosed").

---

## Sources for the facts on the screens
- UW immunization requirements (MMR, MenACWY, processing time, holds): https://wellbeing.uw.edu/husky-health/immunity/general-requirements
- Husky Health nurse advice: https://wellbeing.uw.edu/husky-health/services/nurse-advice/
- UW Medicine Interpreter Services (free, 80+ languages, document translation): https://www.uwmedicine.org/patient-resources/interpreter-services
- UW Medicine medical records requests: https://www.uwmedicine.org/patient-resources/access-medical-records-images
- Husky Health Center: https://wellbeing.uw.edu/husky-health/about-husky-health
- Washington State MyIR Mobile / immunization records: https://doh.wa.gov/immsrecords

UW's pages were updated at different times, so double-check the current rules before presenting.

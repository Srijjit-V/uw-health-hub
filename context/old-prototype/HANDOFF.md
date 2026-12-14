# Handoff: Usage Scenarios 1 & 2 Hi-fi Prototype

Instructions for me and my teammates on how to use, share, and change this prototype.

---

## Part 1: Quick start (2 minutes)

1. **Unzip** `usage-scenarios-prototype.zip` (right-click → Extract All on Windows, or double-click on Mac).
2. **Open** `index.html`. It opens in your web browser like a real website.
3. **Click through Scenario 1** using the dark bar at the top: Home → Checklist → Guide → Resources.
4. **Click through Scenario 2**: Home → Checklist → Glossary → Resources.
5. Untick **"Show scenario tags"** in the dark bar to see the screens without the orange notes.

## Part 2: Putting screens in the Google Doc

1. Open the `screenshots` folder.
2. Use the files **with** tags (`Scenario1-1-Home.png` etc.) under each Usage Scenario to show what the person clicks.
3. Use the **`-clean.png`** files anywhere you need plain screens (the final prototype section, slides, pitch video).
4. In Google Docs: **Insert → Image → Upload from computer**, and pick the PNG.
5. Suggested captions:
   - *Scenario 1, Step 1–3: Participant A starts on Home and opens the Document Checklist, later the Step-by-step guide.*
   - *Scenario 1, Step 2: He selects Transfer student and sees what UW needs and who to contact.*
   - *Scenario 1, Step 4: He clicks Next through the guide for requesting records.*
   - *Scenario 1, Step 5: He discovers the free nurse advice line.*
   - *Scenario 2, Step 1–3: Participant B opens the Document Checklist, then searches "titer."*
   - *Scenario 2, Step 2: She selects International student.*
   - *Scenario 2, Step 4: The glossary explains titer and reactive in plain English.*
   - *Scenario 2, Step 5: She discovers free UW Medicine interpreters.*

## Part 3: Sharing it with the team

- **Easiest:** upload the whole zip to the team's Google Drive folder. Teammates download, unzip, and open `index.html`.
- **As a live link (optional, free):** go to https://app.netlify.com/drop and drag the unzipped folder onto the page. You get a public web link in seconds. Anyone with the link can see it, which is fine for a class prototype.
- **Making it match teammates' screens:** our colors and fonts are listed in `README.md` under "Design choices." Send that section to anyone designing other screens.

## Part 4: Small edits you can do yourself

Open `index.html` in a text editor (Notepad, TextEdit, or VS Code). Use Find (Ctrl+F / Cmd+F):

| To change… | Search for… | Then… |
|---|---|---|
| The site name | `RecordReady` | Replace all with the team's chosen name |
| Checklist items | `var LISTS` | Edit the `title`, `detail` and `contact` text |
| Guide steps | `var STEPS` | Edit each step's `title` and `body` |
| Glossary words | `var TERMS` | Edit or add a term (copy one `{ term: … }` block) |
| Resource cards | `function resources` | Edit the text in each row |
| Main green color | `--pine:#0E5A52` | Change the hex code |

Save the file and refresh the browser to see the change. If something breaks, undo with Ctrl+Z / Cmd+Z and save again.

## Part 5: Checklist before submitting

- [ ] Team agreed on the site name (placeholder is "RecordReady")
- [ ] Someone compared the screens to our low-fi wireframes in the doc (Screens 1–5)
- [ ] Team is OK with drawn examples in the guide instead of MyChart screenshots
- [ ] Someone checked the vaccine rules against UW's current page (link in README)
- [ ] Screenshots are in the Google Doc under Usage Scenario 1 and 2
- [ ] Colors and fonts match whatever teammates made for the other parts

---

## Part 6: Prompt to paste into Claude

Copy everything in the box below into a new Claude chat, then **attach `index.html`** (and the screenshots if you want). Add your request at the bottom.

```
I'm a student in INFO 200 at the University of Washington. My team's project is
"Improving Understanding and Accessibility of Medical Records for UW Students."
Our solution is a no-login website that puts everything in one place:
step-by-step guides for MyChart and requesting records, a plain-English
glossary of medical terms, a UW resource directory (nurse advice line,
interpreters, Medical Records page), and a medical document checklist for
transfer and international students. Every screen shows a banner:
"We do not store your information."

My part of the final deliverable (a high-fidelity prototype) is the screens
for Usage Scenario 1 and Usage Scenario 2. I've attached index.html, a working
hi-fi prototype in one HTML file (plain HTML, CSS and JavaScript, no
libraries). Site name is a placeholder: "RecordReady".

Usage Scenario 1, Participant A: a 20-year-old who transferred from a
community college in Spokane. Records are spread across three portals and he
had a registration hold over a missing vaccine record. Flow: Home -> Document
Checklist (picks Transfer student, sees documents and who to contact) -> back
Home -> Step-by-step guide (clicks Next until he understands how to request
records) -> UW Resource Directory (finds the free nurse advice line).

Usage Scenario 2, Participant B: a 19-year-old international student from
Vietnam. Vaccine records are handwritten in Vietnamese and UW couldn't verify
two of them; she struggles with English medical words like "titer" and
"reactive". Flow: Home -> Document Checklist (picks International student) ->
back Home -> searches a term in the search bar -> Plain-English Glossary ->
UW Resource Directory (finds free interpreter services).

How the file works:
- Screens are routed by the URL hash: #s1-home, #s1-checklist, #s1-guide,
  #s1-resources, #s2-home, #s2-checklist, #s2-glossary, #s2-resources.
- ?clean hides the prototype control bar; ?clean&notags also hides the orange
  numbered "scenario tags" that show what the participant clicks.
- Content lives in JS arrays: LISTS (checklist), STEPS (guide), TERMS
  (glossary), and the rows in function resources().
- Design: Atkinson Hyperlegible (body) + Bricolage Grotesque (headings);
  pine #0E5A52, yellow #F2B04C, background #F4F6F5, banner #0B3D38;
  scenario tags in orange #C2410C. Keep it accessible (WCAG contrast,
  44px targets, real buttons/labels, works on a phone).

Please keep the same layout, flows and design unless I ask otherwise, and give
me back the complete updated index.html.

My request:
[WRITE WHAT YOU WANT CHANGED HERE]
```

Example requests to put at the bottom:
- "Rename the site to ___ everywhere."
- "Add a real MyChart screenshot slot next to each guide step."
- "Make a version of the screens at phone size (390px wide)."
- "Write 200-word usage scenario descriptions that reference these screens."

# Team handoff

## Run it

```bash
npm install
npm run dev        # http://127.0.0.1:5173
npm run build      # makes dist/
```

## Edit the words (no component changes)

All text lives in `src/data/`. Open the file, change the text between the quotes, save.

| To change | File |
|---|---|
| Glossary terms, pronunciations, definitions | `src/data/glossary.ts` |
| Guide steps and the drawn portal screens | `src/data/guides.ts` |
| Checklist items, "what counts", "who to contact" | `src/data/checklist.ts` |
| Resource cards | `src/data/resources.ts` |
| Official links (one place) | `src/data/links.ts` |

To add a glossary term, copy one block in `TERMS` and edit it. The A to Z strip updates on its own. Keep each definition short and do not give medical advice.

Onboarding and Home text is inside `src/pages/Onboarding.tsx` and `src/pages/Home.tsx`.

## Edit the look

All colors, fonts, spacing and radii are variables in `src/styles/tokens.css`. Change one there and the whole site follows. The rules (gold for lines only, etc.) are in `DESIGN.md`.

## Prototype mode (for screenshots)

Open `#/?demo=1` for Usage Scenario 1 or `#/?demo=2` for Scenario 2. Numbered callouts appear. Use the small box at the bottom right to switch scenarios or turn it off. You can also turn it on from the menu ("Prototype mode"). Add `?clean` to hide the box.

## Rules for edits

- Never invent a source, number or quote. Use what is in our doc.
- Do not use the UW "W" logo.
- Keep every card's text in full. No cutting off.
- No new colors.

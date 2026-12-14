# Feature coverage

Every feature from our draft design doc and where to see it. Routes use hash URLs, for example `https://<site>/#/glossary`.

| Feature in our doc | Type | Route | What to look for |
|---|---|---|---|
| Step-by-step guides | Primary | `#/guides`, `#/guides/request-records`, `#/guides/find-results`, `#/guides/prove-vaccines` | "Step 2 of 5" progress bar, step text, drawn portal visual beside it, Back and Next, "Don't know how to continue?" link to UW Medicine's Medical Records page |
| Searchable plain-English glossary | Primary | `#/glossary`, `#/glossary/titer`, `#/glossary?q=reactive` | Search bar with Go and live suggestions, A to Z strip with disabled letters, term cards. "Titer" and "reactive" are both there. |
| UW resource directory | Secondary | `#/resources` | Cards with icon, one-line summary and "Visit link". Nurse Advice Line, Interpreter Services, Medical Records Page, plus five more. |
| Medical document checklist | Secondary | `#/checklist` | Transfer and International toggle, list changes, each item has "who to contact", link back to the guide |
| No-login access | Secondary | Every screen | "We do not store your information." banner and "No login" pill. No account anywhere. |
| Onboarding (from Abby's hi-fi) | Extra | `#/welcome`, `#/welcome/features`, `#/welcome/privacy` | Welcome, Features, Privacy with the stepper. "Replay intro" is in the menu. |
| Home (Screen 1) | Core | `#/` | Hamburger menu, search with Go, tagline "Find what you need, no login", three cards with Open, wide UW Resources button, "How this site helps", banner |
| Menu on every screen | Core | Top left on every hub screen | Drawer with every section |
| Fix: card text cut off (TA feedback) | Feedback | `#/resources` | Cards grow to fit. Checked at 390px. |
| Fix: separate international checklist (TA feedback) | Feedback | `#/checklist` | International toggle shows its own list of 8 items |
| Usage Scenario 1 (Participant A) | Scenario | `#/?demo=1` | Numbered callouts 1 to 5 |
| Usage Scenario 2 (Participant B) | Scenario | `#/?demo=2` | Numbered callouts 1 to 5 |
| 404 page | Core | `#/anything-wrong` | Routes home |

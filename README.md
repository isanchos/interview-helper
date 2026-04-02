# Interview Tool

Local browser-based tool for running Java interviews from the generated guide JSON files.

## Run

From `docs\interactive-tool`:

```powershell
npm test
npm run generate
npm start
```

Open `http://127.0.0.1:4173`.

## What is stored where

- source guides: `docs\interview-guides\`
- generated runtime data: `docs\interactive-tool\data\`
- saved interview feedback: `feedbacks\`

## Typical workflow

1. Start the server with `npm start`
2. Open the browser UI
3. Run the interview
4. Open the summary screen
5. The tool auto-saves the feedback JSON into `feedbacks\`
6. Reopen saved feedback from **Past Feedbacks**

## How to update questions or practical tasks

Edit the Markdown guides in:

```text
docs\interview-guides\
```

Then regenerate:

```powershell
npm run generate
```

If you add or rename a practical task, also update:

```text
docs\interactive-tool\scripts\practical-task-map.json
```

Then run:

```powershell
npm test
npm run generate
```

## Question pools and session sampling

Each guide's technical blocks contain a larger question pool than the session uses.
When a session starts, the tool randomly draws a fixed number of questions per block
(the session count) from the full pool.

Drawn questions are sorted by:
1. Topic group order — as defined by question order in the guide
2. Complexity — simpler questions (1) first, harder last (5)

This means every session covers the same areas but presents a fresh, coherent
subset each time.

### Question metadata format

Each technical question in a guide has a hidden HTML comment before its heading:

```md
<!-- meta group:collections complexity:2 -->
**Q3. What is the difference between ArrayList and LinkedList?**
```

- `group` — kebab-case topic label (for example `collections`, `concurrency`, `di`)
- `complexity` — integer `1-5` (`1` = foundational, `5` = expert)

Questions without a marker are shown last in the session in their original order.

### Adding new questions

1. Open the relevant guide in `docs\interview-guides\`
2. Add the question using the format above with a model answer, 2 follow-ups, and strong/weak signals
3. Place the `<!-- meta ... -->` line directly above the `**Qn.**` line with no blank line between them
4. Keep questions grouped by topic and ordered from simpler to harder inside the block
5. Run `npm run generate` so the updated guide JSON is regenerated
6. Run `npm test` to confirm the parser and session model still handle the guide correctly

### Practical note about duplicates

The session sampler removes duplicate questions before drawing from the pool, so a live session does not show the same question twice even if the source pool accidentally repeats it.

## Maintenance notes

- `app.js` contains the browser UI
- `server.js` serves static files and the local API
- `src\guide-parser.js` and `src\guide-generator.js` maintain the guide pipeline
- `src\session-model.js` builds feedback payloads and score summaries
- `src\app-state.js` holds small UI state helpers
- malformed files in `feedbacks\` are shown in the UI instead of being hidden

## After guide changes

Recommended check:

```powershell
npm test
npm run generate
npm start
```

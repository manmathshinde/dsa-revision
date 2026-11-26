# AGENTS.md

## Repository state (verified)
- Static, no-build DSA revision site (plain HTML/CSS/JS ES modules). No package manager, lint, test, or CI config.
- Not a git repository. Working directory: `E:\Vibe Coded projects\CodingPractice`.

## Structure
- `index.html`: app shell; loads `styles.css` and `app.js`.
- `app.js`: hash routing and DOM rendering. Routes: `#/` list, `#/<classId>/<questionId>` detail.
- `data/questions.js`: **only file users should normally edit** to add classes/questions. Exports `course`.
- `styles.css`: minimal, study-focused styling; code blocks use monospace `<pre><code>`.

## Run / verify
- Do not use `file://` (ES module imports/fetch-like behavior). Run a static server from repo root:
  - `python -m http.server 8000` then open `http://localhost:8000`
- Quick syntax check (if Node installed): `node --check app.js` and `node --check data/questions.js`.

## Content conventions
- Question schema: `id`, `title`, `topic`, `difficulty?`, `source?`, `problem`, `examples[{input,output,explanation?}]`, `solution` (Java string), `notes?`.
- Keep `class.id` and `question.id` stable/unique; they form URL hashes.
- Solutions are displayed as plain Java code text in monospace; hidden by default via Show/Hide toggle. No Markdown/parser/syntax highlighting dependency.

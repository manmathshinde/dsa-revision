# AGENTS.md

## Repository state (verified)
- Static, no-build DSA revision site (plain HTML/CSS/JS ES modules). No package manager, lint, test, or CI config.
- Git repo present; remote `origin`: `https://github.com/manmathshinde/dsa-revision.git` (GitHub Pages deployed from `main`, `/`).
- Working directory: `E:\Vibe Coded projects\CodingPractice`.

## Structure
- `index.html`: app shell; loads `styles.css` and `app.js`.
- `app.js`: hash routing and DOM rendering. Routes: `#/` list, `#/<classId>/<questionId>` detail. List view renders each class with flat `Questions` and `Practice Questions` subsections only; `topic` is shown as inline metadata, not as a subheading. Includes question prev/next nav, Java syntax highlighting, and animation renderer (Previous/Next, wrap-around, optional per-step `rowValues`). Detail/not-found renders reset scroll to top.
- `data/questions.js`: **course aggregator**. Imports `systemDesignJavaClass` and exports `course = [{id,title,questions:[...],practiceQuestions?:[...]}]`. Defines Arrays, 2D Array, Stack, and Queue classes inline.
- `data/system-design-java.js`: System Design - Java Implementations class/questions.
- `styles.css`: minimal study-focused styling; responsive/mobile adjustments; monospace code blocks and light token colors.

## Run / verify
- Do not use `file://` (ES modules). Run static server from repo root:
  - `python -m http.server 8000` then open `http://localhost:8000`
- Syntax checks (Node installed): `node --check app.js`, `node --check data/questions.js`, and `node --check data/system-design-java.js`.
- Git is installed at `C:\Program Files\Git\cmd\git.exe` in this environment (may not be on PATH in PowerShell).

## Content conventions
- Class schema: `id`, `title`, `questions`, optional `practiceQuestions`.
- Question schema: `id`, `title`, `topic`, `difficulty?`, `source?`, `problem`, `intuition?`, `examples[{input,output,explanation?}]`, `solution` (Java string), `notes?`, optional `animation`. `intuition` is rendered as "Intuition (Simple Explanation)" before the solution.
- `animation` schema (used by renderer): `{ description?, rows:[{label,values:[]}], steps:[{text, highlights?:{row:{current?/compare?/leader?[]}}, vars?:{k:v}, rowValues?:{row:[...]}}] }`. `rowValues` updates cell text for that step (backward compatible; useful for dynamic state).
- Keep `class.id` and `question.id` stable/unique; they form URL hashes. `app.js` flattens main then practice questions for prev/next.
- Practice questions are a flat list; do not add topic subheadings in the UI. When an animation uses `rowValues`, provide it in every step so Previous navigation stays correct.
- Prefer canonical GFG source URLs when a supplied link permanently redirects.
- Solutions render as Java code in `<pre><code>` with lightweight custom highlighting; hidden by default via Show/Hide toggle. No Markdown/parser/build dependency.
- Current content: Class 1 - Arrays (8 + 14 practice), Class 2 - 2D Array (2 + 3 practice), Class 3 - Stack (5 + 3 practice), Queue (1 + 1 practice), System Design - Java Implementations (10).

# AGENTS.md

## Repository state
- Static, no-build DSA revision site (plain HTML/CSS/JS ES modules). No package manager, lint, test, or CI config.
- Git repo present; remote `origin`: `https://github.com/manmathshinde/dsa-revision.git` (GitHub Pages deployed from `main`, `/`).
- Working directory: `E:\Vibe Coded projects\CodingPractice`.

## Structure
- `index.html`: app shell; loads `styles.css` and `app.js`.
- `app.js`: hash routing and DOM rendering. List view renders each class with flat `Questions` and `Practice Questions` subsections only; `topic` is inline metadata, not a subheading. Includes prev/next nav, Java syntax highlighting, and animation renderer.
- `data/questions.js`: course aggregator. Imports `systemDesignJavaClass`; defines Arrays, 2D Array, Stack, Queue, and Hashing classes inline; exports `course = [{id,title,questions:[...],practiceQuestions?:[...]}]`.
- `data/system-design-java.js`: System Design - Java Implementations class/questions.
- `styles.css`: minimal study-focused styling, responsive/mobile adjustments, monospace code blocks and light token colors.

## Run / verify
- Do not use `file://` (ES modules). From repo root run `python -m http.server 8000`, then open `http://localhost:8000`.
- Syntax checks: `node --check app.js`, `node --check data/questions.js`, and `node --check data/system-design-java.js`.
- Git may not be on PATH in PowerShell; installed at `C:\Program Files\Git\cmd\git.exe`.

## Core rules
- Keep `class.id` and `question.id` stable and unique; they form URL hashes. `app.js` flattens main then practice questions for prev/next.
- Practice questions are a flat list; do not add topic subheadings in the UI.
- When an animation uses `rowValues`, provide it in every step so Previous navigation stays correct.
- Prefer canonical GFG source URLs when a supplied link permanently redirects.
- Theme uses `data-theme` on `<html>`; default is dark, explicit choice persists in localStorage key `dsa-revision-theme`; theme colors are variables in `styles.css`.
- When adding or updating DSA questions, load the `add-dsa-question` skill.

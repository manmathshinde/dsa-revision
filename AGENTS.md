# AGENTS.md

## Repository state
- Static, no-build DSA revision site (plain HTML/CSS/JS ES modules). No package manager, lint, test, or CI config.
- Git repo present; remote `origin`: `https://github.com/manmathshinde/dsa-revision.git` (GitHub Pages deployed from `main`, `/`).
- Working directory: `E:\Vibe Coded projects\CodingPractice`.

## Structure
- `index.html`: app shell; loads `styles.css` and `app.js`.
- `app.js`: hash routing and DOM rendering. List view renders each class with flat `Questions` and `Practice Questions` subsections only; `topic` is inline metadata, not a subheading. Includes prev/next nav, Java syntax highlighting, and animation renderer.
- `data/manifest.json`: small agent-facing index. Read this first to locate the target class file and existing question IDs; keep it in sync when adding/moving/removing questions.
- `data/questions.js`: course aggregator only. Imports class modules and exports `course = [...]` in display order.
- `data/classes/*.js`: one file per class (`arrays.js`, `two-d-array.js`, `stack.js`, `queue.js`, `hashing.js`, `linked-list.js`), each exporting a class object with `questions` / `practiceQuestions`.
- `data/system-design-java.js`: System Design - Java Implementations class/questions.
- `styles.css`: minimal study-focused styling, responsive/mobile adjustments, monospace code blocks and light token colors.

## Run / verify
- Do not use `file://` (ES modules). From repo root run `python -m http.server 8000`, then open `http://localhost:8000`.
- Syntax checks: `node --check app.js data/questions.js data/classes/arrays.js data/classes/two-d-array.js data/classes/stack.js data/classes/queue.js data/classes/hashing.js data/classes/linked-list.js data/system-design-java.js` (or at minimum the touched files + `data/questions.js`).
- Manifest/ID check (after question/class changes):
  - `node --input-type=module -e "import {course} from './data/questions.js'; import fs from 'fs'; const m=JSON.parse(fs.readFileSync('./data/manifest.json','utf8')); const a=course.map(c=>({id:c.id,questions:(c.questions||[]).map(q=>q.id),practiceQuestions:(c.practiceQuestions||[]).map(q=>q.id)})); const b=m.course.map(c=>({id:c.id,questions:c.questions||[],practiceQuestions:c.practiceQuestions||[]})); console.log(JSON.stringify(a)===JSON.stringify(b)?'MANIFEST OK':'MANIFEST MISMATCH'); console.log([...new Set(a.flatMap(c=>[c.id,...c.questions.map(q=>c.id+'/'+q),...c.practiceQuestions.map(q=>c.id+'/'+q)]).filter((x,i,arr)=>arr.indexOf(x)!==i))]);"`
- Git may not be on PATH in PowerShell; installed at `C:\Program Files\Git\cmd\git.exe`.

## Core rules
- Keep `class.id` and `question.id` stable and unique; they form URL hashes. `app.js` flattens main then practice questions for prev/next.
- When adding/moving/removing a question, update `data/manifest.json` in the same change. Only touch `data/questions.js` when adding/removing/reordering classes.
- Practice questions are a flat list; do not add topic subheadings in the UI.
- When an animation uses `rowValues`, provide it in every step so Previous navigation stays correct.
- Prefer canonical GFG source URLs when a supplied link permanently redirects.
- Theme uses `data-theme` on `<html>`; default is dark, explicit choice persists in localStorage key `dsa-revision-theme`; theme colors are variables in `styles.css`.
- When adding or updating DSA questions, load the `add-dsa-question` skill.

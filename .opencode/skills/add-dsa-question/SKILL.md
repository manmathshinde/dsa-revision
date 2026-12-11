---
name: add-dsa-question
description: Add or update GeeksforGeeks DSA questions in this revision site, including class placement, Java solution, examples, animations, and verification.
---

# Add DSA Question

Use this skill when the user asks to add, update, or fix a DSA question in this project.

## Workflow

1. Locate target (read-first, minimal context):
   - Read `data/manifest.json` to find the class, its `file`, and existing question IDs. Do not read unrelated class files.
   - Main `questions` when the user says "in list", "main questions", or gives no practice wording. `practiceQuestions` when they say "practice question(s)".
   - Choose class by the question's real topic, not by URL/typo.
   - File map: `arrays` -> `data/classes/arrays.js` (`arraysClass`), `two-d-array` -> `data/classes/two-d-array.js` (`twoDArrayClass`), `stack` -> `data/classes/stack.js` (`stackClass`), `queue` -> `data/classes/queue.js` (`queueClass`), `hashing` -> `data/classes/hashing.js` (`hashingClass`), `linked-list` -> `data/classes/linked-list.js` (`linkedListClass`), System Design -> `data/system-design-java.js` (`systemDesignJavaClass`).
   - New class only: create `data/classes/<id>.js` exporting `<camel>Class`, then add import+entry in `data/questions.js` (display order) and add a class entry in `data/manifest.json`.

2. Verify GFG problem details:
   - Problem name, difficulty, topic tags, examples, and exact Java signature/class name.
   - Use the canonical URL if the supplied URL permanently redirects.

3. Add/update the question:
   - Stable lowercase kebab-case `id` (e.g. `queue-using-two-stacks`). Never change an existing ID used by a URL hash.
   - Edit only the target class file. Add the object to `questions` or `practiceQuestions`.
   - Add the same ID to the matching array in `data/manifest.json` in the same position. Keep manifest and class file in sync.

4. Question fields (keep compact to save tokens):
   - Required: `id`, `title`, `topic`, `difficulty`, `source`, `problem`, `intuition`, `examples` (1-2), `solution`, `notes`.
   - `intuition`: short analogy + 2-4 steps. `notes`: time/space in one line.
   - `solution`: exact GFG Java signature; minimal comments; no long walkthrough block.
   - `animation` optional; keep <= 4 steps.

5. Verify:
   - Syntax-check touched files (and `data/questions.js` if changed).
   - Run manifest/ID check.
   - Confirm question appears in right class/section and route works.
   - Commit/push only when the user asks.

## GFG verification snippet (PowerShell)

```powershell
curl.exe -sSIL -A "Mozilla/5.0" "https://www.geeksforgeeks.org/problems/.../1" |
  Select-String -Pattern 'HTTP/|Location:'
```

Then read problem data from `__NEXT_DATA__`:

```powershell
$url = 'https://www.geeksforgeeks.org/problems/.../1'
$html = (Invoke-WebRequest -Uri $url -UseBasicParsing -Headers @{ 'User-Agent' = 'Mozilla/5.0' }).Content
$m = [regex]::Match($html, '<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', 'Singleline')
$data = $m.Groups[1].Value | ConvertFrom-Json
$pd = $null
foreach ($q in $data.props.pageProps.initialState.problemApi.queries.PSObject.Properties) {
  if ($q.Name -like 'getProblemDetails*' -and $q.Value.data) { $pd = $q.Value.data; break }
}
$pd.problem_name
$pd.difficulty
($pd.tags.topic_tags -join ', ')
$pd.extra.initial_user_func.java.user_code
```

Use the template's exact method signature when writing the solution.

## Question schema

```js
{
  id: "stable-kebab-case-id",
  title: "Question Title",
  topic: "Stack",
  difficulty: "Medium",
  source: "https://www.geeksforgeeks.org/...",
  problem: `Problem statement.`,
  intuition: `Short analogy and 2-4 steps.`,
  examples: [
    { input: `...`, output: `...`, explanation: `...` }
  ],
  solution: `class Solution { /* exact GFG signature */ }`,
  notes: `Time: O(...), Space: O(...).`,
  animation: { /* optional, compact */ }
}
```

## Class schema

```js
export const stackClass = {
  id: "stack",
  title: "Class 3 - Stack",
  questions: [],
  practiceQuestions: []
};
```

UI shows only `Questions` and `Practice Questions`. Do not add topic subheadings; topic is inline metadata.

## Animation schema

```js
animation: {
  description: "Short explanation.",
  rows: [{ label: "arr", values: [1, 2, 3] }],
  steps: [
    {
      text: "What happens.",
      highlights: { arr: { current: [0], compare: [1], leader: [2] } },
      vars: { i: 0, result: "..." },
      rowValues: { arr: [1, 2, 3] } // only if values change; then include in EVERY step
    }
  ]
}
```

- Prefer static `rows` + `highlights` + `vars`; keep <= 4 steps.
- If `rowValues` is used, include it in every step (Previous navigation depends on it).

## Verification commands

```powershell
node --check app.js data/questions.js data/classes/arrays.js data/classes/two-d-array.js data/classes/stack.js data/classes/queue.js data/classes/hashing.js data/classes/linked-list.js data/system-design-java.js
```

Manifest/ID check:

```powershell
node --input-type=module -e "import {course} from './data/questions.js'; import fs from 'fs'; const m=JSON.parse(fs.readFileSync('./data/manifest.json','utf8')); const a=course.map(c=>({id:c.id,questions:(c.questions||[]).map(q=>q.id),practiceQuestions:(c.practiceQuestions||[]).map(q=>q.id)})); const b=m.course.map(c=>({id:c.id,questions:c.questions||[],practiceQuestions:c.practiceQuestions||[]})); console.log(JSON.stringify(a)===JSON.stringify(b)?'MANIFEST OK':'MANIFEST MISMATCH'); console.log([...new Set(a.flatMap(c=>[c.id,...c.questions.map(q=>c.id+'/'+q),...c.practiceQuestions.map(q=>c.id+'/'+q)]).filter((x,i,arr)=>arr.indexOf(x)!==i))]);"
```

Then run `python -m http.server 8000` and verify the list link, detail page, and prev/next.

---
name: add-dsa-question
description: Add or update GeeksforGeeks DSA questions in this revision site, including class placement, Java solution, examples, animations, and verification.
---

# Add DSA Question

Use this skill when the user asks to add, update, or fix a DSA question in this project.

## Workflow

1. Confirm placement:
   - Main `questions` when the user says “in list”, “main questions”, or gives no practice wording.
   - `practiceQuestions` when the user says “practice question(s)”.
   - Choose the class by the question’s real topic, not by the URL or a typo.
   - Existing inline classes in `data/questions.js`: `arrays`, `two-d-array`, `stack`, `queue`. System Design lives in `data/system-design-java.js`.

2. Verify the GFG problem details:
   - Problem name, difficulty, topic tags, examples, and exact Java signature/class name.
   - Use the canonical URL if the supplied URL permanently redirects.

3. Add a stable ID:
   - Lowercase kebab-case, e.g. `queue-using-two-stacks`.
   - Never change an existing ID used by a URL hash.

4. Add the question fields:
   - `id`, `title`, `topic`, `difficulty`, `source`
   - `problem`, `intuition`, `examples`
   - Java `solution` string, `notes`, optional `animation`

5. Verify:
   - Run syntax checks.
   - Check class/question ID uniqueness.
   - Check that the question appears in the right class and section.
   - Commit/push only when the user asks.

## GFG verification snippet (PowerShell)

Some GFG URLs return HTTP 308. Resolve the final URL first:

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
  if ($q.Name -like 'getProblemDetails*' -and $q.Value.data) {
    $pd = $q.Value.data
    break
  }
}

$pd.problem_name
$pd.difficulty
($pd.tags.topic_tags -join ', ')
$pd.extra.initial_user_func.java.user_code
```

Use the template’s exact method signature when writing the solution.

## Question schema

```js
{
  id: "stable-kebab-case-id",
  title: "Question Title",
  topic: "Stack",
  difficulty: "Medium",
  source: "https://www.geeksforgeeks.org/...",
  problem: `Problem statement.`,
  intuition: `Real-life analogy and simple steps.`,
  examples: [
    { input: `...`, output: `...`, explanation: `...` }
  ],
  solution: `class Solution { ... }`,
  notes: `Time and space complexity.`,
  animation: { ... }
}
```

`intuition` renders as “Intuition (Simple Explanation)” before the solution. Solutions render as Java code with lightweight highlighting and are hidden behind Show/Hide.

## Class schema

```js
{
  id: "stack",
  title: "Class 3 - Stack",
  questions: [],
  practiceQuestions: []
}
```

The UI shows only `Questions` and `Practice Questions`. Do not add topic subheadings under practice questions; topic remains inline metadata.

## Animation schema

```js
animation: {
  description: "Short explanation.",
  rows: [
    { label: "arr", values: [1, 2, 3] }
  ],
  steps: [
    {
      text: "What happens in this step.",
      highlights: { arr: { current: [0], compare: [1], leader: [2] } },
      vars: { i: 0, result: "..." },
      rowValues: { arr: [1, 2, 3] }
    }
  ]
}
```

- Prefer static rows/final results with `highlights` and `vars`.
- If `rowValues` is used, include it in **every** step so Previous navigation stays correct.
- Keep step text compact and beginner-friendly.

## Verification commands

```powershell
node --check app.js
node --check data/questions.js
node --check data/system-design-java.js
```

Check duplicate IDs:

```powershell
@'
import { course } from "./data/questions.js";
const ids = course.flatMap(c => [
  c.id,
  ...[...(c.questions || []), ...(c.practiceQuestions || [])].map(q => c.id + "/" + q.id)
]);
console.log([...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))]);
'@ | node --input-type=module
```

Finally, run the static server and verify the list link and prev/next navigation.

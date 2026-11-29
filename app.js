import { course } from "./data/questions.js";

const listView = document.getElementById("list-view");
const detailView = document.getElementById("detail-view");
const themeToggle = document.getElementById("theme-toggle");
const THEME_KEY = "dsa-revision-theme";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "White theme" : "Dark theme";
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to white theme" : "Switch to dark theme"
  );
}

applyTheme(document.documentElement.dataset.theme || "dark");

themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem(THEME_KEY, nextTheme);
  } catch (_) {}
});

function clearNode(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function highlightJava(code) {
  const escaped = escapeHtml(code);
  const tokenRegex = /(\/\*[\s\S]*?\*\/|\/\/[^\n\r]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:class|public|static|void|int|long|boolean|char|if|else|for|while|return|new|import|package|private|protected|final|break|continue|null|true|false|this|extends|implements)\b|\b(?:String|StringBuilder|ArrayList|List|HashSet|HashMap|Stack|Collections|Math|Integer|Character)\b|\b\d+\b)/g;

  let result = "";
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(escaped)) !== null) {
    const token = match[0];
    result += escaped.slice(lastIndex, match.index);

    let cls = "";
    if (token.startsWith("/*") || token.startsWith("//")) {
      cls = "tok-comment";
    } else if (token.startsWith("&quot;") || token.startsWith("&#39;")) {
      cls = "tok-string";
    } else if (/^\b(?:class|public|static|void|int|long|boolean|char|if|else|for|while|return|new|import|package|private|protected|final|break|continue|null|true|false|this|extends|implements)\b$/.test(token)) {
      cls = "tok-keyword";
    } else if (/^\b(?:String|StringBuilder|ArrayList|List|HashSet|HashMap|Stack|Collections|Math|Integer|Character)\b$/.test(token)) {
      cls = "tok-type";
    } else if (/^\b\d+\b$/.test(token)) {
      cls = "tok-number";
    }

    result += cls ? `<span class="${cls}">${token}</span>` : token;
    lastIndex = tokenRegex.lastIndex;
  }

  result += escaped.slice(lastIndex);
  return result;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function getRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "").trim();
  if (!hash) return { name: "home" };

  const parts = hash.split("/").map(decodeURIComponent).filter(Boolean);
  if (parts.length === 2) {
    return { name: "question", classId: parts[0], questionId: parts[1] };
  }
  return { name: "not-found" };
}

function findQuestion(classId, questionId) {
  const classItem = course.find((c) => c.id === classId);
  if (!classItem) return null;
  const allQuestions = [...(classItem.questions || []), ...(classItem.practiceQuestions || [])];
  const question = allQuestions.find((q) => q.id === questionId);
  if (!question) return null;
  return { classItem, question };
}

function renderAnimation(container, animation) {
  const section = el("section", "animation-block");
  section.appendChild(el("h3", null, "Animation"));

  if (animation.description) {
    section.appendChild(el("p", "animation-desc", animation.description));
  }

  const panel = el("div", "animation-panel");

  const rowsWrap = el("div", "animation-rows");
  const rowRefs = {};
  (animation.rows || []).forEach((row) => {
    const rowEl = el("div", "animation-row");
    rowEl.appendChild(el("div", "animation-row-label", row.label || "arr"));
    const cellsEl = el("div", "animation-cells");
    const cellRefs = [];

    (row.values || []).forEach((value, idx) => {
      const cell = el("div", "animation-cell");
      cell.appendChild(el("div", "animation-index", String(idx)));
      cell.appendChild(el("div", "animation-value", String(value)));
      cellsEl.appendChild(cell);
      cellRefs.push(cell);
    });

    rowEl.appendChild(cellsEl);
    rowsWrap.appendChild(rowEl);
    rowRefs[row.label] = cellRefs;
  });
  panel.appendChild(rowsWrap);

  const varsEl = el("div", "animation-vars");
  panel.appendChild(varsEl);

  const stepText = el("p", "animation-step-text");
  panel.appendChild(stepText);

  const controls = el("div", "animation-controls");
  const prevBtn = el("button", "toggle-btn animation-control-btn", "Previous");
  const nextBtn = el("button", "toggle-btn animation-control-btn", "Next");
  prevBtn.type = "button";
  nextBtn.type = "button";
  controls.appendChild(prevBtn);
  controls.appendChild(nextBtn);

  const status = el("span", "animation-status");
  controls.appendChild(status);
  panel.appendChild(controls);

  section.appendChild(panel);
  container.appendChild(section);

  const steps = Array.isArray(animation.steps) ? animation.steps : [];
  let stepIndex = 0;

  function clearHighlights() {
    Object.values(rowRefs).forEach((cells) => {
      cells.forEach((cell) => {
        cell.classList.remove("is-current", "is-compare", "is-leader");
      });
    });
  }

  function renderStep(index) {
    const step = steps[index];
    clearHighlights();
    clearNode(varsEl);

    if (!step) {
      stepText.textContent = "No animation steps.";
      status.textContent = "";
      return;
    }

    const rowValues = step.rowValues || {};
    Object.entries(rowValues).forEach(([rowLabel, values]) => {
      const cells = rowRefs[rowLabel] || [];
      (values || []).forEach((value, i) => {
        const cell = cells[i];
        if (!cell) return;
        const valueEl = cell.querySelector(".animation-value");
        if (valueEl) valueEl.textContent = String(value);
      });
    });

    const highlights = step.highlights || {};
    Object.entries(highlights).forEach(([rowLabel, states]) => {
      const cells = rowRefs[rowLabel] || [];
      Object.entries(states || {}).forEach(([state, indices]) => {
        (indices || []).forEach((i) => {
          const cell = cells[i];
          if (!cell) return;
          if (state === "current") cell.classList.add("is-current");
          if (state === "compare" || state === "max") cell.classList.add("is-compare");
          if (state === "leader" || state === "done" || state === "found") cell.classList.add("is-leader");
        });
      });
    });

    const vars = step.vars || {};
    Object.entries(vars).forEach(([key, value]) => {
      const item = el("span", "animation-var", `${key}: ${value}`);
      varsEl.appendChild(item);
    });

    stepText.textContent = step.text || "";
    status.textContent = `Step ${index + 1}/${steps.length}`;
  }

  prevBtn.addEventListener("click", () => {
    if (!steps.length) return;
    stepIndex = (stepIndex - 1 + steps.length) % steps.length;
    renderStep(stepIndex);
  });

  nextBtn.addEventListener("click", () => {
    if (!steps.length) return;
    stepIndex = (stepIndex + 1) % steps.length;
    renderStep(stepIndex);
  });

  renderStep(0);
}

function getOrderedQuestions() {
  const ordered = [];
  course.forEach((classItem) => {
    const groups = [
      ...(Array.isArray(classItem.questions) ? classItem.questions : []),
      ...(Array.isArray(classItem.practiceQuestions) ? classItem.practiceQuestions : [])
    ];
    groups.forEach((question) => {
      ordered.push({
        classId: classItem.id,
        classTitle: classItem.title || classItem.id || "Untitled Class",
        questionId: question.id,
        title: question.title || question.id || "Untitled Question"
      });
    });
  });
  return ordered;
}

function renderList() {
  clearNode(listView);
  clearNode(detailView);
  detailView.classList.add("hidden");
  listView.classList.remove("hidden");

  const heading = el("h2", null, "Classes & Questions");
  listView.appendChild(heading);

  if (!Array.isArray(course) || course.length === 0) {
    listView.appendChild(el("p", "empty", "No classes/questions added yet. Edit data/questions.js to add them."));
    return;
  }

  course.forEach((classItem) => {
    const block = el("section", "class-block");

    const title = el("h3", null, classItem.title || classItem.id || "Untitled Class");
    block.appendChild(title);

    const appendQuestionItem = (list, question) => {
      const item = el("li");
      const link = el("a", null, question.title || question.id || "Untitled Question");
      link.href = `#/${encodeURIComponent(classItem.id)}/${encodeURIComponent(question.id)}`;
      item.appendChild(link);

      const metaParts = [];
      if (question.topic) metaParts.push(question.topic);
      if (question.difficulty) metaParts.push(question.difficulty);
      if (metaParts.length) {
        item.appendChild(document.createTextNode(` (${metaParts.join(", ")})`));
      }

      list.appendChild(item);
    };

    const renderQuestionGroup = (label, questions) => {
      if (!Array.isArray(questions) || questions.length === 0) return;
      block.appendChild(el("h4", "subsection-title", label));
      const list = el("ul", "question-list");
      questions.forEach((question) => appendQuestionItem(list, question));
      block.appendChild(list);
    };

    const questions = Array.isArray(classItem.questions) ? classItem.questions : [];
    const practiceQuestions = Array.isArray(classItem.practiceQuestions) ? classItem.practiceQuestions : [];

    if (questions.length === 0 && practiceQuestions.length === 0) {
      block.appendChild(el("p", "empty", "No questions in this class yet."));
      listView.appendChild(block);
      return;
    }

    renderQuestionGroup("Questions", questions);
    renderQuestionGroup("Practice Questions", practiceQuestions);

    listView.appendChild(block);
  });
}

function appendExample(container, example, index) {
  const box = el("div", "example");
  box.appendChild(el("div", "example-label", `Example ${index + 1}`));

  if (example.input !== undefined) {
    const row = el("div", "example-row");
    row.appendChild(el("span", null, "Input: "));
    row.appendChild(document.createTextNode(example.input));
    box.appendChild(row);
  }

  if (example.output !== undefined) {
    const row = el("div", "example-row");
    row.appendChild(el("span", null, "Output: "));
    row.appendChild(document.createTextNode(example.output));
    box.appendChild(row);
  }

  if (example.explanation) {
    const row = el("div", "example-row explanation");
    row.appendChild(el("span", null, "Explanation: "));
    row.appendChild(document.createTextNode(example.explanation));
    box.appendChild(row);
  }

  container.appendChild(box);
}

function renderDetail(classId, questionId) {
  const found = findQuestion(classId, questionId);

  clearNode(listView);
  clearNode(detailView);
  listView.classList.add("hidden");
  detailView.classList.remove("hidden");
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });

  const back = el("a", "back-link", "<- Back to all questions");
  back.href = "#/";
  detailView.appendChild(back);

  if (!found) {
    detailView.appendChild(el("h2", null, "Question not found"));
    detailView.appendChild(el("p", "empty", "The question ID in the URL does not exist in data/questions.js."));
    return;
  }

  const { classItem, question } = found;

  detailView.appendChild(el("h2", null, question.title || "Untitled Question"));

  const metaParts = [classItem.title || classItem.id];
  if (question.topic) metaParts.push(`Topic: ${question.topic}`);
  if (question.difficulty) metaParts.push(`Difficulty: ${question.difficulty}`);
  detailView.appendChild(el("p", "meta", metaParts.filter(Boolean).join(" | ")));

  if (question.source) {
    const sourceP = el("p", "meta");
    sourceP.appendChild(document.createTextNode("Source: "));
    const sourceLink = el("a", null, question.source);
    sourceLink.href = question.source;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";
    sourceP.appendChild(sourceLink);
    detailView.appendChild(sourceP);
  }

  detailView.appendChild(el("h3", null, "Problem"));
  detailView.appendChild(el("div", "problem", question.problem || "No problem statement added."));

  detailView.appendChild(el("h3", null, "Examples"));
  const examples = Array.isArray(question.examples) ? question.examples : [];
  if (examples.length === 0) {
    detailView.appendChild(el("p", "empty", "No examples added."));
  } else {
    examples.forEach((example, index) => appendExample(detailView, example, index));
  }

  if (question.notes) {
    detailView.appendChild(el("h3", null, "Notes"));
    detailView.appendChild(el("div", "note", question.notes));
  }

  if (question.intuition) {
    detailView.appendChild(el("h3", null, "Intuition (Simple Explanation)"));
    detailView.appendChild(el("div", "note", question.intuition));
  }

  detailView.appendChild(el("h3", null, "Solution (Java)"));

  const toggleBtn = el("button", "toggle-btn", "Show Solution");
  toggleBtn.type = "button";
  toggleBtn.setAttribute("aria-expanded", "false");

  const solutionContainer = el("div", "solution-container hidden");
  const pre = el("pre");
  const code = el("code", "language-java");
  code.innerHTML = highlightJava(question.solution || "// No solution added yet.");
  pre.appendChild(code);
  solutionContainer.appendChild(pre);

  toggleBtn.addEventListener("click", () => {
    const isHidden = solutionContainer.classList.contains("hidden");
    solutionContainer.classList.toggle("hidden", !isHidden);
    toggleBtn.textContent = isHidden ? "Hide Solution" : "Show Solution";
    toggleBtn.setAttribute("aria-expanded", String(isHidden));
  });

  detailView.appendChild(toggleBtn);
  detailView.appendChild(solutionContainer);

  if (question.animation) {
    renderAnimation(detailView, question.animation);
  }

  const ordered = getOrderedQuestions();
  const currentIndex = ordered.findIndex(
    (item) => item.classId === classItem.id && item.questionId === question.id
  );
  const prev = currentIndex > 0 ? ordered[currentIndex - 1] : null;
  const next = currentIndex >= 0 && currentIndex < ordered.length - 1 ? ordered[currentIndex + 1] : null;

  if (prev || next) {
    const nav = el("nav", "question-nav");
    nav.setAttribute("aria-label", "Previous and next questions");

    if (prev) {
      const prevLink = el("a", "nav-link prev-link");
      prevLink.href = `#/${encodeURIComponent(prev.classId)}/${encodeURIComponent(prev.questionId)}`;
      prevLink.appendChild(el("span", "nav-label", "Previous"));
      prevLink.appendChild(el("span", "nav-title", prev.title));
      nav.appendChild(prevLink);
    } else {
      nav.appendChild(el("div", "nav-spacer"));
    }

    if (next) {
      const nextLink = el("a", "nav-link next-link");
      nextLink.href = `#/${encodeURIComponent(next.classId)}/${encodeURIComponent(next.questionId)}`;
      nextLink.appendChild(el("span", "nav-label", "Next"));
      nextLink.appendChild(el("span", "nav-title", next.title));
      nav.appendChild(nextLink);
    } else {
      nav.appendChild(el("div", "nav-spacer"));
    }

    detailView.appendChild(nav);
  }
}

function render() {
  const route = getRoute();
  if (route.name === "home") {
    renderList();
    return;
  }
  if (route.name === "question") {
    renderDetail(route.classId, route.questionId);
    return;
  }

  clearNode(listView);
  clearNode(detailView);
  listView.classList.add("hidden");
  detailView.classList.remove("hidden");
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  const back = el("a", "back-link", "<- Back to all questions");
  back.href = "#/";
  detailView.appendChild(back);
  detailView.appendChild(el("h2", null, "Page not found"));
  detailView.appendChild(el("p", "empty", "Use the home page to select a question."));
}

window.addEventListener("hashchange", render);
render();

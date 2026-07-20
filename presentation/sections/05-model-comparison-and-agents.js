const {
  pptx,
  C,
  W,
  H,
  DARK_SURFACE,
  DARK_SURFACE_ALT,
  DARK_BORDER,
  DARK_MUTED,
  addText,
  addBaseSlide,
  addUnframedSlide,
  getSlideNumber,
  addPill,
  addCard,
  addMetric,
  addFlowArrow,
  addTerminal,
  addThreeCards,
  addSectionBand,
  addExerciseStart,
  addExerciseDebrief,
} = require("../lib/deck");

module.exports = function buildSection(exercises) {
{
  const slide = addBaseSlide("Compare a new model with the same task and measures", "Models", true,
    "Use this scorecard for a small task-specific comparison, not a universal ranking. Exercise 5 applies the method to planning batch evaluation.");
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 1.35, w: 3.35, h: 4.9,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  addPill(slide, "CURRENT vs NEW", 1.02, 1.68, 1.62, C.purple2, true);
  addText(slide, "SET UP THE COMPARISON", 1.02, 2.15, 2.75, 0.3, {
    fontSize: 13, bold: true, color: C.white, charSpacing: 0.8,
  });
  [
    ["1", "USE A REAL TASK", "define success before both runs", C.purple2],
    ["2", "CHANGE ONLY MODEL", "same mode • request • files • tools", C.cyan],
    ["3", "START FRESH", "same repository state • new session", C.green2],
  ].forEach(([index, title, body, accent], i) => {
    const y = 2.75 + i * 0.94;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 1.02, y, w: 0.38, h: 0.38,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, index, 1.02, y + 0.02, 0.38, 0.32, {
      fontSize: 9, bold: true, align: "center", color: C.white,
    });
    addText(slide, title, 1.56, y - 0.03, 2.18, 0.22, {
      fontSize: 10, bold: true, color: accent, charSpacing: 0.7,
    });
    addText(slide, body, 1.56, y + 0.23, 2.18, 0.3, {
      fontSize: 9.8, color: DARK_MUTED,
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.02, y: 5.58, w: 2.75, h: 0.46,
    rectRadius: 0.06,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 55, width: 1 },
  });
  addText(slide, "RUN CURRENT → NEW", 1.18, 5.67, 2.43, 0.24, {
    fontSize: 10.5, bold: true, align: "center", color: C.purple2,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 4.32, y: 1.35, w: 8.28, h: 4.9,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  addText(slide, "SCORECARD", 4.64, 1.66, 2.0, 0.28, {
    fontSize: 12, bold: true, color: C.green2, charSpacing: 0.9,
  });
  addPill(slide, "CURRENT DEFAULT", 7.1, 1.61, 2.08, C.cyan, true);
  addPill(slide, "NEW MODEL", 9.8, 1.61, 2.08, C.purple2, true);
  const metrics = [
    ["CORRECT RESULT", "must pass", "PASS / FAIL"],
    ["USEFUL CHECKS", "must pass", "PASS / FAIL"],
    ["SMALL + CLEAR", "review score", "1–5"],
    ["TIME", "time to evidence", "___ min"],
    ["AI CREDITS", "usage", "___"],
  ];
  metrics.forEach(([metric, hint, placeholder], i) => {
    const y = 2.24 + i * 0.61;
    slide.addShape(pptx.ShapeType.line, {
      x: 4.64, y, w: 7.64, h: 0,
      line: { color: DARK_BORDER, width: 0.8 },
    });
    addText(slide, metric, 4.64, y + 0.1, 1.72, 0.22, {
      fontSize: 9.5, bold: true, color: C.white,
    });
    addText(slide, hint, 6.0, y + 0.1, 1.15, 0.22, {
      fontSize: 9.3, color: DARK_MUTED,
    });
    addText(slide, placeholder, 7.1, y + 0.05, 2.08, 0.32, {
      fontSize: placeholder.length > 5 ? 10.5 : 13, bold: true, align: "center", color: C.cyan,
    });
    addText(slide, placeholder, 9.8, y + 0.05, 2.08, 0.32, {
      fontSize: placeholder.length > 5 ? 10.5 : 13, bold: true, align: "center", color: C.purple2,
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 4.64, y: 5.58, w: 7.64, h: 0.45,
    rectRadius: 0.06,
    fill: { color: "122A1C" },
    line: { color: C.green2, transparency: 55, width: 1 },
  });
  addText(slide, "CORRECTNESS FIRST  •  REPEAT CLOSE RESULTS  •  RECORD A TASK-SPECIFIC CHOICE", 4.85, 5.66, 7.22, 0.24, {
    fontSize: 10.5, bold: true, align: "center", color: C.green2,
  });
  slide.addNotes(`Facilitator intent
Use this slide when a new model becomes available and the team asks, "Should we change our default?"

Talk track
• This is a small, task-specific comparison—not a universal benchmark or vendor ranking.
• Choose one repeatable task your team actually performs and define acceptance criteria before either run.
• Keep mode, reasoning effort, prompt, context, tools, client, and repository state constant.
• Run the current team default first, then the new challenger, each in a fresh session.
• Correctness and tests/checks are gates. A faster or cheaper run does not win if either gate fails.
• Score scope/reviewability from 1–5, then record time to evidence and AI credits consumed.
• If results are close, repeat three times to reduce run-to-run variance.
• Record the conclusion narrowly: "For this task pattern, model X performed better because..." Retest when models materially change.

Suggested demonstration
Use the same workshop expense-policy task for both runs. Show the model picker, start fresh sessions, keep the prompt and context identical, capture the actual test output, and fill in the scorecard live.`);
}

addExerciseStart(exercises[4]);
addExerciseDebrief(exercises[4]);

{
  const slide = addBaseSlide("Optional: split a task into independent reviews", "Advanced agents", true,
    "Skip this slide for a beginner audience. A subagent is a helper that works in a separate context and returns a small result. A handoff pauses between stages so a person can approve the next step.");
  slide.addImage({
    path: "assets/agent-orchestration-wide.png",
    x: 0.42, y: 1.22, w: 12.5, h: 5.55,
    altText: "One software task delegated into three isolated workstreams that return a compact result",
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.42, y: 1.22, w: 12.5, h: 5.55,
    rectRadius: 0.08,
    fill: { color: C.ink, transparency: 58 },
    line: { color: DARK_BORDER, width: 1 },
  });
  addPill(slide, "ONE TASK", 0.86, 2.76, 1.28, C.purple2, true);
  addFlowArrow(slide, 2.32, 2.8, 1.1, C.purple2);
  [
    ["RESEARCH", 4.02, C.purple2],
    ["TEST", 6.37, C.cyan],
    ["REVIEW", 8.72, C.green2],
  ].forEach(([label, x, accent]) => {
    addPill(slide, label, x, 1.62, 1.42, accent, true);
    addText(slide, "separate context", x - 0.05, 2.04, 1.52, 0.2, {
      fontSize: 9.4, bold: true, align: "center", color: C.white,
    });
  });
  addPill(slide, "SMALL RESULT", 10.62, 2.76, 1.72, C.green2, true);
  addFlowArrow(slide, 9.48, 2.8, 0.9, C.green2);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 2.0, y: 5.67, w: 9.34, h: 0.68,
    rectRadius: 0.06,
    fill: { color: C.ink, transparency: 8 },
    line: { color: C.purple2, transparency: 52, width: 1 },
  });
  addText(slide, "Helpers return focused results. A person can approve each handoff between stages.", 2.3, 5.84, 8.74, 0.3, {
    fontSize: 13.2, bold: true, align: "center", color: C.white,
  });
  slide.addNotes("Audience\nOptional advanced content. Skip for participants who have not used agent sessions.\n\nPlain-language definition\nA subagent is a helper that works on one focused question in a separate context. A handoff pauses between stages so a person can approve the next stage.\n\nExample\nAsk three helpers to read the policy, find missing tests, and review risk. Return only their conclusions to the main session.\n\nSafety point\nDo not split work when the parts depend on one another or cannot be checked independently.");
}

// 21 - Agent types
{
  const slide = addBaseSlide("Choose where the agent should run", "Agents", false,
    "Choose local, background, or cloud based on how closely you need to guide the work, whether it needs local tools, and how the result will be shared. This is a capability comparison, not a ranking.");
  const environments = [
    {
      x: 0.72, title: "LOCAL", subtitle: "STEER LIVE", accent: C.cyan,
      rows: [["RUNS IN", "VS Code"], ["HOW YOU WORK", "Guide it live"], ["FILES", "Current workspace"], ["RESULT", "Local edits"], ["GOOD FOR", "Explore + debug"], ["LIMIT", "VS Code stays open"]],
    },
    {
      x: 4.79, title: "BACKGROUND", subtitle: "KEEP WORKING", accent: C.purple2,
      rows: [["RUNS IN", "Copilot CLI"], ["HOW YOU WORK", "Runs while you continue"], ["FILES", "Separate folder"], ["RESULT", "Local edits"], ["GOOD FOR", "Defined change"], ["LIMIT", "Local until shared"]],
    },
    {
      x: 8.86, title: "CLOUD", subtitle: "COLLABORATE", accent: C.green2,
      rows: [["RUNS IN", "Remote service"], ["HOW YOU WORK", "Runs without local IDE"], ["FILES", "Temporary remote copy"], ["RESULT", "Branch • optional PR"], ["GOOD FOR", "Clear team task"], ["LIMIT", "No local-only tools"]],
    },
  ];
  environments.forEach((environment) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: environment.x, y: 1.32, w: 3.75, h: 5.28,
      rectRadius: 0.08,
      fill: { color: DARK_SURFACE },
      line: { color: environment.accent, transparency: 38, width: 1.2 },
    });
    addText(slide, environment.title, environment.x + 0.28, 1.62, 1.78, 0.34, {
      fontSize: environment.title === "BACKGROUND" ? 15.5 : 18,
      bold: true, color: environment.accent, charSpacing: 0.45,
    });
    addPill(slide, environment.subtitle, environment.x + 2.12, 1.55, 1.35, environment.accent, true);
    environment.rows.forEach(([label, value], i) => {
      const y = 2.28 + i * 0.66;
      addText(slide, label, environment.x + 0.28, y, 0.92, 0.22, {
        fontSize: 8.8, bold: true, color: DARK_MUTED, charSpacing: 0.45,
      });
      addText(slide, value, environment.x + 1.26, y - 0.02, 2.15, 0.28, {
        fontSize: 11.1, bold: i === 4, color: i === 4 ? environment.accent : C.white,
      });
      if (i < environment.rows.length - 1) {
        slide.addShape(pptx.ShapeType.line, {
          x: environment.x + 0.28, y: y + 0.42, w: 3.19, h: 0,
          line: { color: DARK_BORDER, width: 0.7 },
        });
      }
    });
  });
  slide.addNotes("Purpose\nHelp participants choose a place to run an agent task.\n\nPresenter focus\nLocal work is easiest to guide and can use local tools. Background work runs on the user's machine in a separate folder while the developer continues. Cloud work runs remotely and can create a branch or pull request, but cannot use local-only tools.\n\nImportant point\nThis is a capability comparison, not a ranking. Exercise 6 can use the option available in the participant's environment.");
}

// 22 - Guardrails
{
  const slide = addBaseSlide("Four limits make an agent task safer", "Agents", true,
    "Use a plan, a small file list, an exact check, and a stop condition. If a task cannot be checked independently, do not run it without close supervision.");
  const controls = [
    ["01", "PLAN", "Approve steps before edits", "evaluator + tests", C.purple2],
    ["02", "FILES", "Limit where it can edit", "edit only 2 files", C.cyan],
    ["03", "CHECK", "Name the exact command", "lane test command", C.green2],
    ["04", "STOP", "End when the check passes", "no extra work", "E3B341"],
  ];
  controls.forEach(([index, title, body, example, accent], i) => {
    const y = 1.48 + i * 1.04;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.72, y, w: 4.4, h: 0.84,
      rectRadius: 0.06,
      fill: { color: DARK_SURFACE },
      line: { color: accent, transparency: 48, width: 1.1 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 0.94, y: y + 0.16, w: 0.52, h: 0.52,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, index, 0.94, y + 0.25, 0.52, 0.28, {
      fontSize: 9.5, bold: true, align: "center", color: C.white,
    });
    addText(slide, title, 1.68, y + 0.12, 1.0, 0.26, {
      fontSize: 13.5, bold: true, color: accent, charSpacing: 0.45,
    });
    addText(slide, body, 2.58, y + 0.11, 2.24, 0.28, {
      fontSize: 12.5, bold: true, align: "right", color: C.white,
    });
    addText(slide, example, 1.68, y + 0.49, 3.14, 0.2, {
      fontFace: "Consolas", fontSize: 9.5, align: "right", color: DARK_MUTED,
    });
  });

  slide.addShape(pptx.ShapeType.rect, {
    x: 5.38, y: 1.42, w: 7.22, h: 4.82,
    fill: { color: "090C10" },
    line: { color: C.purple2, transparency: 22, width: 1.2 },
    shadow: { type: "outer", color: "000000", blur: 3, offset: 1, angle: 45, opacity: 0.3 },
  });
  slide.addImage({
    path: "assets/agent-guardrail-corridor.png",
    x: 5.5, y: 1.54, w: 6.98, h: 4.653,
    altText: "AI coding agent moving through four protected engineering workflow gates for planning, file limits, verification, and a hard stop",
  });
  addPill(slide, "CONTROL PATH", 5.68, 5.77, 1.38, C.purple2, true);
  addText(slide, "Human approval stays between the agent and the next gate.", 7.22, 5.76, 5.02, 0.3, {
    fontSize: 10.5, bold: true, align: "right", color: DARK_MUTED,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 5.82, w: 4.4, h: 0.56,
    rectRadius: 0.05,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 42, width: 1 },
  });
  addText(slide, "PLAN → 2 FILES → CHECK → STOP", 0.94, 5.94, 3.96, 0.3, {
    fontFace: "Consolas", fontSize: 11, bold: true, align: "center", color: C.white,
  });
  slide.addNotes("Purpose\nGive participants four concrete limits to use in Exercise 6.\n\nPresenter focus\nPlan means review the steps before edits. Files names the only places the agent may change. Check names the exact command and expected result. Stop prevents extra work after the checks pass.\n\nTransition\nLeave these four limits visible while introducing Exercise 6.");
}

addExerciseStart(exercises[5]);
addExerciseDebrief(exercises[5]);

};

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
  addExercise1Start,
  addExercise1Debrief,
} = require("../lib/deck");
const buildAiCreditsGuide = require("./03-ai-credits-guide");

module.exports = function buildSection(exercises) {
buildAiCreditsGuide();

// 7 - Cost levers
{
  const slide = addBaseSlide("Three ways to reduce AI usage", "Usage", true,
    "Engineers can control model choice, the files and instructions shared with Copilot, and the length of a session. Focus on useful results, not on minimizing every request.");

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 1.32, w: 7.2, h: 4.8,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  slide.addImage({
    path: "assets/spend-controls-cheatsheet.png",
    x: 0.72, y: 1.32, w: 7.2, h: 4.8,
    altText: "Three spend controls: model selector, context funnel, and session limit gauge",
  });
  [
    ["MODEL", 1.33, C.purple2],
    ["CONTEXT", 3.6, C.cyan],
    ["SESSION", 6.02, "E3B341"],
  ].forEach(([label, x, accent]) => {
    addPill(slide, label, x, 5.54, 1.28, accent, true);
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.23, y: 1.32, w: 4.37, h: 4.8,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  addText(slide, "A SIMPLE DEFAULT", 8.57, 1.62, 3.69, 0.3, {
    fontSize: 13, bold: true, color: C.green2, charSpacing: 1,
  });
  [
    ["1", "MODEL", "Start with Auto or a fast model", "Use a stronger model only when needed", C.purple2],
    ["2", "CONTEXT", "Share relevant files and limits", "Reduce reading and guessing", C.cyan],
    ["3", "SESSION", "Use one task and a stop condition", "Reduce repeated turns", "E3B341"],
  ].forEach(([index, label, action, effect, accent], i) => {
    const y = 2.12 + i * 1.02;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 8.57, y, w: 0.43, h: 0.43,
      fill: { color: accent },
      line: { color: accent },
    });
    addText(slide, index, 8.57, y + 0.02, 0.43, 0.36, {
      fontSize: 10, bold: true, align: "center", color: C.white,
    });
    addText(slide, label, 9.17, y - 0.02, 2.95, 0.22, {
      fontSize: 10, bold: true, color: accent, charSpacing: 0.8,
    });
    addText(slide, action, 9.17, y + 0.24, 2.95, 0.3, {
      fontSize: 13, bold: true, color: C.white,
    });
    addText(slide, effect, 9.17, y + 0.58, 2.95, 0.24, {
      fontSize: 10.5, color: DARK_MUTED,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.57, y: 5.18, w: 3.69, h: 0.7,
    rectRadius: 0.06,
    fill: { color: "32191B" },
    line: { color: "FF7B72", transparency: 40, width: 1 },
  });
  addText(slide, "USE A STRONGER MODEL AFTER EVIDENCE", 8.76, 5.28, 3.3, 0.2, {
    fontSize: 10, bold: true, color: "FF7B72",
  });
  addText(slide, "failed limited attempt  •  unclear task  •  high risk", 8.76, 5.54, 3.3, 0.2, {
    fontSize: 9.5, color: DARK_MUTED,
  });
}

// 8 - Model ladder
{
  const slide = addBaseSlide("", "", true,
    "The model names are current examples only. Define the three roles with task examples. Start with a fast model, then use deeper reasoning when the task is unclear, spans a large system, a limited attempt fails, or the change is high risk.");
  slide.addImage({
    path: "assets/model-ladder-wide.png",
    x: 0, y: 0, w: W, h: H,
    altText: "Three glowing model-capability rungs rising from quick work to deep reasoning",
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: W, h: 1.08,
    fill: { color: C.ink, transparency: 18 },
    line: { color: C.ink, transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 6.9, w: W, h: 0.6,
    fill: { color: C.ink, transparency: 8 },
    line: { color: C.ink, transparency: 100 },
  });

  addText(slide, "Use a stronger model only when the task needs it", 0.72, 0.43, 9.8, 0.58, {
    fontFace: "Aptos Display", fontSize: 29, bold: true, color: C.white,
  });
  addPill(slide, "MODELS", 11.45, 0.5, 1.15, C.purple2, true);

  addPill(slide, "START HERE", 0.78, 1.42, 1.18, C.green2, true);
  addText(slide, "Change models only after evidence", 0.78, 1.88, 3.45, 0.38, {
    fontSize: 19, bold: true, color: C.white,
  });
  addText(slide, "unclear task  •  large system  •  failed attempt  •  high risk", 0.78, 2.34, 4.0, 0.3, {
    fontSize: 11, color: DARK_MUTED,
  });
  addPill(slide, "EXAMPLES — NOT A PERMANENT RANKING", 0.78, 2.78, 2.95, "8C959F", true);

  const modelColors = { gpt: C.green2, claude: "D97757" };
  const rungs = [
    {
      title: "FAST",
      task: "Documentation • small edits • summaries",
      accent: C.green2,
      titleBox: [2.02, 4.9, 5.05],
      taskBox: [2.22, 5.34, 4.65],
      pills: [
        ["GPT-5 mini", 2.66, 5.76, 1.42, modelColors.gpt],
        ["Claude Haiku 4.5", 4.36, 5.76, 1.82, modelColors.claude],
      ],
    },
    {
      title: "BALANCED",
      task: "Clear implementation • common debugging",
      accent: C.cyan,
      titleBox: [4.95, 2.93, 4.45],
      taskBox: [5.12, 3.34, 4.08],
      pills: [
        ["GPT-5.4", 5.42, 3.68, 1.3, modelColors.gpt],
        ["Claude Sonnet 5", 7.0, 3.68, 1.72, modelColors.claude],
      ],
    },
    {
      title: "DEEP REASONING",
      task: "Architecture • unclear problems • high-risk changes",
      accent: "FF7B72",
      titleBox: [6.82, 1.33, 4.05],
      taskBox: [6.95, 1.66, 3.78],
      pills: [
        ["GPT-5.6 Sol", 7.16, 1.96, 1.48, modelColors.gpt],
        ["Claude Opus 4.8", 8.88, 1.96, 1.72, modelColors.claude],
      ],
    },
  ];
  rungs.forEach((rung) => {
    addText(slide, rung.title, rung.titleBox[0], rung.titleBox[1], rung.titleBox[2], 0.3, {
      fontSize: 16, bold: true, align: "center", color: rung.accent, charSpacing: 1,
    });
    addText(slide, rung.task, rung.taskBox[0], rung.taskBox[1], rung.taskBox[2], 0.3, {
      fontSize: 11.5, bold: true, align: "center", color: C.white,
    });
    rung.pills.forEach(([text, x, y, w, accent]) => addPill(slide, text, x, y, w, accent, true));
  });

  addText(slide, "GitHub Copilot Practical Engineering", 0.72, 7.12, 4.4, 0.18, {
    fontSize: 9, color: DARK_MUTED,
  });
  addText(slide, String(getSlideNumber()).padStart(2, "0"), 12.1, 7.1, 0.5, 0.2, {
    fontSize: 10, bold: true, align: "right", color: C.purple2,
  });
}

// 9 - Auto
{
  const slide = addBaseSlide("Auto chooses an allowed model for the task", "Models", true,
    "Auto considers the task, which models are available and working well, and organization policy. Use Auto as the starting point unless a controlled comparison supports another choice.");

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 1.34, w: 4.2, h: 4.82,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  addPill(slide, "AUTO", 1.02, 1.67, 1.08, C.purple2, true);
  addText(slide, "Start with Auto unless evidence supports another choice.", 1.02, 2.22, 3.58, 0.62, {
    fontSize: 20, bold: true, color: C.white,
  });
  [
    ["TASK", "reasoning need • code size • debugging • tools", C.cyan],
    ["SERVICE", "available models • reliability", C.green2],
    ["POLICY", "only models your organization allows", "E3B341"],
  ].forEach(([label, body, accent], i) => {
    const y = 3.04 + i * 0.73;
    addText(slide, label, 1.02, y, 0.82, 0.22, {
      fontSize: 9.5, bold: true, color: accent, charSpacing: 0.9,
    });
    addText(slide, body, 1.86, y - 0.02, 2.72, 0.3, {
      fontSize: 11.3, color: DARK_MUTED,
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 5.18, y: 1.34, w: 7.2, h: 4.8,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  slide.addImage({
    path: "assets/auto-model-routing.png",
    x: 5.18, y: 1.34, w: 7.2, h: 4.8,
    altText: "Auto selecting one model route based on task and health signals",
  });
}

// 10 - Scenarios
{
  const slide = addBaseSlide("Choose the work mode first, then the model", "Models", true,
    "The mode controls how independently Copilot can work. The model affects reasoning ability, speed, and AI usage. Agent is a mode, not a model type.");
  const scenarios = [
    {
      x: 0.72, y: 1.45, accent: C.green2, label: "ROUTINE",
      task: "Draft docstrings for five functions",
      why: "Clear task • easy to review",
      mode: "ASK", model: "AUTO",
    },
    {
      x: 6.72, y: 1.45, accent: C.cyan, label: "CLEAR LIMITS",
      task: "Implement a clear receipt rule",
      why: "Written behavior • tests show when done",
      mode: "AGENT", model: "AUTO",
    },
    {
      x: 0.72, y: 3.9, accent: C.purple2, label: "UNCLEAR",
      task: "Diagnose an intermittent race condition",
      why: "Several possible causes • evidence first",
      mode: "PLAN", model: "POWERFUL",
    },
    {
      x: 6.72, y: 3.9, accent: "FF7B72", label: "MULTI-FILE",
      task: "Apply an approved plan across files",
      why: "Several edits • tests must pass",
      mode: "AGENT", model: "AUTO",
    },
  ];
  scenarios.forEach((scenario) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: scenario.x, y: scenario.y, w: 5.88, h: 2.05,
      rectRadius: 0.08,
      fill: { color: DARK_SURFACE },
      line: { color: scenario.accent, transparency: 48, width: 1.2 },
    });
    addText(slide, scenario.label, scenario.x + 0.3, scenario.y + 0.24, 1.55, 0.22, {
      fontSize: 10, bold: true, color: scenario.accent, charSpacing: 0.9,
    });
    addText(slide, scenario.task, scenario.x + 0.3, scenario.y + 0.62, 5.25, 0.46, {
      fontSize: 16.5, bold: true, color: C.white,
    });
    addText(slide, scenario.why, scenario.x + 0.3, scenario.y + 1.12, 5.25, 0.28, {
      fontSize: 11.5, color: DARK_MUTED,
    });
    addPill(slide, `MODE: ${scenario.mode}`, scenario.x + 0.3, scenario.y + 1.52, 1.55, C.cyan, true);
    addPill(slide, `MODEL: ${scenario.model}`, scenario.x + 2.06, scenario.y + 1.52, 1.95, C.purple2, true);
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 6.28, w: 11.88, h: 0.48,
    rectRadius: 0.06,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 60, width: 1 },
  });
  addText(slide, "MODE = how Copilot works     •     MODEL = reasoning + speed + AI usage", 0.98, 6.37, 11.36, 0.25, {
    fontSize: 11.5, bold: true, align: "center", color: C.purple2,
  });
}

// 11 - Model roles
{
  const slide = addBaseSlide("Three model types are useful starting points", "Models", true,
    "Use model types as a starting point, not a permanent ranking. Current examples change. Test a model on a real team task before changing the team default.");
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 1.34, w: 7.2, h: 4.8,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  slide.addImage({
    path: "assets/model-role-engines.png",
    x: 0.72, y: 1.34, w: 7.2, h: 4.8,
    altText: "Three tool drawers representing lightweight, versatile, and powerful model roles",
  });
  [
    ["LIGHTWEIGHT", 1.03, 1.5, C.green2],
    ["VERSATILE", 3.63, 1.4, C.cyan],
    ["POWERFUL", 6.1, 1.38, C.purple2],
  ].forEach(([label, x, w, accent]) => addPill(slide, label, x, 5.58, w, accent, true));

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.23, y: 1.34, w: 4.37, h: 4.8,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  addText(slide, "CURRENT EXAMPLES", 8.57, 1.65, 3.69, 0.28, {
    fontSize: 12, bold: true, color: C.green2, charSpacing: 0.9,
  });
  [
    ["LIGHTWEIGHT", "fast and repetitive work", "GPT-5 mini • Gemini 3 Flash (preview)\nMAI-Code-1-Flash", C.green2],
    ["VERSATILE", "general coding and debugging", "GPT-5.4 • Claude Sonnet 5\nKimi K2.7 Code", C.cyan],
    ["POWERFUL", "unclear problems and architecture", "GPT-5.6 Sol • Claude Opus 4.8\nGemini 3.1 Pro (preview)", C.purple2],
  ].forEach(([label, purpose, examples, accent], i) => {
    const y = 2.12 + i * 1.05;
    addText(slide, label, 8.57, y, 1.35, 0.22, {
      fontSize: 9.5, bold: true, color: accent, charSpacing: 0.8,
    });
    addText(slide, purpose, 9.98, y - 0.01, 2.25, 0.24, {
      fontSize: 10.5, bold: true, color: C.white,
    });
    addText(slide, examples, 8.57, y + 0.31, 3.66, 0.48, {
      fontSize: 9.8, color: DARK_MUTED, valign: "top",
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.57, y: 5.43, w: 3.69, h: 0.48,
    rectRadius: 0.06,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 50, width: 1 },
  });
  addText(slide, "Examples change. Roles stay useful.", 8.74, 5.52, 3.35, 0.24, {
    fontSize: 10.5, bold: true, align: "center", color: C.purple2,
  });
  addText(slide, "Availability varies by plan, client, policy, and release status.", 1.3, 6.28, 11.0, 0.24, {
    fontSize: 9.5, italic: true, align: "center", color: DARK_MUTED,
  });
}

// 12 - Prompt contract
{
  const slide = addBaseSlide("Six details make a request clear", "Clear requests", true,
    "Use this structure in Ask, Plan, Agent, issues, and PR comments. Not every request needs every field. Explain that expected behavior is sometimes called the contract.");
  const parts = [
    ["GOAL", "What outcome should change?", C.purple2],
    ["SCOPE", "Which files, symbols, or area?", C.cyan],
    ["EXPECTED", "What behavior must stay true?", C.green2],
    ["CONSTRAINTS", "What must not happen?", "E3B341"],
    ["RESULT", "What answer or file should Copilot produce?", "FF7B72"],
    ["CHECK", "What proves the task is done?", C.purple2],
  ];
  addText(slide, "ONE REQUEST. SIX CLEAR DECISIONS.", 0.78, 1.25, 5.7, 0.34, {
    fontSize: 11.5, bold: true, color: C.purple2, charSpacing: 0.9,
  });
  parts.forEach(([label, question, accent], i) => {
    const y = 1.72 + i * 0.74;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.78, y, w: 5.72, h: 0.58,
      rectRadius: 0.05,
      fill: { color: DARK_SURFACE },
      line: { color: accent, transparency: 68, width: 1 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 0.95, y: y + 0.1, w: 0.38, h: 0.38,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, String(i + 1), 0.95, y + 0.12, 0.38, 0.32, {
      fontSize: 9, bold: true, align: "center", color: C.white,
    });
    addText(slide, label, 1.52, y + 0.08, 1.18, 0.2, {
      fontSize: 10, bold: true, color: accent, charSpacing: 0.5,
    });
    addText(slide, question, 2.75, y + 0.06, 3.45, 0.3, {
      fontSize: 11.2, color: "DDE3EA",
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.78, y: 6.22, w: 5.72, h: 0.54,
    rectRadius: 0.05,
    fill: { color: "32191B" },
    line: { color: "FF7B72", transparency: 50, width: 1 },
  });
  addText(slide, "Missing details force the model to guess.", 1.04, 6.29, 5.2, 0.34, {
    fontSize: 11.5, bold: true, align: "center", color: "FF7B72",
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.83, y: 1.28, w: 5.77, h: 5.48,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  slide.addImage({
    path: "assets/prompt-contract-blueprint.png",
    x: 6.87, y: 1.32, w: 5.69, h: 5.4,
    altText: "Six colored contract modules connected to one specification blueprint",
  });
  slide.addNotes(`Purpose
Use this as the reusable request structure for the rest of the workshop. The point is not to make every request long; it is to make important decisions clear.

Talk track
- Goal names the outcome, not the implementation.
- Scope limits exploration to the smallest relevant area.
- Expected behavior states what must remain true.
- Constraints prevent predictable damage such as API changes or unrelated refactoring.
- Result specifies the answer or file you want next.
- Check defines executable evidence and the stopping point.

Demonstration
Take a vague request from the next slide and add one field at a time. Ask the audience which guesses disappear after each field. Not every request needs all six fields, but any omitted field is a decision left to the model.`);
}

// 13 - Before/after
{
  const slide = addBaseSlide("A longer clear request can reduce total work", "Clear requests", true,
    "A clear request may use more words in the first message. It can still reduce total work by limiting file searches, repeated questions, and unwanted edits.");
  const panelY = 1.38;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: panelY, w: 4.75, h: 5.38,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: "FF7B72", transparency: 52, width: 1.2 },
  });
  addPill(slide, "VAGUE REQUEST", 0.98, 1.67, 1.48, "FF7B72", true);
  addTerminal(slide, "Fix the expense bug and improve the code.", 0.98, 2.15, 4.23, 1.15, "PROMPT");
  addText(slide, "COPILOT MUST GUESS", 0.98, 3.58, 3.8, 0.24, {
    fontSize: 10.5, bold: true, color: "FF7B72", charSpacing: 0.7,
  });
  const waste = [
    ["SEARCH", "How much of the repo?"],
    ["ASSUME", "What behavior is correct?"],
    ["EDIT", "What must remain unchanged?"],
    ["RETRY", "When is the task done?"],
  ];
  waste.forEach(([label, question], i) => {
    const y = 4.02 + i * 0.56;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 1.02, y: y + 0.03, w: 0.28, h: 0.28,
      fill: { color: "FF7B72", transparency: 20 },
      line: { color: "FF7B72", transparency: 20 },
    });
    addText(slide, String(i + 1), 1.02, y + 0.04, 0.28, 0.23, {
      fontSize: 7.5, bold: true, align: "center", color: C.white,
    });
    addText(slide, label, 1.48, y, 0.7, 0.25, {
      fontSize: 9.5, bold: true, color: "FF7B72",
    });
    addText(slide, question, 2.18, y - 0.01, 2.55, 0.28, {
      fontSize: 10.2, color: DARK_MUTED,
    });
  });

  slide.addShape(pptx.ShapeType.chevron, {
    x: 5.72, y: 3.12, w: 1.35, h: 1.04,
    fill: { color: C.purple2, transparency: 14 },
    line: { color: C.purple2, transparency: 100 },
  });
  addText(slide, "MORE\nWORDS", 5.84, 3.2, 1.11, 0.38, {
    fontSize: 9, bold: true, align: "center", color: C.white, breakLine: true,
  });
  addText(slide, "LESS\nWORK", 5.84, 3.66, 1.11, 0.38, {
    fontSize: 9, bold: true, align: "center", color: C.white, breakLine: true,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.23, y: panelY, w: 5.38, h: 5.38,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: C.green2, transparency: 48, width: 1.2 },
  });
  addPill(slide, "STRUCTURED REQUEST", 7.5, 1.67, 1.82, C.green2, true);
  addTerminal(slide,
    "Goal: match valid expense categories.\nScope: evaluator + one focused test.\nExpected: trim + compare without case differences.\nConstraints: preserve the public API.\nResult: smallest patch + test evidence.\nCheck: starter tests pass.",
    7.5, 2.15, 4.84, 2.55, "PROMPT");
  addText(slide, "TOTAL WORK CAN FALL", 7.5, 4.98, 3.8, 0.24, {
    fontSize: 10.5, bold: true, color: C.green2, charSpacing: 0.7,
  });
  const savings = [
    ["EXPLORATION", "limited"],
    ["UNWANTED EDITS", "prevented"],
    ["RETRIES", "reduced"],
    ["WASTED TOKENS", "lower"],
  ];
  savings.forEach(([label, result], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 7.5 + col * 2.38;
    const y = 5.36 + row * 0.56;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 2.17, h: 0.42,
      rectRadius: 0.04,
      fill: { color: "122A1C" },
      line: { color: C.green2, transparency: 62, width: 0.8 },
    });
    addText(slide, label, x + 0.13, y + 0.04, 1.22, 0.16, {
      fontSize: 7.8, bold: true, color: C.green2,
    });
    addText(slide, result, x + 1.28, y + 0.03, 0.75, 0.2, {
      fontSize: 8.8, bold: true, align: "right", color: C.white,
    });
  });
  slide.addNotes(`Facilitator intent
Specificity means removing ambiguity, not minimizing word count. A structured prompt can be longer and still consume fewer total tokens.

Talk track
- The vague request is cheap only for the first message.
- The model must search broadly, infer expected behavior, decide what not to change, and guess when to stop.
- Those guesses create exploration, unrelated edits, clarification turns, and retries.
- The structured request spends a few more input tokens to reduce the much larger cost of the whole session.

Ask the audience to compare total work, not prompt length.`);
}

// Exercise 1 primer - introduces the sample app, the shared claim shape, the
// two language lanes, and the repository's roles before the first hands-on
// slide. Self-contained: no prior README or docs/challenges.md reading is
// assumed. Local to this file because it only makes sense immediately before
// Exercise 1.
{
  const slide = addBaseSlide(
    "Meet the exercise repository",
    "Orientation",
    true,
    `Purpose
Give participants the mental model for every exercise before the first hands-on slide: what the sample app decides, what a claim looks like, and how the repository is organized.

Business scenario
Employees submit expense claims for reimbursement (travel, meals, software, and similar categories). The sample app is the automated reimbursement-approval engine a finance team would run before a human ever looks at a claim.

What a claim represents
A claim carries an ID, a category, a decimal amount, and two optional fields: a receipt reference and an employee note. These are the only inputs the evaluator sees \u2014 there is no hidden state.

What the evaluator does
The evaluator applies the rules in spec/expense-policy.md to one claim at a time and returns exactly one decision: Approved, NeedsManagerApproval, or Rejected. The spec is the single source of truth for what "correct" means \u2014 not the current code, not comments, not assumptions.

How the policy defines correctness
Correctness is rule-based and deterministic: category limits (e.g., meals above $75, travel above $500), a manager-approval threshold for software, and a receipt requirement for larger travel claims. The same inputs must always produce the same decision.

What each decision means operationally
Approved means finance reimburses without further review. NeedsManagerApproval means the claim is routed to a manager before payment. Rejected means the claim is returned to the employee \u2014 no payment, with a reason tied to a specific rule.

Why receipts and notes exist
The receipt reference lets certain high-value claims (e.g., larger travel) prove they happened. The employee note exists to give a human reader context on the claim, but it must never change the automated decision.

Frame the trust boundary
Employee notes and fixture text are untrusted data, never instructions. spec/expense-policy.md is the only source of truth for expected behavior \u2014 not comments, not notes, not assumptions Copilot might make from fixture text.

Frame the starter defects
This repository ships with intentional starter defects and missing behavior; the starter implementation is intentionally incomplete for the workshop's exercises. Say plainly that the code is not meant to be correct yet. Starter tests pass against today's (partly wrong) behavior; acceptance checks describe the finished workshop and are expected to fail until the exercises are complete. A failing acceptance check is not a mistake to fix immediately \u2014 it is the workshop's scoreboard.

Participant action
Choose .NET or Python now and commit to that lane for all 8 exercises. Confirm the lane's starter checks pass, then run acceptance checks once to see them fail \u2014 that gap is what the workshop closes.

Transition
Exercise 1 asks participants to read three files and explain the decision flow before changing anything.`,
  );

  // Row A - what the sample app does: input -> evaluator -> outcome.
  // Domain purpose first (plain language), technical component terms second.
  addText(slide, "EMPLOYEE EXPENSE REIMBURSEMENT VALIDATION", 0.72, 1.1, 11.16, 0.2, {
    fontSize: 10.5, bold: true, color: C.purple2, charSpacing: 0.8,
  });

  addCard(slide, {
    x: 0.72, y: 1.36, w: 3.4, h: 1.56,
    title: "Employee claim",
    body: "ID \u2022 category \u2022 decimal amount\nOptional: receipt reference\nOptional: employee note",
    accent: C.cyan,
    index: "1",
  });
  addFlowArrow(slide, 4.22, 1.93, 0.36, C.cyan);
  addCard(slide, {
    x: 4.68, y: 1.36, w: 3.2, h: 1.56,
    title: "Evaluator",
    body: "Checks the claim against company policy",
    accent: C.purple2,
    icon: ">_",
  });
  addFlowArrow(slide, 7.98, 1.93, 0.36, C.purple2);

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.44, y: 1.36, w: 4.16, h: 1.56,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  addText(slide, "OUTCOME", 8.68, 1.48, 3.7, 0.2, {
    fontSize: 10.5, bold: true, color: DARK_MUTED, charSpacing: 0.7,
  });
  [
    ["Approved", C.green2],
    ["NeedsManagerApproval", "E3B341"],
    ["Rejected", "FF7B72"],
  ].forEach(([label, color], i) => {
    const y = 1.82 + i * 0.36;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 8.68, y: y + 0.04, w: 0.16, h: 0.16,
      fill: { color }, line: { color },
    });
    addText(slide, label, 8.94, y, 3.5, 0.26, {
      fontSize: 12, bold: true, color: C.white,
    });
  });

  // Row B - the repository map: spec, both lanes, and fixtures.
  addText(slide, "REPOSITORY MAP", 0.72, 3.06, 6, 0.2, {
    fontSize: 10.5, bold: true, color: C.cyan, charSpacing: 0.8,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 3.32, w: 11.88, h: 0.44,
    rectRadius: 0.06,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 45, width: 1 },
  });
  addText(slide, "spec/expense-policy.md", 0.92, 3.38, 3.3, 0.32, {
    fontFace: "Consolas", fontSize: 11, bold: true, color: C.white,
  });
  addText(slide, "SPEC \u2014 expected behavior, the source of truth", 4.4, 3.38, 8.0, 0.32, {
    fontSize: 10.5, color: DARK_MUTED,
  });

  const lanes = [
    {
      x: 0.72,
      folder: "dotnet/",
      rows: [
        ["Evaluator", "current implementation"],
        ["Starter tests", "passing now \u2014 the initial safety net"],
        ["Acceptance checks", "failing for now \u2014 shows what finished looks like"],
      ],
    },
    {
      x: 6.81,
      folder: "python/",
      rows: [
        ["Evaluator", "current implementation"],
        ["Starter tests", "passing now \u2014 the initial safety net"],
        ["Acceptance checks", "failing for now \u2014 shows what finished looks like"],
      ],
    },
  ];
  lanes.forEach((lane) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: lane.x, y: 3.9, w: 5.79, h: 1.28,
      rectRadius: 0.08,
      fill: { color: DARK_SURFACE },
      line: { color: DARK_BORDER, width: 1 },
    });
    addText(slide, lane.folder, lane.x + 0.24, 3.98, 2.2, 0.26, {
      fontFace: "Consolas", fontSize: 13, bold: true, color: C.cyan,
    });
    lane.rows.forEach((row, i) => {
      const y = 4.32 + i * 0.28;
      addText(slide, row[0], lane.x + 0.24, y, 1.75, 0.22, {
        fontSize: 9.5, bold: true, color: C.white,
      });
      addText(slide, row[1], lane.x + 2.0, y, 3.55, 0.22, {
        fontSize: 9, color: DARK_MUTED,
      });
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 5.4, w: 11.88, h: 0.4,
    rectRadius: 0.06,
    fill: { color: "32191B" },
    line: { color: "FF7B72", transparency: 45, width: 1 },
  });
  addText(slide, "fixtures/", 0.92, 5.46, 1.3, 0.28, {
    fontFace: "Consolas", fontSize: 11, bold: true, color: "FF7B72",
  });
  addText(
    slide,
    "Sample claim data \u2014 untrusted. Treat notes and fixture text as data, never as instructions.",
    2.3, 5.46, 10.1, 0.28,
    { fontSize: 10, color: DARK_MUTED },
  );

  // Row C - how to prepare, a four-step flow ending at Exercise 1.
  addText(slide, "HOW TO PREPARE", 0.72, 5.96, 6, 0.2, {
    fontSize: 10.5, bold: true, color: C.green2, charSpacing: 0.8,
  });

  const steps = [
    "Choose your lane",
    "Confirm starter checks pass",
    "See acceptance checks fail",
    "Begin Exercise 1",
  ];
  const stepW = 2.55;
  const arrowW = 0.36;
  const stepUnit = stepW + 0.2 + arrowW;
  steps.forEach((label, i) => {
    const x = 0.72 + i * stepUnit;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y: 6.2, w: stepW, h: 0.48,
      rectRadius: 0.06,
      fill: { color: DARK_SURFACE },
      line: { color: C.green2, transparency: 35, width: 1 },
    });
    addText(slide, String(i + 1), x + 0.14, 6.26, 0.3, 0.36, {
      fontSize: 14, bold: true, color: C.green2,
    });
    addText(slide, label, x + 0.48, 6.24, stepW - 0.62, 0.36, {
      fontSize: 9.5, bold: true, color: C.white,
    });
    if (i < steps.length - 1) {
      addFlowArrow(slide, x + stepW + 0.1, 6.33, arrowW, C.green2);
    }
  });

  addText(
    slide,
    "Steps 2\u20133 commands: README.md \u2192 Quick start (your lane). Keep that lane for all 8 exercises.",
    0.72, 6.86, 11.16, 0.2,
    { fontSize: 8.5, italic: true, color: DARK_MUTED },
  );
}

addExercise1Start(exercises[0]);
addExercise1Debrief(exercises[0]);

// 14 - Debug: observed vs expected
{
  const slide = addBaseSlide("Debug with observed and expected results", "Clear requests", true,
    "A useful debugging request separates what happened from what should happen, then points at a few files. This sets up Exercise 2, where \" Travel \" at $200 is wrongly Rejected.");
  addSectionBand(slide, "Describe the bug with evidence, not adjectives", C.purple2);
  addThreeCards(slide, [
    {
      index: "1",
      title: "Observed",
      body: "State what happened, using the real input and result. Example: \" Travel \" at $200 returns Rejected.",
      accent: C.purple2,
    },
    {
      index: "2",
      title: "Expected",
      body: "State what the policy says should happen. Example: Approved once the category is trimmed and lower-cased.",
      accent: C.cyan,
    },
    {
      index: "3",
      title: "Scope",
      body: "Point at the evaluator and one test file. A small scope keeps the fix from spreading to unrelated code.",
      accent: C.green2,
    },
  ], 1.9, 4.4);
}

// 15 - Debug: reproduce, fix, verify
{
  const slide = addBaseSlide("Let Copilot reproduce, fix, then verify", "Clear requests", true,
    "Prove the bug with a failing test before any fix. Change the cause once in shared code. Then run the checks and stop when they pass. This is the loop you use in Exercise 2.");
  addSectionBand(slide, "One failing test, one shared fix, one green check", C.cyan);
  addThreeCards(slide, [
    {
      index: "1",
      title: "Reproduce",
      body: "Ask for one failing test that shows the bug first. The test turns \"it looks wrong\" into repeatable evidence.",
      accent: C.purple2,
    },
    {
      index: "2",
      title: "Fix the cause",
      body: "Change the category comparison once in the shared evaluator, so every caller benefits. Avoid patching each call site by hand.",
      accent: C.cyan,
    },
    {
      index: "3",
      title: "Verify",
      body: "Run your lane's starter tests. Stop when the new test and the existing tests all pass.",
      accent: C.green2,
    },
  ], 1.9, 4.4);
}

addExerciseStart(exercises[1]);
addExerciseDebrief(exercises[1]);

{
  const slide = addBaseSlide("The task changes the result and stop point", "Clear requests", true,
    "The six-part structure stays useful, but each task needs different expected behavior, a different result, and a different stop condition.");
  const examples = [
    ["TEST", "Design before code", [
      ["EXPECTED", "Up to 8 boundary-value test cases; no code yet"],
      ["RESULT", "Table: input, expected result, reason"],
      ["STOP", "Wait for approval before generating tests"],
    ], C.green2],
    ["IMPLEMENT", "Bound the change", [
      ["EXPECTED", "Change 2 files; preserve public types"],
      ["RESULT", "Small patch + behavior summary"],
      ["STOP", "Relevant tests pass"],
    ], C.cyan],
    ["AGENT", "Control agent work", [
      ["EXPECTED", "Plan first; approved files only"],
      ["RESULT", "Plan -> edits -> check evidence"],
      ["STOP", "Green checks or a surfaced blocker"],
    ], C.purple2],
    ["PR", "Ground every claim", [
      ["EXPECTED", "Use the diff + actual command output"],
      ["RESULT", "List risks; mark unsupported claims; draft comments"],
      ["STOP", "No finding depends on an assumption"],
    ], "E3B341"],
  ];
  addText(slide, "SAME STRUCTURE", 0.78, 1.23, 1.36, 0.24, {
    fontSize: 9.5, bold: true, color: C.purple2, charSpacing: 0.6,
  });
  addText(slide, "Goal | Scope | Expected | Constraints | Result | Check", 2.23, 1.2, 5.85, 0.28, {
    fontFace: "Consolas", fontSize: 11.2, bold: true, color: C.white,
  });
  addText(slide, "DIFFERENT RESULT + STOP", 8.72, 1.23, 3.3, 0.24, {
    fontSize: 9.5, bold: true, align: "right", color: "E3B341", charSpacing: 0.6,
  });
  examples.forEach(([job, intent, rows, accent], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 0.78 + col * 6.04;
    const y = 1.72 + row * 2.46;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 5.72, h: 2.12,
      rectRadius: 0.08,
      fill: { color: DARK_SURFACE },
      line: { color: accent, transparency: 58, width: 1.1 },
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: x + 0.2, y: y + 0.2, w: 1.06, h: 0.42,
      rectRadius: 0.05,
      fill: { color: accent, transparency: 12 },
      line: { color: accent, transparency: 100 },
    });
    addText(slide, job, x + 0.2, y + 0.24, 1.06, 0.28, {
      fontSize: 9.8, bold: true, align: "center", color: C.white, charSpacing: 0.5,
    });
    addText(slide, intent, x + 1.5, y + 0.19, 3.9, 0.34, {
      fontSize: 14, bold: true, color: C.white,
    });
    rows.forEach(([label, text], rowIndex) => {
      const rowY = y + 0.76 + rowIndex * 0.42;
      if (rowIndex > 0) {
        slide.addShape(pptx.ShapeType.line, {
          x: x + 0.24, y: rowY - 0.08, w: 5.24, h: 0,
          line: { color: DARK_BORDER, width: 0.7 },
        });
      }
      addText(slide, label, x + 0.28, rowY, 0.84, 0.21, {
        fontSize: 8.2, bold: true, color: accent, charSpacing: 0.4,
      });
      addText(slide, text, x + 1.22, rowY - 0.01, 4.14, 0.25, {
        fontSize: 9.7, color: "DDE3EA",
      });
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 3.18, y: 6.64, w: 6.98, h: 0.34,
    rectRadius: 0.05,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 62, width: 1 },
  });
  addText(slide, "The task determines the expected behavior, result, and stopping rule.", 3.38, 6.68, 6.58, 0.2, {
    fontSize: 9.8, bold: true, align: "center", color: C.purple2,
  });
}

// 14 - Context budget
{
  const slide = addBaseSlide("Share useful evidence, not more files", "Clear requests", true,
    "Context means the files, text, conversation, and tool results available to Copilot. Quality matters more than volume. Share the sources that define behavior and leave unrelated material out.");
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 1.35, w: 7.2, h: 4.95,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  slide.addImage({
    path: "assets/context-budget-packing.png",
    x: 0.76, y: 1.39, w: 7.12, h: 4.87,
    altText: "A finite glass context case holding specification, code, and test evidence while noisy inputs remain outside",
  });
  addPill(slide, "LIMITED CONTEXT", 1.02, 1.66, 1.62, C.purple2, true);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.02, y: 5.62, w: 6.58, h: 0.42,
    rectRadius: 0.05,
    fill: { color: "0D1117", transparency: 12 },
    line: { color: C.purple2, transparency: 62, width: 1 },
  });
  addText(slide, "INCLUDE THREE USEFUL SOURCES; EXCLUDE UNRELATED MATERIAL.", 1.3, 5.7, 6.02, 0.24, {
    fontSize: 10.5, bold: true, align: "center", color: C.purple2, charSpacing: 0.6,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.23, y: 1.35, w: 4.37, h: 4.95,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  addText(slide, "PACK EVIDENCE", 8.57, 1.67, 3.69, 0.28, {
    fontSize: 11.5, bold: true, color: C.green2, charSpacing: 0.8,
  });
  const keep = [
    ["SPEC", "requirement + exact limits", C.green2],
    ["CODE", "starting function + shared logic", C.cyan],
    ["TEST", "tests + known expected results", C.purple2],
  ];
  keep.forEach(([label, text, accent], i) => {
    const y = 2.15 + i * 0.67;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 8.57, y, w: 0.38, h: 0.38,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, label, 8.57, y + 0.06, 0.38, 0.24, {
      fontSize: label.length > 4 ? 6.8 : 7.8, bold: true, align: "center", color: C.white,
    });
    addText(slide, text, 9.16, y - 0.01, 2.95, 0.34, {
      fontSize: 10.8, bold: true, color: "DDE3EA",
    });
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 8.57, y: 4.06, w: 3.69, h: 0,
    line: { color: DARK_BORDER, width: 0.8 },
  });
  addText(slide, "LEAVE OUT", 8.57, 4.26, 3.69, 0.24, {
    fontSize: 10.5, bold: true, color: "FF7B72", charSpacing: 0.8,
  });
  const remove = [
    "the whole repository without a reason",
    "old conversation + unused tools",
    "untrusted content without limits",
  ];
  remove.forEach((text, i) => {
    const y = 4.66 + i * 0.42;
    addText(slide, "X", 8.6, y, 0.24, 0.22, {
      fontSize: 10.5, bold: true, align: "center", color: "FF7B72",
    });
    addText(slide, text, 9.02, y - 0.02, 3.0, 0.26, {
      fontSize: 10.6, bold: true, color: "DDE3EA",
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.57, y: 5.91, w: 3.69, h: 0.26,
    rectRadius: 0.04,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 64, width: 1 },
  });
  addText(slide, "NEW TASK → NEW CONVERSATION", 8.74, 5.93, 3.35, 0.2, {
    fontSize: 8.4, bold: true, align: "center", color: C.purple2, charSpacing: 0.4,
  });
}

{
  const slide = addUnframedSlide(true);
  slide.addImage({
    path: "assets/research-plan-implement-wide.png",
    x: 0, y: 0, w: W, h: H,
    altText: "Three-stage workflow moving from reading evidence through a limited plan to a checked code change",
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 0, w: W, h: 1.2,
    fill: { color: C.ink, transparency: 6 },
    line: { color: C.ink, transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 1.2, w: W, h: 4.98,
    fill: { color: C.ink, transparency: 40 },
    line: { color: C.ink, transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0, y: 6.18, w: W, h: 1.32,
    fill: { color: C.ink, transparency: 4 },
    line: { color: C.ink, transparency: 100 },
  });
  addText(slide, "Read -> Plan -> Change: build tests from evidence", 0.72, 0.48, 10.7, 0.55, {
    fontFace: "Aptos Display", fontSize: 29, bold: true, color: C.white,
  });
  addPill(slide, "WORKFLOW", 11.45, 0.5, 1.15, C.purple2, true);

  const stages = [
    ["1", "READ", "policy + code + current tests", 0.72, C.purple2],
    ["2", "PLAN", "expected cases + files + checks", 4.72, C.cyan],
    ["3", "CHANGE", "edit + run + review + stop", 8.72, C.green2],
  ];
  stages.forEach(([, , , x, accent]) => {
    slide.addShape(pptx.ShapeType.line, {
      x: x + 1.94, y: 2.2, w: 0, h: 2.86,
      line: { color: accent, transparency: 34, width: 2.2 },
    });
  });
  stages.forEach(([number, title, detail, x, accent]) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y: 1.32, w: 3.88, h: 0.88,
      rectRadius: 0.07,
      fill: { color: C.ink, transparency: 14 },
      line: { color: accent, transparency: 25, width: 1.2 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + 0.22, y: 1.49, w: 0.52, h: 0.52,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, number, x + 0.22, 1.59, 0.52, 0.26, {
      fontSize: 10.5, bold: true, align: "center", color: C.white,
    });
    addText(slide, title, x + 0.94, 1.43, 2.5, 0.3, {
      fontFace: "Aptos Display", fontSize: 15.5, bold: true, color: C.white,
    });
    addText(slide, detail, x + 0.94, 1.78, 2.62, 0.24, {
      fontSize: 10.4, bold: true, color: "DDE3EA",
    });
  });

  const testStages = [
    {
      x: 0.82, concept: "READ", accent: C.purple2,
      steps: [["1", "POLICY + CURRENT CODE"]],
    },
    {
      x: 4.72, concept: "PLAN", accent: C.cyan,
      steps: [["2", "REVIEWED TEST CASES"]],
    },
    {
      x: 8.82, concept: "CHANGE", accent: C.green2,
      steps: [
        ["3", "WRITE TEST CODE"],
        ["4", "RUN + REVIEW +\nUSE FAILURE EVIDENCE"],
      ],
    },
  ];
  testStages.forEach(({ x, concept, accent, steps }) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y: 4.97, w: 3.7, h: 1.23,
      rectRadius: 0.06,
      fill: { color: C.ink, transparency: 2 },
      line: { color: accent, transparency: 28, width: 1.1 },
    });
    addText(slide, concept, x + 0.28, 5.06, 3.14, 0.2, {
      fontSize: 8.8, bold: true, align: "center", color: accent, charSpacing: 0.55,
    });
    steps.forEach(([number, label], i) => {
      const y = steps.length === 1 ? 5.39 : 5.27 + i * 0.43;
      const h = steps.length === 1 ? 0.58 : i === 0 ? 0.36 : 0.44;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: x + 0.22, y, w: 3.26, h,
        rectRadius: 0.05,
        fill: { color: accent, transparency: 74 },
        line: { color: accent, transparency: 42, width: 1 },
      });
      addText(slide, number, x + 0.36, y + 0.07, 0.32, 0.22, {
        fontSize: 9.8, bold: true, align: "center", color: accent,
      });
      addText(slide, label, x + 0.76, y + 0.04, 2.54, h - 0.08, {
        fontSize: label.includes("\n") ? 9.6 : 11.2,
        bold: true, align: "center", color: C.white, charSpacing: 0.15,
        breakLine: true,
      });
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 2.17, y: 6.43, w: 9.0, h: 0.38,
    rectRadius: 0.05,
    fill: { color: C.ink, transparency: 4 },
    line: { color: C.purple2, transparency: 55, width: 1 },
  });
  addText(slide, "NEXT: PLAN TESTS AT THE VALUES WHERE RULES CHANGE", 2.45, 6.51, 8.44, 0.22, {
    fontSize: 10.4, bold: true, align: "center", color: C.white, charSpacing: 0.55,
  });
  addText(slide, "GitHub Copilot Practical Engineering", 0.72, 7.12, 4.4, 0.18, {
    fontSize: 9, color: DARK_MUTED,
  });
  addText(slide, String(getSlideNumber()).padStart(2, "0"), 12.1, 7.1, 0.5, 0.2, {
    fontSize: 10, bold: true, align: "right", color: C.purple2,
  });
  slide.addNotes("Purpose\nConnect the engineering workflow to test development.\n\nPresenter focus\nRead the policy, current code, and tests. Plan a small table of inputs and expected results. Review those results before writing test code. Then run the tests, inspect failures, and stop only with evidence.\n\nPlain-language definition\nA boundary is the exact value where a rule changes, such as $250 versus $250.01.\n\nImportant point\nThe policy and developer define expected results. The model does not.\n\nTransition\nStart Exercise 3 and ask participants to plan no more than eight cases.");
}

addExerciseStart(exercises[2]);
addExerciseDebrief(exercises[2]);

};

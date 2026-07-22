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
// 1 - Title
{
  const slide = addUnframedSlide(true);
  slide.addImage({
    path: "assets/copilot-hero-title.png",
    x: 6.2,
    y: 0,
    w: 7.13,
    h: 7.5,
    altText: "Cinematic AI-assisted software engineering workspace with branching agent workflows",
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 7.35,
    h: 7.5,
    fill: { color: C.ink, transparency: 2 },
    line: { color: C.ink, transparency: 100 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 5.9,
    y: 0,
    w: 2.0,
    h: 7.5,
    fill: { color: C.ink, transparency: 35 },
    line: { color: C.ink, transparency: 100 },
  });
  addPill(slide, "4-HOUR ENGINEERING WORKSHOP", 0.78, 0.72, 2.55, C.purple2, true);
  addText(slide, "GitHub Copilot\nPractical Engineering", 0.78, 1.52, 6.2, 1.7, {
    fontFace: "Aptos Display",
    fontSize: 42,
    bold: true,
    color: C.white,
    valign: "top",
    breakLine: true,
  });
  addText(slide, "CLEAR TASKS  |  TESTED CHANGES  |  HUMAN REVIEW", 0.82, 3.65, 5.75, 0.52, {
    fontFace: "Consolas",
    fontSize: 16,
    bold: true,
    color: C.cyan,
  });
  addText(slide, "Choose the right Copilot tool for each task.", 0.82, 4.45, 5.9, 0.52, {
    fontSize: 21,
    color: "B1BAC4",
  });
  addText(slide, "APP  |  CLI  |  VS CODE  |  VISUAL STUDIO 2026", 0.82, 5.28, 5.35, 0.42, {
    fontSize: 12,
    bold: true,
    charSpacing: 1.1,
    color: C.white,
  });
  addText(slide, "Current guidance: July 2026", 0.82, 6.38, 3.2, 0.32, {
    fontSize: 12,
    bold: true,
    color: C.purple2,
  });
  addText(slide, "GitHub Copilot Practical Engineering", 0.72, 7.12, 4.4, 0.18, {
    fontSize: 9,
    color: DARK_MUTED,
  });
  addText(slide, String(getSlideNumber()).padStart(2, "0"), 12.1, 7.1, 0.5, 0.2, {
    fontSize: 10,
    bold: true,
    align: "right",
    color: C.purple2,
  });
  slide.addNotes(`Purpose
Welcome engineers and set a practical tone.

Presenter focus
This workshop is about clear tasks, tested changes, and human review. Product features are examples, not the goal.

Audience check
Ask participants to choose the .NET or Python lane now. They should stay in that lane for all exercises.

Transition
Explain what participants should be able to do by the end.`);
}

// 2 - Outcomes
{
  const slide = addBaseSlide("What you will be able to do", "Outcomes", false,
    "Ask participants to choose the outcome that matters most in their daily engineering work. Revisit it on the final action slide.");
  addThreeCards(slide, [
    {
      icon: ">>",
      title: "Finish work faster",
      body: "Choose the right tool\nChoose a suitable model\nReduce repeated work",
      accent: C.cyan,
    },
    {
      icon: "OK",
      title: "Improve confidence",
      body: "Read the policy first\nUse tests as evidence\nReview every change",
      accent: C.green,
    },
    {
      icon: "$",
      title: "Control AI usage",
      body: "Match model to task\nShare useful context only\nKeep agent tasks small",
      accent: C.purple,
    },
  ], 1.75, 3.85);
  addSectionBand(slide, "Outcome: a clear, tested workflow that your team can repeat", C.purple);
}

// 3 - Agenda
{
  const slide = addBaseSlide("Four hours of short lessons and practice", "Agenda", false,
    "The workshop alternates short explanations with hands-on work. Every exercise uses the same expense-policy example. Participants choose either .NET or Python.");
  const phases = [
    ["00:00", "Start", "Outcomes + exercise map", C.purple],
    ["00:15", "Choose", "App + CLI + IDE tools", C.cyan],
    ["00:50", "Ask", "Models + clear requests", C.amber],
    ["01:30", "Practice", "Exercises 1-2", C.purple],
    ["02:00", "Reuse", "Instructions + Skills", C.green],
    ["02:30", "Build", "Exercises 3-6", C.cyan],
    ["03:15", "Automate", "Exercises 7-8: quality + diagram", C.coral],
    ["03:50", "Apply", "Your next engineering step", C.green],
  ];
  slide.addShape(pptx.ShapeType.line, {
    x: 1.03, y: 3.05, w: 11.25, h: 0,
    line: { color: DARK_BORDER, width: 2 },
  });
  phases.forEach((phase, i) => {
    const x = 0.58 + i * 1.56;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + 0.34, y: 2.7, w: 0.7, h: 0.7,
      fill: { color: phase[3] }, line: { color: C.white, width: 2 },
    });
    addText(slide, String(i + 1), x + 0.34, 2.72, 0.7, 0.64, {
      fontSize: 15, bold: true, align: "center", color: C.white,
    });
    addText(slide, phase[0], x, 1.84, 1.38, 0.34, {
      fontSize: 12, bold: true, align: "center", color: phase[3],
    });
    addText(slide, phase[1], x, 2.18, 1.38, 0.38, {
      fontSize: 15, bold: true, align: "center", color: C.ink,
    });
    addText(slide, phase[2], x, 3.62, 1.38, 0.86, {
      fontSize: 11.5, align: "center", valign: "top", color: C.white,
    });
  });
  addText(slide, "Eight exercises | one expense-policy example | .NET or Python", 2.05, 5.25, 9.2, 0.58, {
    fontSize: 22, bold: true, align: "center", color: C.ink,
  });
}

{
  const slide = addBaseSlide("Eight short exercises build one complete change", "Hands-on", true,
    "Show the complete learning path before the first exercise. Define any unfamiliar term when it first appears, not on this overview slide.");
  const labs = exercises.map((exercise) => [String(exercise.number), exercise.title]);
  labs.forEach((lab, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const x = 0.78 + col * 3.12;
    const y = 1.55 + row * 2.22;
    addCard(slide, {
      x, y, w: 2.72, h: 1.72,
      title: `Exercise ${lab[0]}`, body: lab[1], index: lab[0],
      accent: [C.purple2, C.cyan, C.green2, C.amber][col],
      fill: "161B22", titleColor: C.white, bodyColor: "B1BAC4",
    });
  });
  addText(slide, "5 minutes each | choose .NET or Python | discuss when time ends", 2.05, 6.05, 9.2, 0.48, {
    fontSize: 18, bold: true, align: "center", color: C.white,
  });
}

// 4 - Useful outcomes
{
  const slide = addBaseSlide("Measure completed work, not prompt cost", "Mindset", true,
    "A low-cost answer is not useful when it causes extra review, debugging, or correction. Compare the total work needed to reach an accepted result.");
  const principles = [
    ["COUNT ALL REPEATED WORK", "Include extra review, debugging, corrections, and repeated prompts.", "FF7B72"],
    ["START WITH A SUITABLE MODEL", "Use a stronger model only when the task is unclear, risky, or the first attempt fails.", C.cyan],
    ["MEASURE A FINISHED RESULT", "Accepted code, passing checks, and clear decisions matter more than the number of prompts.", C.green2],
  ];
  principles.forEach((principle, i) => {
    const y = 1.5 + i * 1.25;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 0.84, y: y + 0.08, w: 0.26, h: 0.26,
      fill: { color: principle[2] }, line: { color: principle[2] },
    });
    addText(slide, principle[0], 1.28, y, 5.45, 0.36, {
      fontSize: 14, bold: true, color: principle[2], charSpacing: 0.5,
    });
    addText(slide, principle[1], 1.28, y + 0.4, 5.5, 0.62, {
      fontSize: 16, color: "DDE3EA", valign: "top",
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 7.08, y: 1.28, w: 5.45, h: 5.45,
    rectRadius: 0.08,
    fill: { color: "161B22" },
    line: { color: C.purple2, width: 1.2, transparency: 20 },
  });
  slide.addImage({
    path: "assets/outcome-over-attempts.png",
    x: 7.23,
    y: 1.43,
    w: 5.15,
    h: 5.15,
    altText: "Many disposable AI attempts loop into rework while one deliberate path passes verification and becomes a useful outcome",
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 5.38, w: 5.92, h: 1.2,
    rectRadius: 0.06,
    fill: { color: "32191B" },
    line: { color: "FF7B72", width: 1.2 },
  });
  addText(slide, [
    { text: "A low-cost answer is not low cost when it creates ", options: { color: C.white } },
    { text: "more work.", options: { color: "FF7B72", bold: true } },
  ], 1.2, 5.67, 5.16, 0.62, {
    fontSize: 20, bold: true, italic: true, align: "center", color: C.white,
  });
}

// 5 - Interaction mode
{
  const slide = addBaseSlide("Choose how Copilot should work before choosing a model", "Workflow", true,
    "Start with the simplest mode that can complete the task. More independent modes need clearer limits and more review.");
  addSectionBand(slide, "Start with the simplest mode that can finish the task", C.purple);
  const modes = [
    ["Inline suggestions", "Suggest the next code\nSmall local change\nYou stay in control", C.green2, "122A1C"],
    ["Ask", "Explain or compare\nRead relevant code\nDo not edit", C.cyan, "10263A"],
    ["Plan", "Study the task\nList the steps\nReview before edits", "E3B341", "2D260F"],
    ["Agent", "Edit several files\nRun tools and tests\nFinish a limited task", C.purple2, "211633"],
  ];
  modes.forEach((mode, i) => {
    const x = 0.72 + i * 3.12;
    addCard(slide, {
      x, y: 1.82, w: 2.78, h: 3.85,
      title: mode[0], body: mode[1], accent: mode[2], fill: mode[3],
      titleColor: C.white, bodyColor: "DDE3EA",
    });
  });
  addText(slide, "MORE DIRECT CONTROL", 0.86, 6.12, 1.85, 0.32, {
    fontSize: 11, bold: true, color: C.green2,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 2.55, y: 6.28, w: 7.95, h: 0,
    line: { color: "8C959F", width: 2, endArrowType: "triangle" },
  });
  addText(slide, "MORE INDEPENDENT", 10.72, 6.12, 1.75, 0.32, {
    fontSize: 11, bold: true, align: "right", color: C.purple2,
  });
}

// 6 - Copilot ecosystem
{
  const slide = addBaseSlide("The same Copilot account works across several tools", "Tools", true,
    "Introduce the tools only at a high level. Participants do not need every feature. The next slides show when each tool is useful.");
  slide.addImage({
    path: "assets/copilot-ecosystem-wide.png",
    x: 0.35, y: 1.18, w: 12.63, h: 5.65,
    altText: "GitHub Copilot hub connected to the Copilot App, command line, Visual Studio Code, Visual Studio, and other supported IDEs",
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.35, y: 1.18, w: 12.63, h: 5.65,
    fill: { color: C.ink, transparency: 82 },
    line: { color: C.ink, transparency: 100 },
  });

  const surfaces = [
    ["GitHub Copilot App", "Manage separate agent tasks", 5.0, 1.32, 3.32, 0.72, C.purple2, "assets/logos/github-copilot.svg"],
    ["Copilot CLI", "Work with Copilot in a terminal", 0.72, 3.0, 2.62, 0.82, C.cyan, "assets/logos/github-copilot.svg"],
    ["VS Code", "Suggestions, chat, and agents", 9.93, 3.0, 2.67, 0.82, C.green2, "assets/logos/vscode.svg"],
    ["Visual Studio", "Suggestions, chat, and agents", 0.82, 5.42, 3.02, 0.82, "E3B341", "assets/logos/visualstudio.svg"],
  ];
  surfaces.forEach(([title, body, x, y, w, h, accent, logo]) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w, h,
      rectRadius: 0.06,
      fill: { color: "0D1117", transparency: 8 },
      line: { color: accent, width: 1.2, transparency: 15 },
      shadow: { type: "outer", color: "000000", blur: 2, offset: 1, angle: 45, opacity: 0.28 },
    });
    slide.addImage({ path: logo, x: x + 0.16, y: y + 0.15, w: 0.42, h: 0.42, altText: `${title} logo` });
    addText(slide, title, x + 0.72, y + 0.1, w - 0.84, 0.28, {
      fontSize: 14, bold: true, color: C.white,
    });
    addText(slide, body, x + 0.72, y + 0.39, w - 0.84, 0.24, {
      fontSize: 10.5, color: "B1BAC4",
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 9.2, y: 5.2, w: 3.38, h: 1.26,
    rectRadius: 0.06,
    fill: { color: "0D1117", transparency: 8 },
    line: { color: "58A6FF", width: 1.2, transparency: 15 },
    shadow: { type: "outer", color: "000000", blur: 2, offset: 1, angle: 45, opacity: 0.28 },
  });
  addText(slide, "Other supported IDEs", 9.45, 5.31, 2.9, 0.28, {
    fontSize: 14, bold: true, align: "center", color: C.white,
  });
  [
    ["assets/logos/jetbrains.svg", "JetBrains"],
    ["assets/logos/eclipse.svg", "Eclipse"],
    ["assets/logos/xcode.svg", "Xcode"],
    ["assets/logos/neovim.svg", "NeoVim"],
  ].forEach(([logo, name], i) => {
    slide.addImage({
      path: logo,
      x: 9.53 + i * 0.72, y: 5.68, w: 0.42, h: 0.42,
      altText: `${name} logo`,
    });
    addText(slide, name, 9.37 + i * 0.72, 6.13, 0.74, 0.16, {
      fontSize: 8.5, bold: true, align: "center", color: "B1BAC4",
    });
  });

  addPill(slide, "ONE COPILOT", 5.65, 4.76, 2.02, C.purple2, true);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 4.42, y: 5.12, w: 4.48, h: 0.36,
    rectRadius: 0.04,
    fill: { color: "0D1117", transparency: 8 },
    line: { color: "0D1117", transparency: 100 },
  });
  addText(slide, "Shared account, allowed models, policies, and team guidance", 4.48, 5.15, 4.36, 0.3, {
    fontSize: 11, bold: true, align: "center", color: "D8B9FF",
  });
}
};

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
  const slide = addBaseSlide("Choose the simplest way to reuse guidance", "Team guidance", true,
    "Start with the option that needs the least setup. Define MCP as Model Context Protocol: a way for Copilot to connect to approved external tools or data. The list is not a maturity ranking.");
  const layers = [
    ["1", "INSTRUCTIONS", "every request needs the rule", "loaded automatically", C.green2, 0.82, 4.75],
    ["2", "PROMPT FILES", "the same task repeats", "shared request template", C.cyan, 3.16, 4.0],
    ["3", "SKILLS", "a workflow needs resources", "instructions + files + scripts", C.purple2, 5.5, 3.25],
    ["4", "CUSTOM AGENTS", "a named specialist helps", "role + tools + next steps", "FF7B72", 7.84, 2.5],
    ["5", "MCP", "an external system is needed", "Model Context Protocol", "E3B341", 10.18, 1.75],
  ];

  addPill(slide, "START SIMPLE", 0.82, 1.25, 1.4, C.green2, true);
  addText(slide, "Use more setup only when the task needs more reuse or another system.", 2.5, 1.26, 6.65, 0.28, {
    fontSize: 11.5, bold: true, align: "center", color: DARK_MUTED,
  });
  addPill(slide, "MORE SETUP + REACH", 10.32, 1.25, 2.26, C.purple2, true);

  layers.forEach((layer, i) => {
    const [, , , , accent, x, y] = layer;
    if (i < layers.length - 1) {
      const nextY = layers[i + 1][6];
      slide.addShape(pptx.ShapeType.line, {
        x: x + 2.0, y: y + 0.7, w: 0.17, h: 0,
        line: { color: accent, transparency: 25, width: 2.2 },
      });
      slide.addShape(pptx.ShapeType.line, {
        x: x + 2.17, y: nextY + 0.7, w: 0, h: 0.75,
        line: { color: accent, transparency: 25, width: 2.2 },
      });
      slide.addShape(pptx.ShapeType.line, {
        x: x + 2.17, y: nextY + 0.7, w: 0.17, h: 0,
        line: { color: layers[i + 1][4], transparency: 25, width: 2.2 },
      });
    }

    slide.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 2.0, h: 1.4,
      rectRadius: 0.08,
      fill: { color: DARK_SURFACE },
      line: { color: accent, transparency: 42, width: 1.2 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + 0.18, y: y + 0.18, w: 0.42, h: 0.42,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, layer[0], x + 0.18, y + 0.22, 0.42, 0.28, {
      fontSize: 9, bold: true, align: "center", color: C.white,
    });
    addText(slide, layer[1], x + 0.68, y + 0.17, 1.18, 0.42, {
      fontSize: layer[1].length > 10 ? 9.3 : 12.5,
      bold: true,
      color: C.white,
      valign: "mid",
    });
    addText(slide, "USE WHEN", x + 0.2, y + 0.72, 0.7, 0.18, {
      fontSize: 7.3, bold: true, color: accent, charSpacing: 0.4,
    });
    addText(slide, layer[2], x + 0.2, y + 0.91, 1.6, 0.22, {
      fontSize: 9.3, bold: true, color: "DDE3EA",
    });
    addText(slide, layer[3], x + 0.2, y + 1.14, 1.6, 0.18, {
      fontSize: 9.0, color: "C9D1D9",
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 2.36, y: 6.42, w: 8.62, h: 0.38,
    rectRadius: 0.05,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 62, width: 1 },
  });
  addText(slide, "THIS IS NOT A RANKING - STOP WHEN THE SIMPLEST OPTION MEETS THE NEED", 2.6, 6.48, 8.14, 0.22, {
    fontSize: 9.5, bold: true, align: "center", color: C.purple2, charSpacing: 0.45,
  });
}

{
  const slide = addBaseSlide("Six repository files provide different guidance", "Team guidance", false,
    "Do not ask participants to memorize every path. Teach them to choose a file by when Copilot should load it. Show the repository examples after explaining the trigger.");
  const files = [
    ["1", ".github/copilot-instructions.md", "ALWAYS", "shared engineering rules", C.purple2],
    ["2", ".github/instructions/*.instructions.md", "MATCH", "rules for matching files or tasks", C.cyan],
    ["3", ".github/prompts/*.prompt.md", "CHOOSE", "reusable request for one task", C.green2],
    ["4", ".github/skills/<name>/SKILL.md", "WHEN USEFUL", "workflow + supporting resources", "E3B341"],
    ["5", ".github/agents/<name>.agent.md", "CHOOSE", "specialist role + allowed tools", "FF7B72"],
    ["6", "AGENTS.md", "BY FOLDER", "agent guidance for one directory", C.purple2],
  ];

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.78, y: 1.28, w: 11.82, h: 5.5,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  addText(slide, "FILE", 2.1, 1.46, 4.1, 0.2, {
    fontSize: 9.5, bold: true, color: DARK_MUTED, charSpacing: 0.8,
  });
  addText(slide, "WHEN LOADED", 6.72, 1.46, 1.34, 0.2, {
    fontSize: 9.5, bold: true, align: "center", color: DARK_MUTED, charSpacing: 0.8,
  });
  addText(slide, "JOB", 8.45, 1.46, 3.52, 0.2, {
    fontSize: 9.5, bold: true, color: DARK_MUTED, charSpacing: 0.8,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 1.26, y: 2.12, w: 0, h: 3.75,
    line: { color: C.purple2, transparency: 52, width: 2 },
  });

  files.forEach(([number, path, trigger, job, accent], i) => {
    const y = 1.78 + i * 0.74;
    slide.addShape(pptx.ShapeType.line, {
      x: 1.26, y: y + 0.31, w: 0.2, h: 0,
      line: { color: accent, transparency: 24, width: 1.6 },
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.46, y, w: 10.66, h: 0.62,
      rectRadius: 0.05,
      fill: { color: i % 2 === 0 ? DARK_SURFACE_ALT : "1B2027" },
      line: { color: accent, transparency: 70, width: 0.9 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 1.64, y: y + 0.1, w: 0.4, h: 0.4,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, number, 1.64, y + 0.14, 0.4, 0.24, {
      fontSize: 8.7, bold: true, align: "center", color: C.white,
    });
    addText(slide, path, 2.18, y + 0.12, 4.14, 0.34, {
      fontFace: "Consolas", fontSize: path.length > 36 ? 11.1 : 12.2, bold: true, color: "E6EDF3",
    });
    addPill(slide, trigger, 6.68, y + 0.15, 1.42, accent, true);
    addText(slide, job, 8.46, y + 0.11, 3.3, 0.36, {
      fontSize: 11.5, bold: true, color: "DDE3EA",
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 2.7, y: 6.36, w: 7.94, h: 0.32,
    rectRadius: 0.05,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 62, width: 1 },
  });
  addText(slide, "CHOOSE THE FILE BY WHEN COPILOT SHOULD LOAD IT", 2.92, 6.41, 7.5, 0.2, {
    fontSize: 10.2, bold: true, align: "center", color: C.purple2, charSpacing: 0.35,
  });
}

{
  const slide = addBaseSlide("Copilot combines all guidance that applies", "Instructions", true,
    "Several instruction sources can apply at the same time. There is no general guaranteed order. Keep rules short and avoid contradictions. Demonstrate the discovered instruction set only if the selected product supports it.");
  const sources = [
    ["ORG", "organization guidance", "FF7B72"],
    ["USER", "personal instructions", C.green2],
    ["REPO", "copilot-instructions.md", C.purple2],
    ["PATH", "matching *.instructions.md", C.cyan],
    ["AGENT", "AGENTS.md / CLAUDE.md / GEMINI.md", "E3B341"],
  ];

  addText(slide, "GUIDANCE THAT APPLIES", 0.82, 1.28, 4.5, 0.22, {
    fontSize: 9, bold: true, color: DARK_MUTED, charSpacing: 0.8,
  });
  sources.forEach(([label, detail, accent], i) => {
    const y = 1.65 + i * 0.86;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.82, y, w: 4.55, h: 0.66,
      rectRadius: 0.06,
      fill: { color: DARK_SURFACE },
      line: { color: accent, transparency: 58, width: 1 },
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.02, y: y + 0.15, w: 0.82, h: 0.34,
      rectRadius: 0.06,
      fill: { color: accent, transparency: 12 },
      line: { color: accent, transparency: 18, width: 0.8 },
    });
    addText(slide, label, 1.08, y + 0.19, 0.7, 0.22, {
      fontSize: 9.2, bold: true, align: "center", color: C.white, charSpacing: 0.35,
    });
    addText(slide, detail, 2.04, y + 0.13, 2.98, 0.34, {
      fontFace: detail.includes(".md") || detail.includes("*") ? "Consolas" : "Aptos",
      fontSize: detail.length > 30 ? 10.6 : 11.8,
      bold: true, color: "DDE3EA",
    });
    slide.addShape(pptx.ShapeType.line, {
      x: 5.37, y: y + 0.33, w: 0.46, h: 0,
      line: { color: accent, transparency: 35, width: 1.8 },
    });
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 5.83, y: 1.98, w: 0, h: 3.44,
    line: { color: C.purple2, transparency: 35, width: 2.2 },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 5.83, y: 3.37, w: 0.35, h: 0,
    line: { color: C.purple2, transparency: 18, width: 2.4 },
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.18, y: 2.02, w: 2.55, h: 2.7,
    rectRadius: 0.1,
    fill: { color: "211633" },
    line: { color: C.purple2, width: 1.4 },
  });
  addPill(slide, "SELECT", 6.77, 2.3, 1.36, C.purple2, true);
  addText(slide, "GUIDANCE\nFOR THIS\nTASK", 6.5, 2.9, 1.9, 1.12, {
    fontFace: "Aptos Display", fontSize: 19, bold: true, align: "center", color: C.white,
  });
  addText(slide, "only applicable files", 6.52, 4.18, 1.86, 0.24, {
    fontSize: 9.3, bold: true, align: "center", color: C.purple2,
  });

  addFlowArrow(slide, 9.02, 3.11, 0.62, C.purple2);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 9.82, y: 1.72, w: 2.72, h: 3.3,
    rectRadius: 0.1,
    fill: { color: DARK_SURFACE },
    line: { color: C.cyan, transparency: 34, width: 1.3 },
  });
  addPill(slide, "COPILOT REQUEST", 10.4, 2.02, 1.56, C.cyan, true);
  addText(slide, "INSTRUCTIONS", 10.18, 2.65, 2.0, 0.28, {
    fontSize: 12.5, bold: true, align: "center", color: C.purple2,
  });
  addText(slide, "+", 10.88, 3.06, 0.6, 0.32, {
    fontSize: 18, bold: true, align: "center", color: DARK_MUTED,
  });
  addText(slide, "PROMPT + EXPLICIT CONTEXT", 10.1, 3.52, 2.16, 0.62, {
    fontSize: 12.5, bold: true, align: "center", color: C.cyan,
  });
  addText(slide, "surface support varies", 10.25, 4.49, 1.86, 0.22, {
    fontSize: 8.8, bold: true, align: "center", color: DARK_MUTED,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 6.08, w: 7.42, h: 0.56,
    rectRadius: 0.06,
    fill: { color: "32191B" },
    line: { color: "FF7B72", transparency: 45, width: 1 },
  });
  addText(slide, "NO GUARANTEED GENERAL ORDER", 1.08, 6.18, 2.55, 0.22, {
    fontSize: 10.7, bold: true, color: "FF7B72", charSpacing: 0.25,
  });
  addText(slide, "Keep rules short and consistent. Conflicting rules make results less reliable.", 3.72, 6.15, 4.12, 0.28, {
    fontSize: 11.1, bold: true, color: "DDE3EA",
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.5, y: 6.08, w: 4.02, h: 0.56,
    rectRadius: 0.06,
    fill: { color: "10263A" },
    line: { color: C.cyan, transparency: 50, width: 1 },
  });
  addText(slide, "CLI  /instructions", 8.78, 6.16, 1.55, 0.24, {
    fontFace: "Consolas", fontSize: 10.1, bold: true, color: C.cyan,
  });
  addText(slide, "inspect the discovered set", 10.42, 6.16, 1.78, 0.24, {
    fontSize: 9.8, bold: true, color: "DDE3EA",
  });
  slide.addNotes("Purpose\nExplain that several instruction files may apply at the same time.\n\nPlain-language definition\nApplicable guidance means the rules Copilot finds for this user, repository, path, agent, and task.\n\nPresenter focus\nThere is no general guaranteed order. Keep rules short, avoid contradictions, and use path-specific files only for matching work. Product support varies; in VS Code, custom instructions are not used for inline suggestions.\n\nOptional demonstration\nRun /instructions in Copilot CLI to show the files discovered for the current session.");
}

{
  const slide = addBaseSlide("Use /chronicle to improve how you work", "History", true,
    "Purpose\nShow how Copilot App and Copilot CLI can turn session history into practical improvements.\n\nPlain-language definition\nChronicle analyzes your past Copilot sessions. It can summarize work, identify usage patterns, explain token usage, search history, and suggest changes to .github/copilot-instructions.md.\n\nPresenter focus\nUse /chronicle tips to find workflow improvements. Use /chronicle cost tips to understand token spend. Use /chronicle improve to find repeated friction in the current repository and suggest instruction updates. Review every suggestion before applying it.\n\nOptional demonstration\nRun /chronicle without arguments to open the command picker, or run /chronicle tips directly.\n\nPrivacy\nSession history is local by default and can sync to the user's GitHub account when policy allows. Users query their own sessions.\n\nSource\nhttps://docs.github.com/en/copilot/concepts/agents/copilot-cli/chronicle");
  addSectionBand(slide, "Copilot App + Copilot CLI use your session history", C.purple2);
  addTerminal(slide,
    "/chronicle tips\n/chronicle cost tips\n/chronicle improve\n/chronicle standup last 3 days\n/chronicle search authentication",
    0.82, 1.84, 3.62, 4.36, "RUN");

  const uses = [
    ["LEARN", "Find usage patterns and Copilot features you may be missing.", C.purple2],
    ["REDUCE", "See token-spend patterns and ways to lower repeated work.", C.cyan],
    ["IMPROVE", "Use repeated friction to suggest updates to\n.github/copilot-instructions.md.", C.green2],
    ["RECALL", "Create standups or search past sessions for an exact topic.", "E3B341"],
  ];
  uses.forEach(([title, body, accent], i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    addCard(slide, {
      x: 4.78 + col * 3.92,
      y: 1.84 + row * 2.18,
      w: 3.58,
      h: 1.88,
      title,
      body,
      accent,
      fill: DARK_SURFACE,
      titleColor: C.white,
      bodyColor: "DDE3EA",
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 4.78, y: 6.2, w: 7.5, h: 0.48,
    rectRadius: 0.06,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 48, width: 1 },
  });
  addText(slide, "REVIEW SUGGESTIONS BEFORE APPLYING THEM TO YOUR REPOSITORY", 5.02, 6.31, 7.02, 0.25, {
    fontSize: 11.5, bold: true, align: "center", color: C.white,
  });
}

{
  const slide = addBaseSlide("A Skill packages reusable instructions and resources", "Skills", false,
    "Define a Skill as a folder with SKILL.md and optional files or scripts. Copilot loads it when the description matches the task. Review downloaded Skills before allowing commands.");
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 1.3, w: 5.42, h: 5.42,
    rectRadius: 0.08, fill: { color: C.ink2 }, line: { color: "30363D", width: 1 },
  });
  addPill(slide, "SKILL DIRECTORY", 1.12, 1.6, 1.72, C.purple2, true);
  addText(slide, "release-notes/", 1.12, 2.08, 2.4, 0.35, {
    fontFace: "Consolas", fontSize: 16, bold: true, color: C.white,
  });
  addText(slide, "+-- SKILL.md", 1.3, 2.47, 2.2, 0.28, {
    fontFace: "Consolas", fontSize: 13.4, bold: true, color: C.purple2,
  });
  addText(slide, "+-- templates/", 1.3, 2.77, 2.2, 0.28, {
    fontFace: "Consolas", fontSize: 13.4, color: "DDE3EA",
  });
  addText(slide, "\\-- scripts/", 1.3, 3.07, 2.2, 0.28, {
    fontFace: "Consolas", fontSize: 13.4, color: "DDE3EA",
  });

  const manifest = [
    ["name", "release-notes", "identity", C.purple2],
    ["description", "Draft verified release notes", "when to load", C.cyan],
    ["allowed-tools", "shell", "optional permission", "E3B341"],
  ];
  manifest.forEach(([key, value, meaning, accent], i) => {
    const y = 3.55 + i * 0.67;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 1.12, y, w: 4.78, h: 0.56,
      rectRadius: 0.05,
      fill: { color: DARK_SURFACE_ALT },
      line: { color: accent, transparency: 66, width: 0.9 },
    });
    addText(slide, key, 1.3, y + 0.1, 1.02, 0.28, {
      fontFace: "Consolas", fontSize: 10.8, bold: true, color: accent,
    });
    addText(slide, value, 2.4, y + 0.09, 2.1, 0.3, {
      fontFace: "Consolas", fontSize: value.length > 20 ? 9.8 : 10.8, color: "E6EDF3",
    });
    addText(slide, meaning, 4.55, y + 0.1, 1.15, 0.28, {
      fontSize: 8.9, bold: true, align: "right", color: DARK_MUTED,
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.12, y: 5.7, w: 4.78, h: 0.68,
    rectRadius: 0.05,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 58, width: 1 },
  });
  addText(slide, "BODY", 1.3, 5.83, 0.68, 0.22, {
    fontSize: 9, bold: true, color: C.purple2, charSpacing: 0.5,
  });
  addText(slide, "workflow + examples + verification + stop rule", 2.05, 5.8, 3.55, 0.28, {
    fontSize: 9.7, bold: true, color: "DDE3EA",
  });

  addText(slide, "RUNTIME", 6.7, 1.38, 2.0, 0.22, {
    fontSize: 9, bold: true, color: DARK_MUTED, charSpacing: 0.8,
  });
  const lifecycle = [
    ["1", "FIND", "description matches the task", C.purple2],
    ["2", "LOAD", "SKILL.md enters context", C.cyan],
    ["3", "USE", "resources + scripts become available", C.green2],
    ["4", "CHECK", "follow the result and stop rules", "E3B341"],
  ];
  slide.addShape(pptx.ShapeType.line, {
    x: 7.04, y: 2.02, w: 0, h: 3.63,
    line: { color: C.purple2, transparency: 46, width: 2.2 },
  });
  lifecycle.forEach(([number, label, detail, accent], i) => {
    const y = 1.72 + i * 1.18;
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 6.75, y, w: 0.58, h: 0.58,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, number, 6.75, y + 0.1, 0.58, 0.3, {
      fontSize: 11, bold: true, align: "center", color: C.white,
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 7.58, y: y - 0.08, w: 4.75, h: 0.74,
      rectRadius: 0.06,
      fill: { color: DARK_SURFACE },
      line: { color: accent, transparency: 58, width: 1 },
    });
    addText(slide, label, 7.86, y + 0.04, 1.18, 0.25, {
      fontSize: 12, bold: true, color: accent, charSpacing: 0.35,
    });
    addText(slide, detail, 9.08, y + 0.01, 2.92, 0.31, {
      fontSize: 11.3, bold: true, color: "DDE3EA",
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.75, y: 6.32, w: 5.58, h: 0.38,
    rectRadius: 0.05,
    fill: { color: "32191B" },
    line: { color: "FF7B72", transparency: 48, width: 1 },
  });
  addText(slide, "REVIEW A SKILL BEFORE ALLOWING TERMINAL COMMANDS", 7.02, 6.39, 5.04, 0.21, {
    fontSize: 9.1, bold: true, align: "center", color: "FF7B72", charSpacing: 0.35,
  });
  slide.addNotes("Purpose\nShow the minimum parts of a Skill without requiring participants to memorize metadata.\n\nPlain-language definition\nA Skill is a folder with SKILL.md and optional resources such as scripts, templates, or examples.\n\nPresenter focus\nName and description tell Copilot what the Skill is and when it is relevant. allowed-tools is optional and can approve listed tools without another prompt. It is not the same as a custom agent tool list.\n\nSafety point\nReview any downloaded Skill before allowing terminal commands.");
}

{
  const slide = addBaseSlide("The same Skill format works in several Copilot tools", "Skills", true,
    "The Skill folder can be reused, but installation, discovery, manual commands, and user interface vary by product and version. Present the products as examples, not a promise of identical behavior.");
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.78, y: 1.32, w: 4.1, h: 5.3,
    rectRadius: 0.1,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 34, width: 1.4 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.08, y: 1.12, w: 1.62, h: 0.5,
    rectRadius: 0.06,
    fill: { color: C.purple2 },
    line: { color: C.purple2 },
  });
  addText(slide, "SKILL PACKAGE", 1.18, 1.23, 1.42, 0.24, {
    fontSize: 9.2, bold: true, align: "center", color: C.white, charSpacing: 0.55,
  });
  addText(slide, "release-notes/", 1.18, 1.92, 2.7, 0.34, {
    fontFace: "Consolas", fontSize: 18, bold: true, color: C.white,
  });
  addText(slide, "+-- SKILL.md", 1.42, 2.48, 2.8, 0.3, {
    fontFace: "Consolas", fontSize: 14, bold: true, color: C.purple2,
  });
  addText(slide, "+-- scripts/", 1.42, 2.88, 2.8, 0.3, {
    fontFace: "Consolas", fontSize: 14, color: C.cyan,
  });
  addText(slide, "\\-- resources/", 1.42, 3.28, 2.8, 0.3, {
    fontFace: "Consolas", fontSize: 14, color: C.green2,
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.15, y: 4.0, w: 3.36, h: 1.35,
    rectRadius: 0.07,
    fill: { color: DARK_SURFACE },
    line: { color: C.purple2, transparency: 56, width: 1 },
  });
  addText(slide, "LOADED WHEN RELEVANT", 1.43, 4.27, 2.8, 0.25, {
    fontSize: 10.7, bold: true, align: "center", color: C.purple2, charSpacing: 0.5,
  });
  addText(slide, "instructions and files load only for a matching task", 1.4, 4.7, 2.86, 0.32, {
    fontSize: 11, bold: true, align: "center", color: "DDE3EA",
  });
  addPill(slide, "OPEN STANDARD", 1.82, 5.72, 1.9, C.green2, true);

  slide.addShape(pptx.ShapeType.line, {
    x: 4.88, y: 3.97, w: 0.58, h: 0,
    line: { color: C.purple2, width: 2.4, transparency: 15 },
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 5.46, y: 1.76, w: 0, h: 4.05,
    line: { color: C.purple2, width: 2.2, transparency: 38 },
  });

  const runtimes = [
    ["COPILOT APP", "agent sessions", "assets/logos/github-copilot.svg", C.purple2],
    ["COPILOT CLI", "automatic or /skill-name", "assets/logos/github-copilot.svg", C.cyan],
    ["VS CODE", "agent mode", "assets/logos/vscode.svg", C.green2],
    ["VISUAL STUDIO", "agent mode", "assets/logos/visualstudio.svg", "E3B341"],
    ["GITHUB.COM", "cloud agent + code review", "assets/logos/github.svg", "FF7B72"],
  ];
  runtimes.forEach(([name, use, logo, accent], i) => {
    const y = 1.38 + i * 1.02;
    slide.addShape(pptx.ShapeType.line, {
      x: 5.46, y: y + 0.38, w: 0.5, h: 0,
      line: { color: accent, width: 1.6, transparency: 28 },
    });
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 5.96, y, w: 6.38, h: 0.76,
      rectRadius: 0.06,
      fill: { color: i % 2 === 0 ? DARK_SURFACE_ALT : DARK_SURFACE },
      line: { color: accent, transparency: 58, width: 1 },
    });
    slide.addImage({
      path: logo, x: 6.18, y: y + 0.17, w: 0.42, h: 0.42,
      altText: `${name} logo`,
    });
    addText(slide, name, 6.82, y + 0.15, 2.38, 0.32, {
      fontFace: "Aptos Display", fontSize: 13.4, bold: true, color: C.white,
    });
    addPill(slide, use.toUpperCase(), 9.46, y + 0.21, 2.45, accent, true);
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 5.96, y: 6.52, w: 6.38, h: 0.28,
    rectRadius: 0.04,
    fill: { color: "10263A" },
    line: { color: C.cyan, transparency: 62, width: 1 },
  });
  addText(slide, "REUSABLE FORMAT - INSTALLATION AND UI STILL VARY BY PRODUCT", 6.22, 6.56, 5.86, 0.18, {
    fontSize: 9.8, bold: true, align: "center", color: C.cyan, charSpacing: 0.25,
  });
  slide.addNotes("Purpose\nShow that one Skill folder can be reused across supported Copilot products.\n\nPresenter focus\nThe package format can travel, but installation, discovery, manual commands, and the user interface vary by product and version. Demonstrate only products available to the audience.\n\nTransition\nMove from reusable guidance to the Read, Plan, Change workflow used in the next two exercises.");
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
addExerciseStart(exercises[3]);
addExerciseDebrief(exercises[3]);
};

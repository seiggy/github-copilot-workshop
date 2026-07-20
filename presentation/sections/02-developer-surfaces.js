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
  const slide = addBaseSlide("Copilot App: manage several tasks in one place", "Copilot App", false,
    "Use this slide only if participants have access to the Copilot App. Define a session as one separate conversation and workspace for one task.");
  slide.addShape(pptx.ShapeType.rect, {
    x: 6.04, y: 1.42, w: 6.8, h: 4.92,
    fill: { color: "090C10" },
    line: { color: C.purple2, width: 1.2, transparency: 20 },
    shadow: { type: "outer", color: "000000", blur: 3, offset: 1, angle: 45, opacity: 0.3 },
  });
  slide.addImage({
    path: "assets/copilot-app-gui.png",
    x: 6.18, y: 1.56, w: 6.52, h: 3.545,
    altText: "Actual GitHub Copilot App workspace showing sessions, an active conversation, a PowerPoint canvas, speaker notes, and a terminal panel",
  });
  addText(slide, "LIVE WORKSPACE", 6.3, 5.83, 1.9, 0.28, {
    fontSize: 9, bold: true, color: C.purple2,
  });
  addText(slide, "SESSIONS  →  CANVASES  →  AUTOMATIONS", 8.24, 5.83, 4.34, 0.28, {
    fontSize: 9, bold: true, align: "right", color: "B1BAC4",
  });
  addText(slide, "One app. Three common uses.", 0.82, 1.45, 4.95, 0.5, {
    fontSize: 25, bold: true, color: C.white,
  });
  [
    ["SESSIONS", "Keep each task in a separate conversation and workspace.", C.purple2],
    ["CANVASES", "Work together in visible panels for plans, files, or terminals.", C.cyan],
    ["AUTOMATIONS", "Repeat a saved task now or on a schedule.", C.green2],
  ].forEach(([title, body, accent], i) => {
    const y = 2.28 + i * 1.12;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.82, y, w: 5.0, h: 0.86,
      rectRadius: 0.06,
      fill: { color: "161B22" },
      line: { color: "30363D", width: 1 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 1.08, y: y + 0.25, w: 0.28, h: 0.28,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, title, 1.58, y + 0.12, 1.46, 0.26, {
      fontSize: 13, bold: true, color: accent,
    });
    addText(slide, body, 1.58, y + 0.41, 3.92, 0.24, {
      fontSize: 12, color: "DDE3EA",
    });
  });
  addText(slide, "Start  →  guide  →  review  →  repeat", 1.12, 5.92, 4.42, 0.34, {
    fontSize: 15, bold: true, align: "center", color: "D8B9FF",
  });
}

{
  const slide = addBaseSlide("Copilot CLI: work with Copilot in a terminal", "CLI", true,
    "CLI means command-line interface. Show that the transcript records files read, tools run, and results. Explain commands only if participants use the CLI.");
  addText(slide, "See every step in the terminal.", 0.82, 1.42, 3.46, 0.5, {
    fontSize: 23, bold: true, color: C.white,
  });
  const patterns = [
    ["GUIDE THE WORK", "Ask questions, review a plan, or allow a small change.", C.purple2],
    ["SEE THE TOOLS", "File reads, searches, commands, and results stay visible.", C.cyan],
    ["LIMIT USAGE", "See AI Credits used and set a limit for the session.", C.green2],
  ];
  patterns.forEach(([title, body, accent], i) => {
    const y = 2.25 + i * 1.1;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.82, y, w: 3.58, h: 0.84,
      rectRadius: 0.06,
      fill: { color: "161B22" },
      line: { color: "30363D", width: 1 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 1.06, y: y + 0.25, w: 0.28, h: 0.28,
      fill: { color: accent }, line: { color: accent },
    });
    addText(slide, title, 1.56, y + 0.11, 2.54, 0.25, {
      fontSize: 12.5, bold: true, color: accent,
    });
    addText(slide, body, 1.56, y + 0.4, 2.58, 0.24, {
      fontSize: 10.5, color: "DDE3EA",
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 5.74, w: 3.58, h: 0.7,
    rectRadius: 0.05,
    fill: { color: "10263A" },
    line: { color: C.cyan, width: 1.1, transparency: 15 },
  });
  addText(slide, "ONE-SHOT   copilot -p \"...\"", 1.05, 5.84, 3.12, 0.24, {
    fontFace: "Consolas", fontSize: 9.5, bold: true, align: "center", color: C.cyan,
  });
  addText(slide, "CAP   /limits set max-ai-credits 100", 1.05, 6.12, 3.12, 0.24, {
    fontFace: "Consolas", fontSize: 9.5, bold: true, align: "center", color: C.cyan,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 4.72, y: 1.42, w: 7.82, h: 4.92,
    rectRadius: 0.08,
    fill: { color: "090C10" },
    line: { color: C.purple2, width: 1.2, transparency: 20 },
    shadow: { type: "outer", color: "000000", blur: 3, offset: 1, angle: 45, opacity: 0.3 },
  });
  slide.addImage({
    path: "assets/copilot-cli-streamer.png",
    x: 4.86, y: 1.56, w: 7.54, h: 4.24,
    altText: "GitHub Copilot CLI session showing a repository question, files read, searches, an evidence-based answer, selected model, available context, and AI Credits used",
  });
  addText(slide, "LIVE SESSION", 4.98, 5.94, 3.0, 0.24, {
    fontSize: 10, bold: true, color: C.purple2,
  });
  addText(slide, "Request → tools → evidence-based answer → AI Credits used", 8.18, 5.9, 4.04, 0.3, {
    fontSize: 11, bold: true, align: "right", color: "B1BAC4",
  });
}

{
  const slide = addBaseSlide("Choose the IDE that matches your project", "IDEs", false,
    "IDE means integrated development environment. Do not present one product as better. Show the different project context each product can provide to Copilot.");
  const columns = [
    {
      x: 0.72,
      logo: "assets/logos/vscode.svg",
      title: "VS CODE",
      accent: C.cyan,
      cards: [
        ["MANY LANGUAGES", "Strong support for projects that use several languages and tools."],
        ["EXTENSIONS", "Add language, cloud, and workflow support as your project needs it."],
      ],
      fit: "BEST WHEN THE TOOLCHAIN VARIES",
      fitBody: "Use VS Code when flexibility across languages and extensions matters.",
    },
    {
      x: 6.82,
      logo: "assets/logos/visualstudio.svg",
      title: "VISUAL STUDIO 2026",
      accent: C.purple2,
      cards: [
        [".NET AND C++ CONTEXT", "Copilot can use solution, project, build, and framework information."],
        ["BUILT-IN ENGINEERING TOOLS", "Use debugger, profiler, tests, Git changes, and modernization help."],
      ],
      fit: "BEST WHEN IDE CONTEXT MATTERS",
      fitBody: "Use Visual Studio when deep .NET or C++ project context helps the task.",
    },
  ];
  columns.forEach((column) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: column.x, y: 1.3, w: 5.79, h: 5.25,
      rectRadius: 0.08,
      fill: { color: "161B22" },
      line: { color: column.accent, width: 1.2, transparency: 20 },
    });
    slide.addImage({
      path: column.logo,
      x: column.x + 0.38, y: 1.65, w: 0.62, h: 0.62,
      altText: `${column.title} logo`,
    });
    addText(slide, column.title, column.x + 1.22, 1.66, 4.05, 0.46, {
      fontSize: 21, bold: true, color: column.accent,
    });
    column.cards.forEach(([title, body], i) => {
      const y = 2.55 + i * 1.38;
      slide.addShape(pptx.ShapeType.roundRect, {
        x: column.x + 0.36, y, w: 5.07, h: 1.08,
        rectRadius: 0.06,
        fill: { color: "0D1117" },
        line: { color: "30363D", width: 1 },
      });
      addText(slide, title, column.x + 0.68, y + 0.14, 4.43, 0.28, {
        fontSize: 13, bold: true, color: column.accent,
      });
      addText(slide, body, column.x + 0.68, y + 0.48, 4.43, 0.36, {
        fontSize: 11.5, color: "DDE3EA", valign: "top",
      });
    });
    addText(slide, column.fit, column.x + 0.44, 5.48, 4.91, 0.28, {
      fontSize: 12, bold: true, align: "center", color: column.accent,
    });
    addText(slide, column.fitBody, column.x + 0.54, 5.82, 4.71, 0.38, {
      fontSize: 11, align: "center", color: "B1BAC4",
    });
  });
}

{
  const slide = addBaseSlide("Use the VS Code Agents window to manage agent work", "Agents", true,
    "Introduce the Agents window as another Copilot tool. Keep this overview short, then return to the controls before Exercise 6.");
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 1.3, w: 8.86, h: 5.35,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: C.cyan, transparency: 45, width: 1.2 },
  });
  slide.addImage({
    path: "assets/agents-window-ui-annotated.png",
    x: 0.84, y: 1.42, w: 8.62, h: 5.11,
    altText: "Official annotated VS Code Agents window showing sessions, customizations, chat, and changes",
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 9.82, y: 1.3, w: 2.79, h: 5.35,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: DARK_BORDER, width: 1 },
  });
  addPill(slide, "WHY USE IT", 10.08, 1.64, 1.28, C.purple2, true);
  [
    ["START", "Create a task in a project", C.cyan],
    ["WATCH", "See running and completed work", C.purple2],
    ["REVIEW", "Inspect changes and add feedback", C.green2],
  ].forEach(([title, body, accent], i) => {
    const y = 2.32 + i * 1.08;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 10.08, y, w: 2.27, h: 0.84,
      rectRadius: 0.05,
      fill: { color: "0D1117" },
      line: { color: accent, transparency: 48, width: 1 },
    });
    addText(slide, title, 10.28, y + 0.11, 1.87, 0.22, {
      fontSize: 10.5, bold: true, color: accent, charSpacing: 0.35,
    });
    addText(slide, body, 10.28, y + 0.41, 1.87, 0.22, {
      fontSize: 9.7, color: C.white,
    });
  });
  addText(slide, "OPEN  •  Chat: Open Agents Window  •  code --agents  •  insiders.vscode.dev/agents", 9.98, 6.02, 2.48, 0.4, {
    fontFace: "Consolas", fontSize: 8.6, bold: true, align: "center", color: C.cyan,
  });
  slide.addNotes("Purpose\nIntroduce the Agents window as another place to use Copilot.\n\nPresenter focus\nShow where agent tasks appear and where developers review changed files. Do not tour every control yet.\n\nTransition\nMove from tool overviews to choosing models. Return to this window before Exercise 6.");
}
};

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
// 23 - Enforce quality with a hook (concept + image)
{
  const slide = addBaseSlide("Enforce AI output quality with a hook", "Hooks", true,
    "Purpose\nExplain what a hook is and why it makes quality automatic.\n\nPresenter focus\nA hook is a command Copilot runs on its own when a lifecycle event happens. You define it once in a JSON file in .github/hooks. The agentStop event fires when Copilot finishes a turn, and its result can block the turn to force a fix. In the picture, clean work flows through the gate while flawed work is sent back. So a quality gate runs every time, and nobody has to remember it.\n\nTransition\nNext, the shared contract every hook follows.");
  addSectionBand(slide, "A hook is a quality gate Copilot runs by itself every time it finishes", C.purple2);
  slide.addImage({
    path: "assets/hook-quality-gate.png",
    x: 6.9, y: 1.95, w: 5.7, h: 3.8,
    altText: "Code flows toward an automated checkpoint guarded by a shield; clean output passes through to the right while flawed output loops back for a fix",
  });
  addText(slide, "Clean work flows through the gate. Flawed work loops back for a fix.", 6.9, 5.86, 5.7, 0.5, {
    fontSize: 11, italic: true, color: "B1BAC4", align: "center",
  });
  [
    ["1", "What a hook is", "A command Copilot runs by itself when an event happens. You define it once as JSON in .github/hooks, so it covers every task.", C.purple2, 1.95],
    ["2", "Why automate it", "The check runs every time, so nothing depends on memory. A style slip or a broken test shows up at once, before review.", C.cyan, 3.36],
    ["3", "The event you use", "agentStop fires when Copilot finishes a turn. Its result can block the turn, sending the work back for a fix.", C.green2, 4.77],
  ].forEach(([index, title, body, accent, y]) => {
    addCard(slide, { x: 0.72, y, w: 5.9, h: 1.3, title, body, accent, index });
  });
}

// 24 - How a hook exchanges data (I/O flow)
{
  const slide = addBaseSlide("How a hook reads an event and answers back", "Hook I/O", true,
    "Purpose\nExplain the shared contract every hook follows before walking through the events.\n\nPresenter focus\nEvery hook works the same way. Copilot sends it the event as a JSON payload: on stdin for a command hook, or as the POST body for an HTTP hook. The hook does its work, then returns one JSON decision object. That decision is the only thing Copilot reads back. Here agentStop returns block with a reason, which forces another turn to fix the formatting. Point people to the official hooks reference before they trust any generated hook.\n\nTransition\nNow see where every event fires across a session.");
  addSectionBand(slide, "One contract: Copilot sends the event in, your hook returns one decision", C.purple2);
  addText(slide, "IN  ·  the event payload", 0.72, 1.95, 5.15, 0.3, { fontSize: 12, bold: true, color: C.purple2 });
  addTerminal(slide, "{\n  \"event\": \"agentStop\",\n  \"sessionId\": \"a1b2c3\",\n  \"stopReason\": \"end_turn\",\n  \"transcriptPath\": \"...\"\n}", 0.72, 2.32, 5.15, 3.3, "STDIN");
  addFlowArrow(slide, 6.06, 3.75, 1.2, C.cyan);
  addText(slide, "OUT  ·  one decision", 7.45, 1.95, 5.15, 0.3, { fontSize: 12, bold: true, color: C.green2 });
  addTerminal(slide, "{\n  \"decision\": \"block\",\n  \"reason\": \"Run dotnet\n    format: 3 files\n    need formatting.\"\n}", 7.45, 2.32, 5.15, 3.3, "STDOUT");
  addText(slide, "Defined once in .github/hooks/*.json — a version and a map of events to commands, applied to every task in the repo.", 0.72, 6.0, 11.9, 0.6, {
    fontSize: 12.5, color: "B1BAC4", align: "center",
  });
}

// 25 - The hook lifecycle map (image)
{
  const slide = addBaseSlide("Where each hook fires across a session", "Hook events", true,
    "Purpose\nGive people a mental map of the whole lifecycle before the detail table.\n\nPresenter focus\nRead the rail left to right. A session opens (sessionStart) and each prompt is submitted; then for every tool the agent runs, preToolUse and postToolUse wrap the call, looping as many times as needed; finally the turn ends at agentStop and the session closes at sessionEnd. The events group into three phases: framing the session, guarding each tool call, and controlling the turn. The next slide lists each event with its common job.\n\nTransition\nHere is each event and what teams use it for.");
  addSectionBand(slide, "Events fire in three phases: frame the session, guard each tool, control the turn", C.purple2);
  slide.addImage({
    path: "assets/hook-lifecycle-rail.png",
    x: 0.72, y: 1.78, w: 11.9, h: 3.4,
    altText: "A horizontal session timeline: a start node on the left, prompt and code nodes, then tool-call nodes with loop branches arcing above, ending in check and finish nodes on the right, colored purple through blue to green",
  });
  [
    ["Frame the session", "sessionStart, userPromptSubmitted, sessionEnd", C.purple2, 0.72],
    ["Guard each tool call", "preToolUse, postToolUse, postToolUseFailure", C.cyan, 4.68],
    ["Control the turn", "agentStop, subagentStop", C.green2, 8.64],
  ].forEach(([title, body, accent, x]) => {
    addCard(slide, { x, y: 5.33, w: 3.76, h: 1.28, title, body, accent });
  });
}

// 26 - Hook event reference matrix
{
  const slide = addBaseSlide("Each hook event and the job it does", "Hook reference", true,
    "Purpose\nGive a single reference of the events and their common jobs, so nobody guesses.\n\nPresenter focus\nThese are the events you will reach for most. sessionStart seeds standards. userPromptSubmitted is an audit point; its output is not acted on. preToolUse can deny a risky command. postToolUse and postToolUseFailure check or recover from a tool. agentStop is the one this exercise wires: run a formatter or tests, then block to force a fix. subagentStop applies the same guard to delegated work, and sessionEnd cleans up. Notification-only events such as preCompact can observe but cannot change the turn. Always confirm behavior against the official hooks reference.\n\nTransition\nNow choose the command agentStop runs: a linter.");
  addSectionBand(slide, "Reach-for-most events and their common jobs — agentStop is the one you build", C.purple2);
  const rows = [
    ["sessionStart", "A session opens", "Inject standards and repo facts", C.purple2],
    ["userPromptSubmitted", "A prompt is sent", "Log prompts for an audit trail", C.purple2],
    ["preToolUse", "Before a tool runs", "Deny risky commands or writes", C.cyan],
    ["postToolUse", "A tool succeeds", "Check or reformat the result", C.cyan],
    ["postToolUseFailure", "A tool errors", "Return recovery guidance", C.cyan],
    ["agentStop", "The main agent finishes a turn", "Run a formatter or tests, block to fix", C.green2],
    ["subagentStop", "A sub-agent finishes", "Guard delegated work the same way", C.green2],
    ["sessionEnd", "The session closes", "Clean up or record a usage summary", C.green2],
  ];
  const tx = 0.72, ty = 1.95, rowH = 0.5;
  const cols = [[tx + 0.2, 2.85], [tx + 3.1, 3.5], [tx + 6.75, 5.0]];
  slide.addShape(pptx.ShapeType.rect, { x: tx, y: ty, w: 11.9, h: 0.44, fill: { color: C.ink2 }, line: { color: DARK_BORDER, width: 1 } });
  [["EVENT", 0], ["FIRES WHEN", 1], ["COMMON USE", 2]].forEach(([label, i]) => {
    addText(slide, label, cols[i][0], ty + 0.05, cols[i][1], 0.34, { fontSize: 10.5, bold: true, color: "8B949E", charSpacing: 1 });
  });
  rows.forEach((r, i) => {
    const ry = ty + 0.44 + i * rowH;
    const isHi = r[0] === "agentStop";
    slide.addShape(pptx.ShapeType.rect, {
      x: tx, y: ry, w: 11.9, h: rowH,
      fill: { color: isHi ? "132B1B" : i % 2 ? "10161D" : DARK_SURFACE },
      line: { color: DARK_BORDER, width: 0.5 },
    });
    slide.addShape(pptx.ShapeType.rect, { x: tx, y: ry, w: 0.06, h: rowH, fill: { color: r[3] }, line: { color: r[3] } });
    addText(slide, r[0], cols[0][0], ry, cols[0][1], rowH, { fontFace: "Consolas", fontSize: 11.5, bold: true, color: r[3], valign: "mid" });
    addText(slide, r[1], cols[1][0], ry, cols[1][1], rowH, { fontSize: 11.5, color: "C9D1D9", valign: "mid" });
    addText(slide, r[2], cols[2][0], ry, cols[2][1], rowH, { fontSize: 11.5, color: "C9D1D9", valign: "mid" });
  });
  addText(slide, "Output is not acted on for userPromptSubmitted and sessionEnd. Confirm every event's behavior in the official hooks reference before you trust a generated hook.", tx, ty + 0.44 + rows.length * rowH + 0.06, 11.9, 0.4, { fontSize: 9.5, italic: true, color: "8B949E" });
}

// 27 - Wire agentStop to a linter (two lanes)
{
  const slide = addBaseSlide("Let a linter judge the style, not a person", "Code style", true,
    "Purpose\nShow the concrete command the agentStop hook runs, and how it stays objective.\n\nPresenter focus\nA linter reads a config file and decides if the code matches the rules, so correct style is objective and repeatable. The .NET lane uses dotnet format with the rules in .editorconfig. The Python lane uses ruff with the rules in ruff.toml. Copy the config from docs, then point the agentStop hook at the check command. The check exits non-zero when a file is off, and that failure is what the hook reports back as block.\n\nTransition\nIn the exercise you wire this check to agentStop for your lane.");
  addSectionBand(slide, "agentStop runs a linter, so correct style is judged by a rule file, not a reviewer", C.green2);
  addText(slide, ".NET lane", 0.72, 1.9, 5.15, 0.3, { fontSize: 13, bold: true, color: C.purple2 });
  addTerminal(slide, "# rules live in .editorconfig\ndotnet format ExpensePolicy.slnx \\\n  --verify-no-changes", 0.72, 2.26, 5.15, 1.95, "DOTNET");
  addText(slide, "Python lane", 7.45, 1.9, 5.15, 0.3, { fontSize: 13, bold: true, color: C.cyan });
  addTerminal(slide, "# rules live in ruff.toml\nuv run ruff check .\nuv run ruff format --check .", 7.45, 2.26, 5.15, 1.95, "PYTHON");
  [
    ["1", "Copy the config", "Copy .editorconfig or ruff.toml from docs into your lane. The rules are decided for you, not invented.", C.purple2, 0.72],
    ["2", "Run the check", "The linter exits non-zero when any file breaks a rule, so the pass or fail result is objective.", C.cyan, 4.68],
    ["3", "Block on failure", "The agentStop hook returns block with the linter output, forcing a fix before the work lands.", C.green2, 8.64],
  ].forEach(([index, title, body, accent, x]) => {
    addCard(slide, { x, y: 4.53, w: 3.76, h: 2.04, title, body, accent, index });
  });
}

addExerciseStart(exercises[6]);
addExerciseDebrief(exercises[6]);

// 25 - Architecture diagram
{
  const slide = addBaseSlide("Turn the real code into a diagram a reviewer can read", "Architecture", false,
    "The Architecture Blueprint Generator Skill reads the actual files and returns a diagram with a short written summary. Point it at one lane, then confirm every part against the source.");
  addSectionBand(slide, "The installed Skill reads real files, so the diagram reflects the code you verify", C.purple);
  addThreeCards(slide, [
    {
      index: "1",
      title: "Point it at your code",
      body: "Name the lane and the files: the evaluator and spec/expense-policy.md. A small scope keeps the diagram readable.",
      accent: C.purple,
    },
    {
      index: "2",
      title: "Read the blueprint",
      body: "The Skill returns a diagram of the real components and decision branches, plus a plain-language summary of how a claim flows through.",
      accent: C.cyan,
    },
    {
      index: "3",
      title: "Verify every part",
      body: "Trust nothing by default. Check that each component and branch points to a real file or line before you share it.",
      accent: C.green,
    },
  ], 1.9, 4.4);
}

addExerciseStart(exercises[7]);
addExerciseDebrief(exercises[7]);

};

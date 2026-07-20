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
// 28 - Commitments
{
  const slide = addBaseSlide("Leave with three engineering habits", "Your next step", false,
    "Give participants time to write one practical action for their next real task. Keep the focus on habits engineers can use without waiting for a leadership program.");
  const commitments = [
    ["01", "DEFAULT CHOICE", "Task-to-tool rule", "When to use Ask, Plan, or Agent\nWhen to change models", "OWNER: YOU", C.purple2, "211633"],
    ["02", "CLEAR REQUEST", "Saved request pattern", "Goal • scope • expected behavior\nResult • check", "OWNER: TEAM", C.cyan, "10263A"],
    ["03", "REVIEW HABIT", "Evidence checklist", "Reviewed diff • real command output\nRisks • human decision", "OWNER: REVIEWER", C.green2, "122A1C"],
  ];
  commitments.forEach((item, i) => {
    const y = 1.42 + i * 1.53;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.82, y, w: 11.7, h: 1.25,
      rectRadius: 0.07,
      fill: { color: item[6] },
      line: { color: item[5], transparency: 15, width: 1.2 },
    });
    addText(slide, item[0], 1.12, y + 0.33, 0.72, 0.38, {
      fontFace: "Consolas", fontSize: 20, bold: true, color: item[5],
    });
    addText(slide, item[1], 2.0, y + 0.22, 2.18, 0.28, {
      fontFace: "Consolas", fontSize: 11.5, bold: true, color: item[5],
    });
    addText(slide, item[2], 2.0, y + 0.61, 2.42, 0.35, {
      fontSize: 16, bold: true, color: C.white,
    });
    addText(slide, item[3], 4.78, y + 0.25, 3.82, 0.65, {
      fontSize: 13.5, bold: true, color: C.white, breakLine: true,
    });
    addPill(slide, item[4], 9.54, y + 0.38, 2.35, item[5], true);
  });
  addPill(slide, "BEFORE YOU LEAVE", 3.54, 6.23, 1.84, C.purple2, true);
  addText(slide, "write one real task + the date you will try it", 5.62, 6.28, 4.18, 0.24, {
    fontFace: "Consolas", fontSize: 11.5, bold: true, color: C.white,
  });
}

// 29 - Close
{
  const slide = addBaseSlide("Start with one real task and one checked result", "Workshop close", true,
    "Ask every participant to name the next task where they will use this workflow. Leadership-only budgeting and adoption material follows in an optional appendix.");
  addText(slide, "ONE ENGINEER  •  ONE REAL TASK  •  ONE CHECKED RESULT", 0.86, 1.42, 11.62, 0.42, {
    fontFace: "Consolas", fontSize: 15, bold: true, align: "center", color: C.purple2,
  });
  const nextSteps = [
    ["NEXT TASK", "TRY", "Choose the simplest Copilot mode.\nUse a clear request.\nRun the exact check.", C.purple2, "211633"],
    ["THIS WEEK", "SHARE", "Save one useful request.\nAdd one repository rule if needed.\nShow the evidence.", C.cyan, "10263A"],
    ["THIS MONTH", "REVIEW", "Ask what reduced repeated work.\nKeep or change the pattern.\nChoose the next task.", C.green2, "122A1C"],
  ];
  nextSteps.forEach((step, i) => {
    const x = 0.82 + i * 4.05;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y: 2.08, w: 3.72, h: 3.42,
      rectRadius: 0.08,
      fill: { color: step[4] },
      line: { color: step[3], transparency: 10, width: 1.3 },
    });
    addPill(slide, step[0], x + 0.3, 2.4, 1.25, step[3], true);
    addText(slide, String(i + 1).padStart(2, "0"), x + 2.82, 2.36, 0.58, 0.36, {
      fontFace: "Consolas", fontSize: 20, bold: true, align: "right", color: step[3],
    });
    addText(slide, step[1], x + 0.3, 3.12, 3.12, 0.4, {
      fontSize: 20, bold: true, color: C.white,
    });
    addText(slide, step[2], x + 0.3, 3.85, 3.02, 1.15, {
      fontSize: 14, bold: true, color: "DDE3EA", breakLine: true,
    });
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.62, y: 5.93, w: 10.08, h: 0.58,
    rectRadius: 0.06,
    fill: { color: "161B22" },
    line: { color: C.purple2, transparency: 52, width: 1 },
  });
  addText(slide, "KEEP: useful context before asking  •  evidence before changing models  •  human review before merge", 1.88, 6.08, 9.56, 0.28, {
    fontFace: "Consolas", fontSize: 11.5, bold: true, align: "center", color: C.white,
  });
}
};

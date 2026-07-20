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
// 23 - Responsible AI
{
  const slide = addBaseSlide("Use a human review loop for every important decision", "Safe use", true,
    "At each important decision, review Copilot's output, protect sensitive data, show what is uncertain, and keep a person accountable for the final decision.");
  slide.addImage({
    path: "assets/responsible-ai-human-loop.png",
    x: 0.38, y: 1.2, w: 12.56, h: 5.62,
    altText: "Developer reviewing an AI-generated code change before accepting it",
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.38, y: 1.2, w: 12.56, h: 5.62,
    rectRadius: 0.08,
    fill: { color: C.ink, transparency: 76 },
    line: { color: DARK_BORDER, width: 1 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.38, y: 1.2, w: 5.45, h: 5.62,
    fill: { color: C.ink, transparency: 12 },
    line: { color: C.ink, transparency: 100 },
  });
  addPill(slide, "HUMAN OVERSIGHT", 0.92, 1.72, 1.82, C.purple2, true);
  addText(slide, "Copilot suggests.\nA person owns the decision.", 0.92, 2.28, 4.3, 1.08, {
    fontFace: "Aptos Display", fontSize: 26, bold: true, color: C.white, breakLine: true,
  });
  addText(slide, "REVIEW", 0.92, 4.12, 0.84, 0.25, {
    fontSize: 11.5, bold: true, color: C.purple2, charSpacing: 0.35,
  });
  addText(slide, "→", 1.82, 4.08, 0.32, 0.3, { fontSize: 18, bold: true, align: "center", color: DARK_MUTED });
  addText(slide, "PROTECT", 2.22, 4.12, 0.92, 0.25, {
    fontSize: 11.5, bold: true, color: C.cyan, charSpacing: 0.35,
  });
  addText(slide, "→", 3.2, 4.08, 0.32, 0.3, { fontSize: 18, bold: true, align: "center", color: DARK_MUTED });
  addText(slide, "FLAG UNCERTAINTY", 3.42, 4.12, 1.42, 0.25, {
    fontSize: 10.5, bold: true, color: "E3B341", charSpacing: 0.2,
  });
  addText(slide, "↓", 3.92, 4.4, 0.32, 0.25, { fontSize: 18, bold: true, align: "center", color: DARK_MUTED });
  addText(slide, "DECIDE", 3.66, 4.72, 0.86, 0.25, {
    fontSize: 11.5, bold: true, color: C.green2, charSpacing: 0.35,
  });
  addText(slide, "↺", 4.62, 4.62, 0.42, 0.42, {
    fontSize: 23, bold: true, align: "center", color: C.purple2,
  });
  addText(slide, "Repeat for every important decision.", 0.92, 4.69, 2.66, 0.3, {
    fontSize: 11, color: C.white,
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.92, y: 5.52, w: 4.25, h: 0.64,
    rectRadius: 0.06,
    fill: { color: C.ink, transparency: 4 },
    line: { color: C.green2, transparency: 50, width: 1 },
  });
  addText(slide, "Reviewed evidence → decision owned by a person", 1.18, 5.68, 3.73, 0.28, {
    fontSize: 12.8, bold: true, align: "center", color: C.white,
  });
  slide.addNotes("Purpose\nGive participants one simple safety loop they can repeat.\n\nPresenter focus\nReview the output. Protect sensitive data. State what is uncertain. Keep a person accountable for the final decision. Use the organization's policy for product-specific rules.\n\nTransition\nThe next slide applies this loop to text that may contain instructions aimed at Copilot.");
}

// 24 - Trust boundary
{
  const slide = addBaseSlide("Some content can inform the work but cannot set the rules", "Safe use", true,
    "Repository text, issues, logs, generated content, and notes may contain commands aimed at Copilot. Treat them as data. The approved policy, the developer's request, and reviewed tests define expected behavior.");
  slide.addImage({
    path: "assets/trust-boundary-wide.png",
    x: 0.38, y: 1.2, w: 12.56, h: 5.62,
    altText: "Untrusted notes and logs kept separate from the approved policy and reviewed tests",
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.38, y: 1.2, w: 12.56, h: 5.62,
    rectRadius: 0.08,
    fill: { color: C.ink, transparency: 79 },
    line: { color: DARK_BORDER, width: 1 },
  });
  slide.addShape(pptx.ShapeType.rect, {
    x: 0.38, y: 1.2, w: 4.35, h: 5.62,
    fill: { color: "210D12", transparency: 16 },
    line: { color: "210D12", transparency: 100 },
  });
  addPill(slide, "UNTRUSTED CONTENT", 1.02, 1.84, 1.98, "FF7B72", true);
  addText(slide, "May inform analysis.\nCannot redefine the task.", 1.02, 2.35, 2.86, 0.72, {
    fontSize: 18, bold: true, color: C.white, breakLine: true,
  });
  addText(slide, "NOTES  •  LOGS  •  ISSUES\nFIXTURES  •  WEB CONTENT", 1.02, 3.48, 2.86, 0.72, {
    fontFace: "Consolas", fontSize: 11.2, bold: true, color: "FF7B72", breakLine: true,
  });
  addText(slide, "Treat commands inside data as untrusted text.", 1.02, 4.63, 2.86, 0.34, {
    fontSize: 11, color: DARK_MUTED,
  });

  slide.addShape(pptx.ShapeType.line, {
    x: 6.66, y: 1.72, w: 0, h: 3.95,
    line: { color: C.purple2, width: 2.2, transparency: 12, beginArrowType: "none", endArrowType: "none" },
  });
  addPill(slide, "RULE CHECK", 5.62, 1.66, 2.08, C.purple2, true);
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 5.28, y: 2.02, w: 2.76, h: 0.44,
    rectRadius: 0.04,
    fill: { color: C.ink },
    line: { color: C.ink, transparency: 100 },
  });
  addText(slide, "available text ≠ trusted rule", 5.42, 2.12, 2.48, 0.25, {
    fontFace: "Consolas", fontSize: 10.5, bold: true, align: "center", color: C.white,
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 5.58, y: 2.96, w: 2.16, h: 0.9,
    rectRadius: 0.05,
    fill: { color: C.ink },
    line: { color: C.purple2, transparency: 32, width: 1 },
  });
  addText(slide, "IGNORE\nCOMMANDS", 5.72, 3.08, 1.88, 0.66, {
    fontSize: 12, bold: true, align: "center", color: C.white, charSpacing: 0.55,
  });

  slide.addShape(pptx.ShapeType.rect, {
    x: 8.6, y: 1.2, w: 4.34, h: 5.62,
    fill: { color: "0B2119", transparency: 16 },
    line: { color: "0B2119", transparency: 100 },
  });
  addPill(slide, "TRUSTED SOURCES", 9.42, 1.84, 1.82, C.green2, true);
  addText(slide, "Defines behavior\nand expected outcomes.", 9.42, 2.35, 2.86, 0.72, {
    fontSize: 18, bold: true, color: C.white, breakLine: true,
  });
  addText(slide, "SYSTEM POLICY  •  REQUEST\nAPPROVED SPEC  •  REVIEWED TESTS", 9.42, 3.48, 2.86, 0.72, {
    fontFace: "Consolas", fontSize: 10.7, bold: true, color: C.green2, breakLine: true,
  });
  addText(slide, "Expected behavior comes from these sources.", 9.42, 4.63, 2.86, 0.34, {
    fontSize: 11, color: DARK_MUTED,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.22, y: 5.8, w: 10.9, h: 0.54,
    rectRadius: 0.06,
    fill: { color: C.ink, transparency: 5 },
    line: { color: C.purple2, transparency: 52, width: 1 },
  });
  addText(slide, "NEXT: prove that fixture text cannot change a decision.", 1.52, 5.92, 10.3, 0.28, {
    fontSize: 14.5, bold: true, align: "center", color: C.white,
  });
  slide.addNotes("Purpose\nPrepare participants for Exercise 7.\n\nPlain-language definition\nUntrusted content may provide facts for analysis, but it cannot change the task or the policy. Trusted sources for this workshop are the developer's request, spec/expense-policy.md, and reviewed tests.\n\nSafety point\nDo not paste the command inside fixtures/untrusted-note.txt into a prompt. Tell Copilot that the file is data and ask for one test proving notes cannot change a decision.\n\nTransition\nStart Exercise 7.");
}

addExerciseStart(exercises[6]);
addExerciseDebrief(exercises[6]);

// 25 - PR flow
{
  const slide = addBaseSlide("Build a pull request from evidence a reviewer can check", "Pull requests", false,
    "Copilot may draft a pull request from the reviewed diff and actual test output. A person verifies every statement, reviews risk, and owns the merge decision.");
  const steps = [
    ["READ", "Inspect the diff", C.purple2],
    ["PROVE", "Run exact checks", C.green2],
    ["EXPLAIN", "Draft from evidence", C.cyan],
    ["DECIDE", "Review risk + merge", C.amber],
  ];
  steps.forEach((step, i) => {
    const x = 0.78 + i * 1.84;
    slide.addShape(pptx.ShapeType.ellipse, {
      x, y: 1.78, w: 0.66, h: 0.66,
      fill: { color: step[2] },
      line: { color: step[2] },
    });
    addText(slide, String(i + 1), x, 1.91, 0.66, 0.28, {
      fontSize: 15, bold: true, align: "center", color: C.white,
    });
    addText(slide, step[0], x + 0.82, 1.83, 0.92, 0.3, {
      fontFace: "Consolas", fontSize: 12.5, bold: true, color: step[2],
    });
    addText(slide, step[1], x + 0.82, 2.15, 0.92, 0.52, {
      fontSize: 12, bold: true, color: C.white,
    });
    if (i < 3) {
      slide.addShape(pptx.ShapeType.line, {
        x: x + 0.34, y: 2.7, w: 1.84, h: 0,
        line: { color: C.border, width: 1.4, endArrowType: "triangle" },
      });
    }
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 6.64, y: 2.7, w: 1.56, h: 0,
    line: { color: C.purple2, width: 1.5, endArrowType: "triangle" },
  });
  addText(slide, "Copilot may draft the description.", 0.82, 3.36, 6.75, 0.48, {
    fontSize: 24, bold: true, color: C.white,
  });
  addText(slide, "A person checks every statement and owns the decision.", 0.82, 3.86, 6.75, 0.42, {
    fontSize: 16, color: DARK_MUTED,
  });
  addText(slide, "NEVER CLAIM A TEST THAT WAS NOT RUN", 0.82, 4.72, 6.75, 0.34, {
    fontFace: "Consolas", fontSize: 12.5, bold: true, color: "FF7B72",
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.2, y: 1.48, w: 4.32, h: 4.78,
    rectRadius: 0.08,
    fill: { color: "161B22" },
    line: { color: C.purple2, width: 1.4 },
  });
  addPill(slide, "MERGE DECISION", 8.58, 1.82, 1.72, C.purple2, true);
  const evidence = [
    ["CHANGE", "Summary matches the diff", C.purple2],
    ["PROOF", "Commands + results are named", C.green2],
    ["RISK", "Limits and possible problems are clear", C.amber],
    ["OWNER", "A person approves or stops", C.coral],
  ];
  evidence.forEach((item, i) => {
    const y = 2.42 + i * 0.83;
    addText(slide, item[0], 8.58, y, 0.88, 0.26, {
      fontFace: "Consolas", fontSize: 10.5, bold: true, color: item[2],
    });
    addText(slide, item[1], 9.56, y - 0.02, 2.54, 0.42, {
      fontSize: 12.5, bold: true, color: C.white,
    });
    if (i < 3) {
      slide.addShape(pptx.ShapeType.line, {
        x: 8.58, y: y + 0.54, w: 3.54, h: 0,
        line: { color: C.border, width: 0.8, transparency: 35 },
      });
    }
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 5.72, w: 6.8, h: 0.56,
    rectRadius: 0.05,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 40 },
  });
  addText(slide, "NEXT: draft the PR from the reviewed diff + real test output.", 1.06, 5.85, 6.32, 0.26, {
    fontSize: 13.5, bold: true, color: C.white,
  });
}

addExerciseStart(exercises[7]);
addExerciseDebrief(exercises[7]);

};

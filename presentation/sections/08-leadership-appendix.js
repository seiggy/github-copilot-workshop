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
  const slide = addBaseSlide("Optional leadership appendix", "Leadership", true,
    "This appendix is not part of the engineer exercise flow. Use it in a separate discussion with engineering managers, adoption leads, billing owners, or executives.");
  addSectionBand(slide, "Use after the workshop close or in a separate leadership session", C.amber);
  addThreeCards(slide, [
    {
      icon: "1",
      title: "Audience",
      body: "Engineering managers\nAdoption leads\nBilling owners",
      accent: C.purple2,
    },
    {
      icon: "2",
      title: "Topics",
      body: "Budget ownership\nTeam-level outcomes\nMonthly review",
      accent: C.cyan,
    },
    {
      icon: "3",
      title: "Do not use for",
      body: "Ranking engineers\nIndividual performance scoring\nReplacing technical review",
      accent: C.coral,
    },
  ], 1.9, 3.8);
}

// 26 - Team controls
{
  const slide = addBaseSlide("Leadership: assign an owner to each budget decision", "Operations", false,
    "Use this slide with billing and engineering leaders. Separate organization and cost-center controls from choices an engineer makes inside one session.");
  const levels = [
    ["ENTERPRISE / ORG", "Paid-usage policy + overall safety limit", "BILLING MANAGER", C.purple2, "211633"],
    ["COST CENTER", "Shared allowance + spending limit", "BUDGET OWNER", C.cyan, "10263A"],
    ["USER", "Maximum AI Credits for one user", "BILLING ADMIN", C.green2, "122A1C"],
    ["SESSION", "Model, work mode + stop point", "DEVELOPER", C.amber, "2D260F"],
  ];
  levels.forEach((level, i) => {
    const y = 1.42 + i * 1.16;
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.82, y, w: 11.7, h: 0.92,
      rectRadius: 0.06,
      fill: { color: level[4] },
      line: { color: level[3], transparency: 18, width: 1.15 },
    });
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 1.08, y: y + 0.18, w: 0.56, h: 0.56,
      fill: { color: level[3] },
      line: { color: level[3] },
    });
    addText(slide, String(i + 1), 1.08, y + 0.29, 0.56, 0.24, {
      fontSize: 13, bold: true, align: "center", color: C.white,
    });
    addText(slide, level[0], 1.84, y + 0.26, 2.28, 0.32, {
      fontFace: "Consolas", fontSize: 11.7, bold: true, color: level[3],
    });
    addText(slide, level[1], 4.32, y + 0.22, 4.28, 0.38, {
      fontSize: 15, bold: true, color: C.white,
    });
    addPill(slide, level[2], 9.74, y + 0.23, 2.18, level[3], true);
    if (i < 3) {
      addText(slide, "↓", 6.35, y + 0.91, 0.64, 0.22, {
        fontSize: 12, bold: true, align: "center", color: DARK_MUTED,
      });
    }
  });
  addText(slide, "SET POLICY FROM ORGANIZATION TO SESSION", 0.92, 6.16, 4.25, 0.3, {
    fontFace: "Consolas", fontSize: 12, bold: true, color: C.purple2,
  });
  addText(slide, "MAKE TASK CHOICES INSIDE THE SESSION", 8.16, 6.16, 4.16, 0.3, {
    fontFace: "Consolas", fontSize: 12, bold: true, align: "right", color: C.green2,
  });
  slide.addShape(pptx.ShapeType.line, {
    x: 5.45, y: 6.3, w: 2.45, h: 0,
    line: { color: C.border, width: 1.3, beginArrowType: "triangle", endArrowType: "triangle" },
  });
}

// 27 - Scorecard
{
  const slide = addBaseSlide("Leadership: measure team outcomes, never rank individuals", "Adoption", true,
    "Usage numbers show whether people can access and repeatedly use Copilot. Pair them with delivery, quality, policy, and cost evidence. Compare each team with its own earlier baseline, never with individual engineers.");
  const signals = [
    ["01", "ADOPTION", "REACH", "monthly active / licensed", "REPEAT", "weekly retention", C.purple2, "211633", 0.82, 2.32],
    ["02", "FLOW", "SPEED", "median pull-request cycle", "WAIT", "median review wait", C.cyan, "10263A", 6.87, 2.32],
    ["03", "QUALITY", "ESCAPES", "monthly production defects", "REWORK", "rework per pull request", C.green2, "122A1C", 0.82, 4.12],
    ["04", "TRUST + COST", "EXCEPTIONS", "monthly policy overrides", "SPEND", "monthly credits per user", C.amber, "2D260F", 6.87, 4.12],
  ];
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 1.4, w: 11.7, h: 0.62,
    rectRadius: 0.06,
    fill: { color: "211633" },
    line: { color: C.purple2, transparency: 35, width: 1.1 },
  });
  addPill(slide, "MONTHLY TEAM REVIEW", 1.12, 1.54, 2.08, C.purple2, true);
  addText(slide, "BASELINE  →  CURRENT  →  NEXT ACTION", 3.58, 1.58, 4.58, 0.25, {
    fontFace: "Consolas", fontSize: 11.5, bold: true, align: "center", color: C.white,
  });
  addPill(slide, "NEVER RANK PEOPLE", 9.75, 1.54, 2.07, C.coral, true);
  signals.forEach((signal) => {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: signal[8], y: signal[9], w: 5.65, h: 1.48,
      rectRadius: 0.07,
      fill: { color: signal[7] },
      line: { color: signal[6], transparency: 12, width: 1.25 },
    });
    addText(slide, signal[0], signal[8] + 0.3, signal[9] + 0.43, 0.58, 0.36, {
      fontFace: "Consolas", fontSize: 20, bold: true, color: signal[6],
    });
    addText(slide, signal[1], signal[8] + 1.08, signal[9] + 0.3, 1.48, 0.3, {
      fontFace: "Consolas", fontSize: 12.5, bold: true, color: signal[6],
    });
    addText(slide, signal[2], signal[8] + 2.82, signal[9] + 0.28, 1.12, 0.25, {
      fontFace: "Consolas", fontSize: 10, bold: true, color: signal[6],
    });
    addText(slide, signal[3], signal[8] + 2.82, signal[9] + 0.68, 1.28, 0.48, {
      fontSize: 12.5, bold: true, color: C.white,
    });
    addText(slide, signal[4], signal[8] + 4.18, signal[9] + 0.28, 1.08, 0.25, {
      fontFace: "Consolas", fontSize: 10, bold: true, color: signal[6],
    });
    addText(slide, signal[5], signal[8] + 4.18, signal[9] + 0.68, 1.16, 0.48, {
      fontSize: 12.5, bold: true, color: C.white,
    });
  });
  addPill(slide, "NEXT QUESTION", 3.16, 6.12, 1.58, C.purple2, true);
  addText(slide, "what moved, why, and what will we try next?", 4.98, 6.17, 5.4, 0.26, {
    fontSize: 14.5, bold: true, color: C.white,
  });
}

};

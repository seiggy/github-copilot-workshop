const pptxgen = require("pptxgenjs");

const pptx = new pptxgen();
pptx.layout = "LAYOUT_WIDE";
pptx.author = "GitHub Copilot Practical Engineering Workshop";
pptx.company = "Microsoft";
pptx.subject = "Practical GitHub Copilot workflows, clear requests, tests, agents, and pull requests";
pptx.title = "GitHub Copilot Practical Engineering";
pptx.lang = "en-US";
pptx.theme = {
  headFontFace: "Aptos Display",
  bodyFontFace: "Aptos",
  lang: "en-US",
};
const C = {
  ink: "0D1117",
  ink2: "24292F",
  paper: "F6F8FA",
  white: "FFFFFF",
  muted: "57606A",
  border: "D0D7DE",
  purple: "8250DF",
  purple2: "A475F9",
  cyan: "54AEFF",
  green: "2DA44E",
  green2: "57AB5A",
  amber: "BF8700",
  coral: "CF222E",
  softPurple: "F4EEFF",
  softCyan: "EAF5FF",
  softGreen: "ECFDF3",
  softAmber: "FFF8C5",
  softCoral: "FFEBE9",
};
const DARK_DECK = true;
const DARK_SURFACE = "161B22";
const DARK_SURFACE_ALT = "21262D";
const DARK_BORDER = "30363D";
const DARK_MUTED = "B1BAC4";
const DARK_ACCENTS = {
  [C.purple]: C.purple2,
  [C.green]: C.green2,
  [C.amber]: "E3B341",
  [C.coral]: "FF7B72",
};
const DARK_SURFACES = {
  [C.white]: DARK_SURFACE,
  [C.paper]: C.ink,
  [C.softPurple]: "211633",
  [C.softCyan]: "10263A",
  [C.softGreen]: "122A1C",
  [C.softAmber]: "2D260F",
  [C.softCoral]: "32191B",
  EEF1F4: DARK_SURFACE_ALT,
};

const W = 13.333;
const H = 7.5;
let slideNo = 0;

function themedTextColor(slide, color) {
  if (!slide._dark) return color;
  if (color === C.ink || color === C.ink2) return C.white;
  if (color === C.muted) return DARK_MUTED;
  if (color === C.border) return "8C959F";
  return color;
}

function themedSurfaceColor(slide, color) {
  return slide._dark ? DARK_SURFACES[color] || color : color;
}

function addText(slide, text, x, y, w, h, options = {}) {
  const color = themedTextColor(slide, options.color || C.ink2);
  slide.addText(text, {
    x,
    y,
    w,
    h,
    margin: 0,
    fontFace: "Aptos",
    fontSize: 16,
    color,
    valign: "mid",
    breakLine: false,
    fit: "shrink",
    ...options,
    color,
  });
}

function addBaseSlide(title, section, dark = false, notes = "") {
  const slide = pptx.addSlide();
  slideNo += 1;
  slide._dark = DARK_DECK || dark;
  slide.background = { color: slide._dark ? C.ink : C.paper };
  const sectionWidth = section ? (section.length > 10 ? 1.85 : 1.15) : 0;

  if (title) {
    addText(slide, title, 0.72, 0.48, section ? 11.55 - sectionWidth : 10.7, 0.55, {
      fontFace: "Aptos Display",
      fontSize: 29,
      bold: true,
      color: slide._dark ? C.white : C.ink,
    });
  }
  if (section) {
    addPill(
      slide,
      section.toUpperCase(),
      12.6 - sectionWidth,
      0.5,
      sectionWidth,
      slide._dark ? C.purple2 : C.purple,
      slide._dark,
    );
  }

  addText(slide, "GitHub Copilot Practical Engineering", 0.72, 7.12, 4.4, 0.18, {
    fontSize: 9,
    color: slide._dark ? DARK_MUTED : C.muted,
  });
  addText(slide, String(slideNo).padStart(2, "0"), 12.1, 7.1, 0.5, 0.2, {
    fontSize: 10,
    bold: true,
    align: "right",
    color: slide._dark ? C.purple2 : C.purple,
  });

  if (notes) {
    slide.addNotes(notes);
  } else if (title) {
    slide.addNotes(`Purpose
Introduce "${title}" in plain language.

Presenter focus
Explain the main point, define any product term before using it, and connect it to the expense-policy example.

Transition
State how this idea prepares participants for the next exercise or decision.`);
  }

  return slide;
}

function addUnframedSlide(dark = false) {
  const slide = pptx.addSlide();
  slideNo += 1;
  slide._dark = DARK_DECK || dark;
  slide.background = { color: slide._dark ? C.ink : C.paper };
  return slide;
}

function getSlideNumber() {
  return slideNo;
}

function addPill(slide, text, x, y, w, color = C.purple, dark = false) {
  const useDark = slide._dark || dark;
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h: 0.32,
    rectRadius: 0.08,
    fill: { color: useDark ? color : C.white, transparency: useDark ? 75 : 0 },
    line: { color, width: 1 },
  });
  addText(slide, text, x + 0.06, y + 0.01, w - 0.12, 0.29, {
    fontSize: 9,
    bold: true,
    align: "center",
    color: useDark ? C.white : color,
    charSpacing: 0.8,
  });
}

function addCard(slide, config) {
  const {
    x,
    y,
    w,
    h,
    title,
    body,
    accent = C.purple,
    fill = C.white,
    titleColor = C.ink,
    bodyColor = C.muted,
    icon,
    index,
  } = config;

  const cardFill = themedSurfaceColor(slide, fill);
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: cardFill },
    line: { color: slide._dark ? DARK_BORDER : fill === C.white ? C.border : fill, width: 1 },
    shadow: { type: "outer", color: "000000", blur: 2, offset: 1, angle: 45, opacity: 0.1 },
  });

  const marker = icon || index;
  if (marker) {
    slide.addShape(pptx.ShapeType.ellipse, {
      x: x + 0.24,
      y: y + 0.24,
      w: 0.52,
      h: 0.52,
      fill: { color: accent },
      line: { color: accent },
    });
    addText(slide, String(marker), x + 0.24, y + 0.25, 0.52, 0.49, {
      fontFace: marker === ">_" ? "Consolas" : "Aptos",
      fontSize: marker.length > 2 ? 10 : 13,
      bold: true,
      align: "center",
      color: C.white,
    });
  }

  const textX = marker ? x + 0.92 : x + 0.28;
  addText(slide, title, textX, y + 0.22, w - (textX - x) - 0.25, 0.48, {
    fontFace: "Aptos Display",
    fontSize: w < 2.25 && title.length >= 5 ? 13 : 18,
    bold: true,
    color: themedTextColor(slide, titleColor),
  });
  if (body && h > 1.06) {
    const bodyLines = String(body).split("\n").filter(Boolean).length;
    addText(slide, body, x + 0.28, y + 0.86, w - 0.56, h - 1.06, {
      fontSize: 13.5,
      color: themedTextColor(slide, bodyColor),
      valign: bodyLines <= 4 ? "mid" : "top",
      breakLine: true,
    });
  }
}

function addMetric(slide, value, label, x, y, w, accent = C.purple, dark = false) {
  addText(slide, value, x, y, w, 0.72, {
    fontFace: "Aptos Display",
    fontSize: 38,
    bold: true,
    color: accent,
    align: "center",
  });
  addText(slide, label, x + 0.08, y + 0.72, w - 0.16, 0.55, {
    fontSize: 12,
    bold: true,
    color: dark ? "B1BAC4" : C.muted,
    align: "center",
    valign: "top",
  });
}

function addFlowArrow(slide, x, y, w, color = C.border) {
  const arrowColor = slide._dark && color === C.border ? DARK_BORDER : color;
  slide.addShape(pptx.ShapeType.chevron, {
    x,
    y,
    w,
    h: 0.42,
    fill: { color: arrowColor },
    line: { color: arrowColor },
  });
}

function addTerminal(slide, lines, x, y, w, h, label = "PROMPT") {
  slide.addShape(pptx.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: 0.08,
    fill: { color: C.ink2 },
    line: { color: "30363D", width: 1 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: x + 0.2,
    y: y + 0.18,
    w: 0.62,
    h: 0.25,
    rectRadius: 0.06,
    fill: { color: C.purple },
    line: { color: C.purple },
  });
  addText(slide, label, x + 0.23, y + 0.18, 0.56, 0.24, {
    fontSize: 8,
    bold: true,
    align: "center",
    color: C.white,
  });
  addText(slide, lines, x + 0.24, y + 0.56, w - 0.48, h - 0.78, {
    fontFace: "Consolas",
    fontSize: 12,
    color: "DDE3EA",
    valign: "top",
    breakLine: true,
  });
}

function addThreeCards(slide, items, y = 1.62, h = 4.75) {
  const gap = 0.32;
  const x = 0.72;
  const w = (W - 1.44 - gap * 2) / 3;
  items.forEach((item, i) => addCard(slide, { ...item, x: x + i * (w + gap), y, w, h }));
}

function addSectionBand(slide, text, color = C.purple) {
  const bandColor = slide._dark ? DARK_ACCENTS[color] || color : color;
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72,
    y: 1.18,
    w: 11.88,
    h: 0.42,
    rectRadius: 0.08,
    fill: { color: bandColor, transparency: 82 },
    line: { color: bandColor, transparency: 100 },
  });
  addText(slide, text, 0.92, 1.21, 11.45, 0.32, {
    fontSize: 12,
    bold: true,
    color: slide._dark ? C.white : bandColor,
    align: "center",
  });
}

function addExerciseProgress(slide, active, accent, dark) {
  const useDark = slide._dark || dark;
  addText(slide, `EXERCISE ${active} OF 8`, 4.35, 6.42, 1.2, 0.2, {
    fontSize: 8.5,
    bold: true,
    align: "right",
    color: useDark ? DARK_MUTED : C.muted,
    charSpacing: 0.45,
  });
  for (let i = 1; i <= 8; i += 1) {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 5.72 + (i - 1) * 0.43,
      y: 6.46,
      w: 0.31,
      h: 0.1,
      rectRadius: 0.03,
      fill: {
        color: i <= active ? accent : useDark ? DARK_BORDER : C.border,
        transparency: i < active ? 42 : 0,
      },
      line: {
        color: i <= active ? accent : useDark ? DARK_BORDER : C.border,
        transparency: 100,
      },
    });
  }
}

function addPairedLabProgress(slide, step, accent) {
  const stages = [
    ["1", "DESIGN TESTS"],
    ["2", "IMPLEMENT RULE"],
  ];
  stages.forEach(([number, label], index) => {
    const active = index + 1 === step;
    const complete = index + 1 < step;
    const x = 4.4 + index * 2.35;
    slide.addShape(pptx.ShapeType.roundRect, {
      x, y: 5.91, w: 2.08, h: 0.42,
      rectRadius: 0.05,
      fill: { color: active || complete ? accent : DARK_SURFACE, transparency: complete ? 58 : 0 },
      line: { color: active || complete ? accent : DARK_BORDER, transparency: active ? 0 : 48, width: 1 },
    });
    addText(slide, number, x + 0.12, 6.0, 0.24, 0.2, {
      fontSize: 9, bold: true, align: "center", color: active ? C.ink : C.white,
    });
    addText(slide, label, x + 0.42, 5.99, 1.52, 0.2, {
      fontSize: 9, bold: true, align: "center", color: active ? C.ink : C.white, charSpacing: 0.25,
    });
  });
  addFlowArrow(slide, 6.56, 5.93, 0.34, accent);
}

function addExerciseStart(exercise) {
  const slide = addBaseSlide("", "", true);
  const paired = Boolean(exercise.pairStep);
  addPill(slide, paired ? "TWO-STEP EXERCISE" : "HANDS-ON", 0.82, 0.62, paired ? 1.9 : 1.25, exercise.accent, true);
  addPill(slide, exercise.time.toUpperCase(), 9.25, 0.62, 0.95, exercise.accent, true);
  addPill(slide, exercise.surface.toUpperCase(), 10.38, 0.62, 2.2, C.cyan, true);

  slide.addShape(pptx.ShapeType.ellipse, {
    x: 0.82,
    y: 1.34,
    w: 0.82,
    h: 0.82,
    fill: { color: exercise.accent },
    line: { color: C.white, transparency: 68, width: 1.2 },
  });
  addText(slide, String(exercise.number), 0.82, 1.4, 0.82, 0.64, {
    fontFace: "Aptos Display",
    fontSize: 25,
    bold: true,
    align: "center",
    color: C.white,
  });
  addText(slide, paired ? `STEP ${exercise.pairStep} OF 2  •  ${exercise.pairLabel}` : `EXERCISE ${exercise.number} OF 8`, 1.9, 1.31, 3.8, 0.26, {
    fontSize: 10.5,
    bold: true,
    color: exercise.accent,
    charSpacing: 0.9,
  });
  addText(slide, exercise.title, 1.88, 1.62, 10.35, 0.65, {
    fontFace: "Aptos Display",
    fontSize: 31,
    bold: true,
    color: C.white,
  });
  addText(slide, exercise.goal, 1.9, 2.28, 10.25, 0.52, {
    fontSize: 16,
    color: "B1BAC4",
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 3.12, w: 7.52, h: 2.55,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: exercise.accent, transparency: 62, width: 1.1 },
  });
  addText(slide, "START WITH", 1.12, 3.43, 1.5, 0.24, {
    fontSize: 10, bold: true, color: exercise.accent, charSpacing: 0.8,
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 1.12, y: 3.92, w: 6.92, h: 1.17,
    rectRadius: 0.06,
    fill: { color: "0D1117" },
    line: { color: DARK_BORDER, width: 1 },
  });
  addText(slide, exercise.start, 1.42, 4.16, 6.32, 0.54, {
    fontFace: "Consolas",
    fontSize: 15,
    bold: true,
    color: "DDE3EA",
  });
  addText(slide, paired ? exercise.pairInstruction : exercise.instruction || "Use only the smallest relevant context.", 1.14, 5.12, 6.85, 0.46, {
    fontSize: 13.5, color: C.white,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.66, y: 3.12, w: 3.92, h: 2.55,
    rectRadius: 0.08,
    fill: { color: "122A1C" },
    line: { color: C.green2, transparency: 48, width: 1.1 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 9.0, y: 3.47, w: 0.58, h: 0.58,
    fill: { color: C.green2 }, line: { color: C.green2 },
  });
  addText(slide, "OK", 9.0, 3.56, 0.58, 0.34, {
    fontSize: 10, bold: true, align: "center", color: C.white,
  });
  addText(slide, "DONE WHEN", 9.82, 3.51, 2.25, 0.3, {
    fontSize: 13, bold: true, color: C.green2, charSpacing: 0.45,
  });
  addText(slide, exercise.done, 9.0, 4.08, 3.22, 0.92, {
    fontSize: 17, bold: true, color: C.white, valign: "mid",
  });

  if (paired) {
    addPill(slide, ".NET OR PYTHON", 0.82, 5.94, 1.72, exercise.accent, true);
    addPairedLabProgress(slide, exercise.pairStep, exercise.accent);
  } else {
    slide.addShape(pptx.ShapeType.roundRect, {
      x: 0.82, y: 5.94, w: 3.35, h: 0.38,
      rectRadius: 0.05,
      fill: { color: DARK_SURFACE },
      line: { color: exercise.accent, transparency: 48, width: 1 },
    });
    addText(slide, "CHOOSE .NET OR PYTHON", 1.0, 6.0, 2.99, 0.22, {
      fontSize: 9, bold: true, align: "center", color: exercise.accent, charSpacing: 0.35,
    });
  }
  addExerciseProgress(slide, exercise.number, exercise.accent, true);
  slide.addNotes(`Purpose
Give participants one clear, five-minute task.

Plain-language definition
${exercise.definition}

Participant action
Use ${exercise.surface}. Work only with ${exercise.files}. ${exercise.instruction || "Use only the smallest relevant context."}

Success check
${exercise.check}

Presenter focus
Leave this slide visible while participants work. Remind them to use the same language for every exercise. Do not solve the exercise for them.

Watch for
${exercise.avoid}

Debrief question
${exercise.debrief}`);
  return slide;
}

function addExerciseDebrief(exercise) {
  const slide = addBaseSlide("", "", true);
  const paired = Boolean(exercise.pairStep);
  addPill(slide, paired ? "EXERCISE CHECKPOINT" : "DEBRIEF", 0.82, 0.62, paired ? 2.0 : 1.25, exercise.accent, true);
  addPill(slide, paired ? `STEP ${exercise.pairStep} COMPLETE` : `EXERCISE ${exercise.number} COMPLETE`, 10.28, 0.62, 2.3, exercise.accent, true);

  slide.addShape(pptx.ShapeType.ellipse, {
    x: 0.82,
    y: 1.34,
    w: 0.82,
    h: 0.82,
    fill: { color: exercise.accent },
    line: { color: C.white, transparency: 68, width: 1.2 },
  });
  addText(slide, String(exercise.number), 0.82, 1.4, 0.82, 0.64, {
    fontFace: "Aptos Display",
    fontSize: 25,
    bold: true,
    align: "center",
    color: C.white,
  });
  addText(slide, paired ? `STEP ${exercise.pairStep} OF 2  •  ${exercise.pairLabel}` : `EXERCISE ${exercise.number} OF 8`, 1.9, 1.31, 3.8, 0.26, {
    fontSize: 10.5,
    bold: true,
    color: exercise.accent,
    charSpacing: 0.9,
  });
  addText(slide, paired ? `${exercise.pairLabel} CHECKPOINT` : exercise.title, 1.88, 1.62, 10.35, 0.65, {
    fontFace: "Aptos Display",
    fontSize: 31,
    bold: true,
    color: C.white,
  });
  addText(slide, paired ? exercise.done : "What to repeat. What to avoid. What comes next.", 1.9, 2.28, 9.9, 0.42, {
    fontSize: 15, bold: paired, color: paired ? exercise.accent : DARK_MUTED,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 3.02, w: 5.75, h: 2.32,
    rectRadius: 0.08,
    fill: { color: "122A1C" },
    line: { color: C.green2, transparency: 52, width: 1.1 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 1.12, y: 3.34, w: 0.54, h: 0.54,
    fill: { color: C.green2 }, line: { color: C.green2 },
  });
  addText(slide, "OK", 1.12, 3.42, 0.54, 0.32, {
    fontSize: 9.5, bold: true, align: "center", color: C.white,
  });
  addText(slide, "REPEAT", 1.9, 3.37, 1.25, 0.3, {
    fontSize: 13, bold: true, color: C.green2, charSpacing: 0.45,
  });
  addText(slide, exercise.keep, 1.12, 4.15, 5.0, 0.76, {
    fontSize: 15, color: "DDE3EA", valign: "mid",
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.85, y: 3.02, w: 5.73, h: 2.32,
    rectRadius: 0.08,
    fill: { color: "32191B" },
    line: { color: "FF7B72", transparency: 52, width: 1.1 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 7.15, y: 3.34, w: 0.54, h: 0.54,
    fill: { color: "FF7B72" }, line: { color: "FF7B72" },
  });
  addText(slide, "X", 7.15, 3.42, 0.54, 0.32, {
    fontSize: 10, bold: true, align: "center", color: C.white,
  });
  addText(slide, "DO NOT", 7.93, 3.37, 1.35, 0.3, {
    fontSize: 13, bold: true, color: "FF7B72", charSpacing: 0.45,
  });
  addText(slide, exercise.avoid, 7.15, 4.15, 4.98, 0.76, {
    fontSize: 15, color: "DDE3EA", valign: "mid",
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 5.62, w: 11.76, h: 0.62,
    rectRadius: 0.06,
    fill: { color: DARK_SURFACE },
    line: { color: exercise.accent, transparency: 68, width: 1 },
  });
  addText(slide, "NEXT", 1.1, 5.79, 0.58, 0.2, {
    fontSize: 9.5, bold: true, color: exercise.accent, charSpacing: 0.6,
  });
  addFlowArrow(slide, 1.82, 5.72, 0.42, exercise.accent);
  addText(slide, exercise.next, 2.52, 5.72, 9.55, 0.34, {
    fontSize: 14.5, bold: true, color: C.white,
  });
  addExerciseProgress(slide, exercise.number, exercise.accent, false);
  slide.addNotes(`Purpose
Turn the exercise into one reusable engineering habit.

Ask first
${exercise.debrief}

Highlight
Repeat: ${exercise.keep}
Do not: ${exercise.avoid}

Evidence to request
${exercise.check}

Transition
${exercise.next}.`);
  return slide;
}

// Exercise 1 is the first hands-on slide participants ever see. Its layout is
// specific to it (and not shared with addExerciseStart/addExerciseDebrief)
// because it must be fully self-contained: exact file paths for both lanes,
// the literal prompt to send, and the concrete output that proves success.
// Changing the generic builder to do this would affect all 7 other exercises.
function addExercise1Start(exercise) {
  const slide = addBaseSlide("", "", true);
  addPill(slide, "HANDS-ON", 0.82, 0.62, 1.25, exercise.accent, true);
  addPill(slide, exercise.time.toUpperCase(), 9.25, 0.62, 0.95, exercise.accent, true);
  addPill(slide, exercise.surface.toUpperCase(), 10.38, 0.62, 2.2, C.cyan, true);

  slide.addShape(pptx.ShapeType.ellipse, {
    x: 0.82, y: 1.34, w: 0.82, h: 0.82,
    fill: { color: exercise.accent },
    line: { color: C.white, transparency: 68, width: 1.2 },
  });
  addText(slide, String(exercise.number), 0.82, 1.4, 0.82, 0.64, {
    fontFace: "Aptos Display", fontSize: 25, bold: true, align: "center", color: C.white,
  });
  addText(slide, `EXERCISE ${exercise.number} OF 8`, 1.9, 1.31, 3.8, 0.26, {
    fontSize: 10.5, bold: true, color: exercise.accent, charSpacing: 0.9,
  });
  addText(slide, exercise.title, 1.88, 1.62, 10.35, 0.65, {
    fontFace: "Aptos Display", fontSize: 31, bold: true, color: C.white,
  });
  addText(slide, exercise.goal, 1.9, 2.28, 10.25, 0.5, {
    fontSize: 16, color: "B1BAC4",
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 2.94, w: 11.76, h: 1.05,
    rectRadius: 0.08,
    fill: { color: C.ink2 },
    line: { color: DARK_BORDER, width: 1 },
  });
  addText(slide, "ASK COPILOT THIS", 1.08, 3.04, 3.5, 0.2, {
    fontSize: 10.5, bold: true, color: exercise.accent, charSpacing: 0.8,
  });
  addText(slide, exercise.askLines.join("\n"), 1.08, 3.26, 11.24, 0.65, {
    fontFace: "Consolas", fontSize: 11, color: "DDE3EA", valign: "top", breakLine: true,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 4.14, w: 7.55, h: 2.14,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: exercise.accent, transparency: 55, width: 1.1 },
  });
  addText(slide, "OPEN THESE FILES, IN ORDER", 1.08, 4.26, 5, 0.2, {
    fontSize: 10.5, bold: true, color: exercise.accent, charSpacing: 0.8,
  });
  const rowYs = [4.56, 5.06, 5.66];
  exercise.openFiles.forEach((file, i) => {
    const y = rowYs[i];
    slide.addShape(pptx.ShapeType.ellipse, {
      x: 1.08, y, w: 0.3, h: 0.3,
      fill: { color: exercise.accent }, line: { color: exercise.accent },
    });
    addText(slide, file.step, 1.08, y, 0.3, 0.27, {
      fontSize: 10.5, bold: true, align: "center", color: C.white,
    });
    addText(slide, file.label, 1.52, y - 0.04, 6.72, 0.2, {
      fontSize: 10.5, bold: true, color: C.white,
    });
    const pathText = file.shared
      ? file.dotnet
      : `.NET     ${file.dotnet}\nPython   ${file.python}`;
    addText(slide, pathText, 1.52, y + 0.15, 6.72, file.shared ? 0.18 : 0.32, {
      fontFace: "Consolas", fontSize: 9, color: DARK_MUTED, breakLine: true, valign: "top",
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 8.66, y: 4.14, w: 3.92, h: 2.14,
    rectRadius: 0.08,
    fill: { color: "122A1C" },
    line: { color: C.green2, transparency: 48, width: 1.1 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 8.92, y: 4.28, w: 0.42, h: 0.42,
    fill: { color: C.green2 }, line: { color: C.green2 },
  });
  addText(slide, "OK", 8.92, 4.36, 0.42, 0.26, {
    fontSize: 9, bold: true, align: "center", color: C.white,
  });
  addText(slide, "DONE WHEN", 9.48, 4.32, 2.9, 0.24, {
    fontSize: 12, bold: true, color: C.green2, charSpacing: 0.5,
  });
  exercise.doneChecklist.forEach((item, i) => {
    const y = 4.72 + i * 0.62;
    addText(slide, "\u2713", 8.92, y, 0.3, 0.5, {
      fontSize: 15, bold: true, color: C.green2, align: "center", valign: "top",
    });
    addText(slide, item, 9.3, y, 3.14, 0.55, {
      fontSize: 12.5, color: C.white, valign: "top", breakLine: true,
    });
  });

  addText(slide, "Choose .NET or Python and keep that lane for all 8 exercises.", 0.82, 6.36, 3.4, 0.18, {
    fontSize: 8.5, italic: true, color: DARK_MUTED,
  });
  addExerciseProgress(slide, exercise.number, exercise.accent, true);
  slide.addNotes(`Purpose
Give participants one clear, five-minute task that is fully readable from the slide alone.

Plain-language definition
${exercise.definition}

Participant action
Open the three files listed on the slide, then send the Ask prompt shown. Do not edit anything yet.

Success check
${exercise.check}

Presenter focus
Leave this slide visible while participants work. Point out that both lanes are shown side by side so nobody has to open docs/challenges.md to find a path.

Watch for
${exercise.avoid}

Debrief question
${exercise.debrief}`);
  return slide;
}

function addExercise1Debrief(exercise) {
  const slide = addBaseSlide("", "", true);
  addPill(slide, "DEBRIEF", 0.82, 0.62, 1.25, exercise.accent, true);
  addPill(slide, `EXERCISE ${exercise.number} COMPLETE`, 10.13, 0.62, 2.45, exercise.accent, true);

  slide.addShape(pptx.ShapeType.ellipse, {
    x: 0.82, y: 1.34, w: 0.82, h: 0.82,
    fill: { color: exercise.accent },
    line: { color: C.white, transparency: 68, width: 1.2 },
  });
  addText(slide, String(exercise.number), 0.82, 1.4, 0.82, 0.64, {
    fontFace: "Aptos Display", fontSize: 25, bold: true, align: "center", color: C.white,
  });
  addText(slide, `EXERCISE ${exercise.number} OF 8`, 1.9, 1.31, 3.8, 0.26, {
    fontSize: 10.5, bold: true, color: exercise.accent, charSpacing: 0.9,
  });
  addText(slide, "Check your read against the evidence", 1.88, 1.62, 10.35, 0.65, {
    fontFace: "Aptos Display", fontSize: 31, bold: true, color: C.white,
  });
  addText(slide, "Expected output \u2014 one valid example", 1.9, 2.28, 9.9, 0.26, {
    fontSize: 16, bold: true, color: C.white,
  });
  addText(slide, "Your table's rows, columns, and wording can differ. What matters is the reasoning underneath.", 1.9, 2.56, 9.9, 0.3, {
    fontSize: 12.5, color: DARK_MUTED,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 2.9, w: 5.72, h: 1.9,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: exercise.accent, transparency: 55, width: 1.1 },
  });
  addText(slide, "SAMPLE DECISION TABLE", 1.06, 2.98, 5.3, 0.16, {
    fontSize: 10, bold: true, color: exercise.accent, charSpacing: 0.7,
  });
  addText(slide, "illustrative \u2014 not a template to match", 1.06, 3.13, 5.3, 0.13, {
    fontSize: 7.5, italic: true, color: DARK_MUTED,
  });
  const cols = [
    { x: 1.06, w: 1.9 },
    { x: 2.96, w: 1.75 },
    { x: 4.71, w: 1.73 },
  ];
  ["CATEGORY", "RULE", "RESULT"].forEach((label, i) => {
    addText(slide, label, cols[i].x, 3.29, cols[i].w, 0.18, {
      fontSize: 8.5, bold: true, color: DARK_MUTED, charSpacing: 0.5,
    });
  });
  exercise.expectedRows.forEach((row, i) => {
    const y = 3.52 + i * 0.24;
    row.forEach((cell, ci) => {
      addText(slide, cell, cols[ci].x, y, cols[ci].w, 0.22, {
        fontSize: 9.3, color: ci === 2 ? C.white : "DDE3EA", bold: ci === 2,
      });
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.86, y: 2.9, w: 5.72, h: 1.9,
    rectRadius: 0.08,
    fill: { color: "32191B" },
    line: { color: "FF7B72", transparency: 52, width: 1.1 },
  });
  addText(slide, "AT LEAST TWO MEANINGFUL GAPS", 7.1, 3.0, 5.3, 0.2, {
    fontSize: 10, bold: true, color: "FF7B72", charSpacing: 0.5,
  });
  exercise.gapsFound.forEach((gap, i) => {
    const y = 3.32 + i * 0.72;
    addText(slide, String(i + 1), 7.1, y, 0.28, 0.26, {
      fontSize: 12, bold: true, color: "FF7B72",
    });
    addText(slide, gap.title, 7.46, y - 0.02, 4.95, 0.26, {
      fontSize: 12.5, bold: true, color: C.white,
    });
    addText(slide, gap.body, 7.46, y + 0.24, 4.95, 0.42, {
      fontSize: 10.5, color: DARK_MUTED, valign: "top", breakLine: true,
    });
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 4.98, w: 11.76, h: 0.66,
    rectRadius: 0.08,
    fill: { color: "211633" },
    line: { color: exercise.accent, transparency: 45, width: 1 },
  });
  addText(slide, "THE LESSON", 1.06, 5.06, 1.6, 0.18, {
    fontSize: 9.5, bold: true, color: exercise.accent, charSpacing: 0.6,
  });
  addText(slide, exercise.learningTakeaway, 1.06, 5.24, 11.3, 0.36, {
    fontSize: 10.8, color: C.white, valign: "top", breakLine: true,
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.82, y: 5.8, w: 11.76, h: 0.5,
    rectRadius: 0.06,
    fill: { color: DARK_SURFACE },
    line: { color: exercise.accent, transparency: 68, width: 1 },
  });
  addText(slide, "NEXT", 1.1, 5.93, 0.58, 0.2, {
    fontSize: 9.5, bold: true, color: exercise.accent, charSpacing: 0.6,
  });
  addFlowArrow(slide, 1.82, 5.88, 0.35, exercise.accent);
  addText(slide, exercise.next, 2.5, 5.88, 9.55, 0.3, {
    fontSize: 14.5, bold: true, color: C.white,
  });
  addExerciseProgress(slide, exercise.number, exercise.accent, false);
  slide.addNotes(`Purpose
Prove the exercise worked by matching real evidence, not by repeating advice.

Ask first
${exercise.debrief}

Expected output \u2014 one valid example
The slide's 5-row table and two gaps are a sample, not a template to match. docs/challenges.md only asks for "a small decision table," so grade against three criteria only: (1) a correct, policy-driven decision flow, (2) grounding in the supplied policy, evaluator, and starter tests \u2014 file references or equivalent evidence, and (3) at least two meaningful starter-test gaps identified (the slide shows two: no travel-cap test, no trim/case-normalization test).

Equally valid alternatives
An 11-row table that adds a "Current .NET evaluator" column comparing policy to today's implementation, or a prose gap analysis instead of a table, are equally valid. Do not grade row count, extra columns, ordering, or exact wording \u2014 assess substance, not presentation.

Learning takeaway
${exercise.learningTakeaway}

Watch for
${exercise.avoid}

Transition
${exercise.next}.`);
  return slide;
}

module.exports = {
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
};

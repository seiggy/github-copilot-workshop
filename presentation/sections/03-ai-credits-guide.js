const {
  pptx,
  C,
  DARK_SURFACE,
  addText,
  addBaseSlide,
  addCard,
} = require("../lib/deck");

module.exports = function buildAiCreditsGuide() {
{
  const slide = addBaseSlide("How GitHub AI Credits are consumed and priced", "AI usage", true,
    "Purpose\nExplain usage-based billing before discussing ways to reduce usage: input, cached input, and output tokens enter the selected model's pricing layer, and AI Credits are the resulting usage meter.\n\nPlain-language definition\nGitHub Copilot applies the selected model's rate to each token category and reports the result as AI Credits. The public list-price guide of one AI Credit per $0.01 USD is only a rough reference; enterprise agreements and discounts vary.\n\nPresenter focus\nLegacy premium requests counted interactions. Usage-based billing meters the token categories processed by the selected model. Paid plans include an allowance. Code completions and Next Edit Suggestions do not consume AI Credits on paid plans. Ask, Plan, Agent, CLI, cloud agent, Spaces, Spark, and third-party agents can consume credits.\n\nLive check\nOpen the current GitHub model-pricing page to compare category rates by model, then show the resulting AI Credits in Billing / Usage or /chronicle cost tips.\n\nSource\nhttps://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing\n\nTransition\nNow use this pricing model to reduce AI credit usage.");

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 1.43, w: 4.55, h: 2.14,
    rectRadius: 0.08,
    fill: { color: DARK_SURFACE },
    line: { color: "30363D", width: 1 },
  });
  addText(slide, "TOKEN CATEGORIES", 0.96, 1.58, 2.0, 0.24, {
    fontSize: 10, bold: true, color: C.purple2,
  });
  [
    ["INPUT", "prompt + context", 0.95, C.purple2],
    ["CACHED", "reused context", 2.32, C.green2],
    ["OUTPUT", "response + code", 3.69, C.cyan],
  ].forEach(([label, caption, x, accent]) => {
    slide.addShape(pptx.ShapeType.ellipse, {
      x, y: 1.92, w: 1.05, h: 1.05,
      fill: { color: accent },
      line: { color: accent },
    });
    addText(slide, label, x, 2.25, 1.05, 0.3, {
      fontSize: 12, bold: true, align: "center", color: C.white,
    });
    addText(slide, caption, x - 0.08, 3.08, 1.21, 0.28, {
      fontSize: 10.5, align: "center", color: "B1BAC4",
    });
  });

  slide.addShape(pptx.ShapeType.rightArrow, {
    x: 5.43, y: 2.26, w: 0.48, h: 0.5,
    fill: { color: C.purple2 },
    line: { color: C.purple2, width: 0.75 },
  });
  slide.addShape(pptx.ShapeType.roundRect, {
    x: 6.03, y: 1.67, w: 2.82, h: 1.68,
    rectRadius: 0.08,
    fill: { color: "21262D" },
    line: { color: C.purple2, width: 1.75 },
  });
  addText(slide, "SELECTED MODEL", 6.29, 1.9, 2.3, 0.23, {
    fontSize: 10, bold: true, align: "center", color: C.purple2,
  });
  addText(slide, "MODEL PRICING", 6.18, 2.22, 2.52, 0.4, {
    fontSize: 20, bold: true, align: "center", color: C.white,
  });
  addText(slide, "Rates applied to each token category", 6.25, 2.73, 2.38, 0.34, {
    fontSize: 10.5, align: "center", color: "B1BAC4",
  });
  slide.addShape(pptx.ShapeType.rightArrow, {
    x: 9.04, y: 2.26, w: 0.48, h: 0.5,
    fill: { color: C.cyan },
    line: { color: C.cyan, width: 0.75 },
  });
  slide.addShape(pptx.ShapeType.ellipse, {
    x: 9.7, y: 1.62, w: 1.78, h: 1.78,
    fill: { color: C.purple2 },
    line: { color: C.purple2, width: 1.5 },
  });
  addText(slide, "AI", 9.7, 2.02, 1.78, 0.44, {
    fontSize: 28, bold: true, align: "center", color: C.white,
  });
  addText(slide, "CREDIT", 9.7, 2.49, 1.78, 0.24, {
    fontSize: 11, bold: true, align: "center", color: C.white,
  });
  addText(slide, "USAGE\nMETER", 11.7, 2.07, 1.0, 0.72, {
    fontSize: 13, bold: true, align: "center", color: C.cyan, breakLine: true,
  });
  addText(slide, "Public list-price guide: 1 AI credit = $0.01 USD  •  Enterprise pricing may vary", 5.98, 3.49, 6.65, 0.26, {
    fontSize: 9, align: "right", color: "B1BAC4",
  });

  slide.addShape(pptx.ShapeType.roundRect, {
    x: 0.72, y: 3.89, w: 12.0, h: 0.46,
    rectRadius: 0.05,
    fill: { color: "211633" },
    line: { color: C.purple2, width: 1.25 },
  });
  addText(slide, "LEGACY: REQUESTS COUNTED   →   UBB: TOKENS METERED BY CATEGORY", 0.84, 3.97, 11.76, 0.3, {
    fontSize: 12.5, bold: true, align: "center", color: C.white,
  });

  [
    {
      title: "Included with paid plans",
      body: "Code completions\nNext Edit Suggestions\nuse 0 AI Credits",
      icon: "0",
      accent: C.green2,
    },
    {
      title: "Consumes AI Credits",
      body: "Ask • Plan • Agent\nCLI • cloud agent • Spaces\nSpark • third-party agents",
      icon: "$",
      accent: C.purple2,
    },
    {
      title: "Check usage",
      body: "Confirm current model pricing\nCheck Billing / Usage\nReview allowance + usage",
      icon: "?",
      accent: C.amber,
    },
  ].forEach((card, i) => addCard(slide, {
    ...card,
    x: 0.72 + i * 4.04,
    y: 4.68,
    w: 3.76,
    h: 1.82,
    fill: DARK_SURFACE,
    titleColor: C.white,
    bodyColor: "DDE3EA",
  }));
  addText(slide, "Pricing reference: GitHub Copilot models and pricing • July 2026", 0.82, 6.66, 11.7, 0.22, {
    fontSize: 9.5, bold: true, align: "center", color: "B1BAC4",
  });
}
};

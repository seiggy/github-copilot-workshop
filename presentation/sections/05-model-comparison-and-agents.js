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
  const slide = addBaseSlide("Build your own Skill with /create-skill", "Skills", true,
    "You do not have to write SKILL.md by hand. The /create-skill command scaffolds the folder and file from a plain description. Exercise 5 uses it to build a test-report viewer plus a script that runs every check.");
  addSectionBand(slide, "Describe the skill; let Copilot scaffold and wire the steps", C.purple2);
  addThreeCards(slide, [
    {
      index: "1",
      title: "Describe it",
      body: "Run /create-skill in VS Code, the Copilot CLI, or the Copilot app. Say what the skill should do and when Copilot should use it.",
      accent: C.purple2,
    },
    {
      index: "2",
      title: "Review the files",
      body: "Copilot writes SKILL.md and any helper scripts. Read them before you trust them, the same as an installed skill.",
      accent: C.cyan,
    },
    {
      index: "3",
      title: "Wrap the steps",
      body: "Point the skill at one script that runs every test command. One shared script saves tokens over listing each step every time.",
      accent: C.green2,
    },
  ], 1.9, 4.4);
}

addExerciseStart(exercises[4]);
addExerciseDebrief(exercises[4]);

addExerciseStart(exercises[5]);
addExerciseDebrief(exercises[5]);

};

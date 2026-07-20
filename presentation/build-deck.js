const { pptx } = require("./lib/deck");
const exercises = require("./content/exercises");

[
  require("./sections/01-welcome"),
  require("./sections/02-developer-surfaces"),
  require("./sections/03-models-and-prompts"),
  require("./sections/04-customization-and-tests"),
  require("./sections/05-model-comparison-and-agents"),
  require("./sections/06-safe-delivery"),
  require("./sections/07-engineer-close"),
  require("./sections/08-leadership-appendix"),
].forEach((buildSection) => buildSection(exercises));

async function main() {
  const fileName = process.env.PPTX_OUTPUT || "GitHub-Copilot-Solution-Optimization.pptx";
  await pptx.writeFile({
    fileName,
  });
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

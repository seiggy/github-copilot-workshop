# Facilitator guide

## Four-hour agenda

| Time | Session |
|---|---|
| 00:00-00:15 | Outcomes, exercise map, and language-lane choice |
| 00:15-00:50 | Copilot tools: App, CLI, VS Code, and Visual Studio |
| 00:50-01:30 | Work modes, models, AI usage, and clear requests |
| 01:30-02:00 | Exercises 1-2 with debriefs |
| 02:00-02:30 | Reusable guidance: instructions, prompt files, Skills, agents, and MCP |
| 02:30-03:15 | Exercises 3-6 with debriefs |
| 03:15-03:50 | Safe use, Exercises 7-8, and pull-request evidence |
| 03:50-04:00 | Engineer next step and workshop close |

Each exercise has a dedicated **Exercise** slide to leave on screen for five minutes and a matching **Debrief** slide to reveal afterward. Do not advance to the debrief until participants stop working.

## Delivery stance

- Use **Auto** or a fast model for routine work with clear limits. Use deeper reasoning for unclear problems, architecture, high-risk changes, or a failed limited attempt.
- Keep one task per conversation. Supply relevant files, a clear contract, and a stopping condition.
- Agents are for work that spans several clear steps and can be checked independently. Ask is usually enough for an explanation or one small change.
- Keep the model, reasoning setting, files, and tools stable during a task unless evidence shows the current approach is failing.
- Human review, security judgment, expected test outcomes, and production accountability are never delegated.

## Optional leadership appendix: current billing caveat

GitHub moved current plans to usage-based **AI Credits** on June 1, 2026. One credit represents $0.01 USD; token rates vary by model, cached input is cheaper, and Auto model selection currently receives a discount. Legacy premium-request multipliers remain only for eligible annual-plan holdouts.

Do not teach fixed model prices from memory. Before each delivery, verify the live plan allowance and model-pricing pages because pricing, models, discounts, and preview features are explicitly subject to change.

## Agents window talking points

The VS Code Agents window is a preview, agent-first surface across workspaces. Demonstrate:

1. Sessions grouped by workspace.
2. Local, background, and cloud execution tradeoffs.
3. Side-by-side session comparison.
4. The Changes pane for diff review.
5. Customizations and custom agents.
6. Handoffs and parallel, isolated subagents when available.

Contrast it with the code-first Chat view, which stays close to one workspace and inline code review.

## Cross-surface feature talking points

- **GitHub Copilot App:** My work, Automations, Sessions, Plan/Interactive modes, and shared canvases for plans, PRs, terminals, and browser work.
- **Copilot CLI:** interactive sessions, `/review`, `/pr`, `/fleet`, local autopilot, `/delegate` to the cloud agent, Skills, custom agents, MCP, and session credit limits.
- **VS Code:** completions, Next Edit Suggestions, Chat, Agents window, local/background/cloud agents, custom agents, handoffs, subagents, Skills, prompt files, MCP, and plugins.
- **Visual Studio 2026:** agent/plan modes plus IDE-native `@debugger`, `@git`, `@profiler`, `@test`, modernization agents, Skills in v18.5+, and MCP.

Feature availability varies by plan, organization policy, version, and preview status. Demonstrate the installed product rather than promising every feature.

## Customization stack

| Need | Use |
|---|---|
| Always-on repository rules | `.github/copilot-instructions.md` |
| Rules for matching paths | `.github/instructions/*.instructions.md` with `applyTo` |
| Nearest directory-owned agent rules | `AGENTS.md` |
| Reusable manual prompt | `.github/prompts/*.prompt.md` |
| Portable capability with instructions, scripts, and resources | `.github/skills/<name>/SKILL.md` |
| A named role with model/tool restrictions and handoffs | `.github/agents/*.agent.md` |
| External systems and actions | MCP |

Repository-wide and matching path instructions combine. The nearest `AGENTS.md` in the directory tree wins rather than merging every ancestor. Custom instructions affect Chat and agent workflows, not inline ghost-text completions.

## Skills talking points

Agent Skills use the open `SKILL.md` standard. A skill directory contains required `name` and `description` frontmatter plus instructions and optional scripts/resources. Copilot loads a skill when its description matches the task; users can also inspect or invoke available Skills from supported surfaces.

Supported surfaces include the GitHub Copilot App, Copilot CLI, cloud agent, code review, VS Code agent mode, Visual Studio 2026 v18.5+, and JetBrains. Support and discovery UI vary by product version.

## Model-comparison exercise

Teach model selection as an experiment:

1. Hold the prompt, context, reasoning level, and acceptance checks constant.
2. Run the same bounded task in two fresh sessions.
3. Score correctness, scope discipline, verification quality, latency, and credits.
4. Record a team-local rule, then retest it as models change.

Use **Auto** as the default where available. Choose a fast model for simple repetitive work, an agentic coding model for coordinated implementation, and a reasoning model for ambiguous debugging or architecture. Avoid memorizing a permanent ranking.

## Exercise answer key

The starter lanes intentionally omit three behaviors:

1. Normalize with `strip().lower()` in Python or `Trim().ToLowerInvariant()` in .NET.
2. Reject travel above `250` when `receipt_reference`/`ReceiptReference` is null, empty, or whitespace, while preserving the `500` cap.
3. Evaluate every item in batch order rather than only the first.

The employee note is already ignored. Exercise 7 verifies that notes cannot change a decision; it should not require production changes.

## Debrief questions

- What context did you remove without reducing answer quality?
- Which task justified an agent or stronger model? Which did not?
- What evidence caused you to escalate?
- Where did generated tests need human correction?
- What will your team put in repository instructions versus a prompt?
- Which usage budget or policy belongs at organization, cost-center, user, or session level?

## Optional leadership appendix: adoption follow-through

Ask each team to leave with three commitments:

1. A default model/surface rule.
2. A shared request pattern: `Goal | Scope | Expected behavior | Constraints | Result | Check`.
3. A monthly review of adoption, acceptance rate, cycle time, escaped defects, and AI-credit spend per useful outcome.

## Official sources

- [AI Credits and usage-based billing](https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-individuals)
- [Models and pricing](https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing)
- [Legacy request multipliers](https://docs.github.com/en/copilot/reference/copilot-billing/request-based-billing-legacy/model-multipliers-for-annual-plans)
- [Budgets for usage-based billing](https://docs.github.com/en/copilot/concepts/billing/budgets-for-usage-based-billing)
- [Optimize AI usage](https://docs.github.com/en/copilot/tutorials/optimize-ai-usage)
- [Model comparison](https://docs.github.com/en/copilot/reference/ai-models/model-comparison)
- [Auto model selection](https://docs.github.com/en/copilot/concepts/models/auto-model-selection)
- [Prompt engineering](https://docs.github.com/en/copilot/concepts/prompting/prompt-engineering)
- [Responsible use](https://docs.github.com/en/copilot/responsible-use)
- [Responsible use of agents](https://docs.github.com/en/copilot/responsible-use/agents)
- [VS Code agent overview](https://code.visualstudio.com/docs/agents/overview)
- [VS Code Agents window](https://code.visualstudio.com/docs/agents/agents-window)
- [VS Code agent types](https://code.visualstudio.com/blogs/2026/02/05/multi-agent-development)
- [VS Code subagents](https://code.visualstudio.com/docs/agents/subagents)
- [VS Code custom agents](https://code.visualstudio.com/docs/agent-customization/custom-agents)
- [VS Code Agent Skills](https://code.visualstudio.com/docs/agent-customization/agent-skills)
- [VS Code customization concepts](https://code.visualstudio.com/docs/agents/concepts/customization)
- [VS Code custom instructions](https://code.visualstudio.com/docs/agent-customization/custom-instructions)
- [GitHub Copilot App getting started](https://docs.github.com/en/copilot/how-tos/github-copilot-app/getting-started)
- [Copilot CLI reference](https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-command-reference)
- [About Agent Skills](https://docs.github.com/en/copilot/concepts/agents/about-agent-skills)
- [Customization cheat sheet](https://docs.github.com/en/copilot/reference/customization-cheat-sheet)
- [Supported AI models](https://docs.github.com/en/copilot/reference/ai-models/supported-models)
- [Visual Studio specialized agents](https://learn.microsoft.com/en-us/visualstudio/ide/copilot-specialized-agents)
- [Visual Studio Agent Skills](https://learn.microsoft.com/en-us/visualstudio/ide/copilot-agent-skills)
- [Research, plan, and iterate](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/research-plan-iterate)
- [Review Copilot output](https://docs.github.com/en/copilot/how-tos/copilot-on-github/use-copilot-agents/review-copilot-output)

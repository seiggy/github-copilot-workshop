# Interactive exercises

This workshop has eight short exercises. Each one should take about five minutes.

Pick one lane and stay in it for every exercise:

- **.NET lane** — the C# project under `dotnet/`
- **Python lane** — the project under `python/`

Every exercise uses the same expense policy. You can read it in `spec/expense-policy.md`. That file is the source of truth. When you are unsure what the correct behavior is, read that file first.

## Before you start

Set up the lane you chose. You only do this once.

- **.NET lane:** Install the .NET 10 SDK. That is all you need — the tools you use later (like `dotnet format`) come with it.
- **Python lane:** Install [uv](https://docs.astral.sh/uv/), then run `uv sync` from the `python/` folder:

  ```powershell
  cd python
  uv sync
  ```

  This reads `pyproject.toml`, installs the correct Python version, creates a `.venv`, and installs the tools you need later (like `ruff`). Run Python commands in this lane with `uv run` (for example, `uv run python -m unittest discover -s tests`), so they use this environment.

## How to write a request to Copilot

Each exercise gives you an example prompt to send to Copilot. The prompts use six labels. You do not need all six every time. Use the ones that make your request clear.

- **Goal** — what you want to achieve.
- **Scope** — which files Copilot may read or change.
- **Expected behavior** — how the code should behave when it is correct.
- **Constraints** — rules Copilot must follow (for example, "add no new libraries").
- **Result** — what Copilot should give back to you.
- **Check** — how you will confirm the work is correct.

The prompts are examples. Read each one and change it to fit your lane. Copilot does not understand the word "lane", so name your project by its folder inside every prompt. The examples below use the `dotnet/` project; if you chose the Python lane, change `dotnet/` to `python/`.

## Exercise 1 - Explain the decision flow

**What you learn:** Give Copilot only the files it needs. A smaller context gives a clearer answer.

In this exercise you ask Copilot to explain how the code decides a single expense claim. You do not change any code.

Tell Copilot to read these three files:

1. The policy: `spec/expense-policy.md`
2. The evaluator in your lane (the file that decides each claim)
3. One starter test file in your lane

Example prompt (change the dotnet/ to python/ if you're using Python.):

```text
Goal: Explain how one expense claim is decided.
Scope: The policy in spec/, plus the evaluator and starter tests in the dotnet/ project.
Result: A short decision table, two tests that are missing, and the file references you used.
Constraints: Do not edit any files. Do not invent rules that are not in the policy.
```

**Done when:** You can explain the decision flow in your own words and name two tests that are missing.

## Exercise 2 - Fix category matching

**What you learn:** Find one clear cause before you change any code.

There is a bug to fix. A valid claim with the category `" Travel "` (with a space on each side) and the amount `200` is rejected. It should be accepted.

Follow these steps:

1. Ask Copilot for one likely cause. Ask it to point to the exact line in the code that shows the cause.
2. Add one test that fails because of the bug.
3. Make the smallest fix. Fix it in the one shared place that every caller passes through, so every caller is fixed at the same time.

Example prompt (change the dotnet/ to python/ if you're using Python.):

```text
Goal: Explain why " Travel " at 200 is rejected, then fix it.
Scope: The evaluator and one starter test file in the dotnet/ project.
Expected behavior: Remove the extra spaces around the category, and compare it without caring about upper or lower case.
Constraints: Give one likely cause. Do not change public types. Do not refactor unrelated code.
Result: The cause, one new test, and the smallest fix.
Check: Run the starter tests for the dotnet/ project.
```

**Done when:** The existing tests still pass, and new tests for mixed case (like `travel`) and for extra spaces (like `" Travel "`) also pass.

## Exercise 3 - Plan tests at rule limits

**What you learn:** Copilot can suggest test cases, but you decide the correct answer from the policy.

A **boundary** is the exact value where a rule changes its decision. For example, if a rule rejects any amount above `$75`, then `$75` and `$75.01` are the two boundary values worth testing.

Test only the rules that already work in the starter code. (The travel receipt rule is not built yet; you add and test it in Exercise 6.)

Follow these steps:

1. Ask Copilot for a table of test cases. Ask for no more than eight rows. Cover these values:

   - `$75` and `$75.01` (a meal)
   - `$100` and `$100.01` (software)
   - `$500` and `$500.01` (travel)
   - one negative amount
   - one unknown category

2. For every row, decide the correct result yourself. Check each answer against `spec/expense-policy.md`. Do this before you ask Copilot to write any test code. If a row's expected result is wrong, fix it now.

3. Give Copilot your reviewed table and ask it to turn each row into a real test in your lane's starter test file. Example prompt:

   ```text
   Goal: Turn my reviewed table into tests, then run them.
   Scope: One new test file in the dotnet/ project. Do not change the evaluator.
   Expected behavior: One test per row, using the exact expected results in my table.
   Constraints: Follow the existing test style. Add no dependencies.
   Result: The new tests plus the command output from running them.
   Check: Run the tests for the dotnet/ project and show me the result.
   ```

4. Run the tests yourself as well, so you see them pass with your own eyes.

**Done when:** Your new tests run and pass, and the table would catch a mistake where someone changes `>` (greater than) to `>=` (greater than or equal to).

## Exercise 4 - Install an Agent Skill

**What you learn:** Add a ready-made skill so Copilot gains a new ability on its own.

An **Agent Skill** is a folder that holds one file named `SKILL.md`. That file has a short header (a `name` and a `description`) and a set of instructions. When your request matches the `description`, Copilot loads the skill by itself. You do not have to name the file. Skills for this repository live in `.github/skills/<skill-name>/`.

In this exercise you install a skill called **Anti-UI Slop**. It pushes Copilot to build product-specific interfaces instead of generic ones, and it enforces a "finish gate" that blocks a UI from being called done until it passes real checks.

1. Open the skill page: <https://awesome-copilot.github.com/skill/anti-ui-slop/>. The source is the `github/awesome-copilot` repository, at `skills/anti-ui-slop/SKILL.md`.
2. On the skill page, click the **Download ZIP** button and save the archive (for example, to your `Downloads` folder).
3. Extract the ZIP into your repository's skills folder so the file lands at `.github/skills/anti-ui-slop/SKILL.md`. Run these from the repository root, adjusting the ZIP path to wherever your browser saved it:
   - PowerShell:

     ```powershell
     New-Item -ItemType Directory -Force -Path .github\skills | Out-Null
     Expand-Archive -Path $HOME\Downloads\anti-ui-slop.zip -DestinationPath .github\skills\ -Force
     ```

   - bash:

     ```bash
     mkdir -p .github/skills
     unzip ~/Downloads/anti-ui-slop.zip -d .github/skills/
     ```

   Confirm the result is exactly `.github/skills/anti-ui-slop/SKILL.md`. If the ZIP unpacked `SKILL.md` on its own, create the `.github/skills/anti-ui-slop/` folder and move `SKILL.md` into it. If it created an extra nested folder, move the `anti-ui-slop/` folder up one level.
4. Read the `SKILL.md` file before you trust it. Make sure the instructions are safe and match what you expect.
5. Reload the window in VS Code, or restart your CLI session, so Copilot sees the new skill.

**Done when:** The `anti-ui-slop` skill folder is under `.github/skills/` with its `SKILL.md` inside, and Copilot uses it when you make a UI request.

## Exercise 5 - Create a Skill with /create-skill

**What you learn:** You can ask Copilot to build a skill for you. You do not have to write the `SKILL.md` file by hand.

`/create-skill` is a built-in command in VS Code, the Copilot CLI, and the GitHub Copilot app. You run the command, describe the skill you want, and Copilot scaffolds the skill folder and its `SKILL.md` for you.

In Exercise 4 you installed a skill that someone else wrote. Now you make your own with `/create-skill`.

Build a **test-report viewer** skill. When you ask Copilot to check a project's tests, this skill should:

- run that project's tests,
- write a single HTML dashboard that lists every test case,
- show a clear pass or fail mark for each test,
- show the error details for each failure, and
- add a suggestion for each failure — **"Fix test"** if the test looks wrong, or **"Fix code"** if the code looks wrong.

The skill should also create a small script (`run-tests.ps1` for PowerShell, or `run-tests.sh` for bash) that runs both test projects — the starter checks and the acceptance checks — for your chosen project in one command. This shows a second way skills save tokens: instead of Copilot writing out several test commands every time, it calls one script that runs every step.

Follow these steps:

1. Run `/create-skill` in your Copilot client (VS Code, CLI, or the GitHub Copilot app).
2. When it asks what the skill should do, paste the description below.
3. Read the generated `SKILL.md` and the generated script before you trust them. Confirm the skill is saved under `.github/skills/test-report-viewer/`.
4. Reload the window in VS Code, or restart your CLI session, so Copilot loads the new skill.

```text
Goal: Create a skill named test-report-viewer.
Scope: The new .github/skills/test-report-viewer/ folder only.
Expected behavior: When I ask to check the tests in a project, the skill runs that project's tests, then writes one HTML dashboard that:
  - lists every test case,
  - shows a clear pass or fail mark for each test,
  - shows the error details for each failure, and
  - suggests "Fix test" or "Fix code" for each failure, based on whether the test or the code looks wrong.
Also create a script (run-tests.ps1 for PowerShell and run-tests.sh for bash) that runs both the starter checks and the acceptance checks for the dotnet/ project in one command, and have the skill call that script instead of running each command.
Constraints: Add no dependencies. Save the dashboard as one .html file under docs/. Do not edit the evaluator or the tests.
Result: One SKILL.md plus the run-tests script, which Copilot loads when I ask it to check tests.
Check: Ask Copilot to check the tests in the dotnet/ project, then confirm the skill runs the script and produces the HTML dashboard.
```

**Done when:** `/create-skill` produced a `SKILL.md` and a `run-tests` script under `.github/skills/`, and asking Copilot to check the tests runs the script and creates the HTML dashboard.

## Exercise 6 - Finish the policy and view the results

**What you learn:** Make a real, test-checked change, then use the skill you built to see the results.

Two behaviors are still missing from the evaluator:

1. **The travel receipt rule** (rule 6 in the policy).
2. **Batch evaluation** (rule 8 in the policy).

```text
Goal: Implement the travel receipt rule and batch evaluation.
Scope: The evaluator and its tests in the dotnet/ project.
Expected behavior:
  - A travel claim above $250 needs a receipt that has text. A claim of exactly $250 does not need one.
  - Batch evaluation returns one result per claim, in the same order as the input, and keeps going after an invalid claim.
Constraints: Keep the public types. Add no dependencies. Keep the existing $500 travel limit.
Result: New tests, and the smallest production change that makes them pass.
Check: Run the starter checks and the acceptance checks for the dotnet/ project. Stop when they pass.
```

Read Copilot's plan before you let it edit. Then check every line it changes.

When the checks pass, ask Copilot to check the tests again so the **test-report viewer** skill from Exercise 5 runs and shows your new tests as green in the HTML dashboard.

**Done when:** The acceptance checks for your lane pass, and the changes stay inside the evaluator and its tests.

## Exercise 7 - Enforce code style with a hook

**What you learn:** Turn a manual style check into an automatic one, so Copilot's code always matches your formatting rules.

A **hook** is a command that Copilot runs automatically at a certain moment (called an *event*). Hooks for this repository are JSON files in the `.github/hooks/` folder. In this exercise you use the **`agentStop`** event, which fires when Copilot finishes answering your prompt. You wire it to a formatter so that every time Copilot completes a task, the code is checked against your style rules right away.

Each lane has its own formatter:

- **dotnet/ project:** `dotnet format`. Run it with `--verify-no-changes` to check without editing — it fails if any file is not formatted. The style rules live in an `.editorconfig` file.
- **python/ project:** [`ruff`](https://docs.astral.sh/ruff/). Run `ruff check` for lint rules and `ruff format --check` for formatting. The rules live in a `ruff.toml` file.

Work in two parts.

**Part 1 - Add the style config for your lane.**

This repository already ships ready-made config files in the `docs/` folder. Copy the one for your lane into your project so the formatter can find it. You do not have to write the rules yourself.

1. Copy the config for your lane next to the code:
   - dotnet/ project:

     ```powershell
     Copy-Item docs\.editorconfig dotnet\.editorconfig
     ```

   - python/ project:

     ```powershell
     Copy-Item docs\ruff.toml python\ruff.toml
     ```

2. Run the formatter once by hand to confirm it finds the config and reports a clean result:
   - dotnet/ project: `dotnet format dotnet\ExpensePolicy.slnx --verify-no-changes`
   - python/ project: run from the `python/` folder: `uv run ruff check .` and `uv run ruff format --check .`

**Part 2 - Install the `agentStop` hook for your lane.**

This repository ships a ready-made hook and its scripts in the `docs/` folder — one set per lane. You do not write the hook yourself; you copy the set for your path into `.github/hooks/` so Copilot loads it:

- dotnet/ project → `docs/hooks-dotnet/` (contains `hooks.json`, `verify-format.ps1`, `verify-format.sh`)
- python/ project → `docs/hooks-python/` (contains `hooks.json`, `verify-lint.ps1`, `verify-lint.sh`)

The `hooks.json` wires the `agentStop` event to a script. The `.ps1` (Windows) and `.sh` (macOS/Linux) scripts do the same job for each shell: run your lane's check, and if it finds problems, **block** Copilot from finishing and hand the results back as a prompt so Copilot fixes them; if everything is clean, they return **allow** and the turn ends normally.

1. Copy the hook set for your lane into `.github/hooks/`:
   - dotnet/ project:

     PowerShell:

     ```powershell
     New-Item -ItemType Directory -Force -Path .github\hooks | Out-Null
     Copy-Item docs\hooks-dotnet\* .github\hooks\ -Force
     ```

     bash:

     ```bash
     mkdir -p .github/hooks
     cp docs/hooks-dotnet/* .github/hooks/
     chmod +x .github/hooks/verify-format.sh
     ```

   - python/ project:

     PowerShell:

     ```powershell
     New-Item -ItemType Directory -Force -Path .github\hooks | Out-Null
     Copy-Item docs\hooks-python\* .github\hooks\ -Force
     ```

     bash:

     ```bash
     mkdir -p .github/hooks
     cp docs/hooks-python/* .github/hooks/
     chmod +x .github/hooks/verify-lint.sh
     ```

2. Open the copied `.github/hooks/hooks.json` and read it against the official [hooks reference](https://docs.github.com/en/copilot/reference/hooks-reference). Confirm it uses the `agentStop` event and points at the script for your shell (`powershell` for Windows, `bash` for macOS/Linux).

3. Start a new Copilot session so it picks up the hook, then ask Copilot to make a small edit that breaks your lane's style rules. When Copilot finishes, the `agentStop` hook runs the check, blocks the turn, and feeds the problems back so Copilot corrects them before it stops.

**Done when:** After copying the hook set for your lane, an edit that breaks your style rules makes the `agentStop` hook block Copilot and report the problems automatically — without you running the formatter or linter yourself.

## Exercise 8 - Showcase the architecture with your Skill

**What you learn:** Use an installed skill to turn code into a clean, product-specific visual — not generic UI slop.

Use the **Anti-UI Slop** skill you installed in Exercise 4. Ask Copilot to build a single, self-contained HTML page that shows the architecture of your lane's project in a visual way (boxes, layers, and the flow of a claim through the evaluator). The skill should push Copilot to inspect the real code first, ground every element in a real file, and run its finish gate before calling the page done. Keep it focused on your lane — do not diagram the whole repository.

```text
Goal: Build a clean, self-contained HTML page that visually showcases the architecture of the dotnet/ project.
Scope: The evaluator in the dotnet/ project and spec/expense-policy.md.
Expected behavior: Use the Anti-UI Slop skill. Inspect the real code first, then produce one HTML file that shows the components and the flow of a claim through the evaluator, including the receipt rule from Exercise 6. Run the skill's finish gate before finishing.
Constraints: One self-contained HTML file (inline CSS, no external dependencies or network calls). Show only real components and branches. Invent no rules. Save the output in the docs/ folder.
Result: A single HTML page that renders a product-specific architecture view, plus a short note on the evidence behind each element.
Check: Open the HTML file in a browser. Every box and arrow points to a real file or line in the evaluator, and the page passes the skill's finish gate.
```

For the python/ project, swap the lane: point the scope at the evaluator in the `python/` project and the same spec file.

**Done when:** Copilot uses the Anti-UI Slop skill to produce a self-contained HTML page that visualizes your lane's real architecture, it renders in a browser, and you can name the file or line behind each part of it.

## Final checks

Run the acceptance checks for your lane. These confirm the workshop is complete. Run only the block for the lane you chose.

```powershell
dotnet test dotnet\acceptance\ExpensePolicy.Acceptance

Push-Location python
python -m unittest discover -s acceptance -v
Pop-Location
```

Only your chosen lane needs to pass. You do not need to complete both lanes.

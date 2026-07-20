<!-- Slide number: 1 -->

![Cinematic AI-assisted software engineering workspace with branching agent workflows](Image0.jpg)

4-HOUR ENGINEERING WORKSHOP
GitHub Copilot
Practical Engineering
CLEAR TASKS  |  TESTED CHANGES  |  HUMAN REVIEW
Choose the right Copilot tool for each task.
APP  |  CLI  |  VS CODE  |  VISUAL STUDIO 2026
Current guidance: July 2026
01
GitHub Copilot Practical Engineering

### Notes:
Purpose
Welcome engineers and set a practical tone.

Presenter focus
This workshop is about clear tasks, tested changes, and human review. Product features are examples, not the goal.

Audience check
Ask participants to choose the .NET or Python lane now. They should stay in that lane for all exercises.

Transition
Explain what participants should be able to do by the end.

<!-- Slide number: 2 -->
What you will be able to do

OUTCOMES

Outcome: a clear, tested workflow that your team can repeat

Finish work faster
Improve confidence
Control AI usage

>>
OK
$
Choose the right tool
Choose a suitable model
Reduce repeated work
Read the policy first
Use tests as evidence
Review every change
Match model to task
Share useful context only
Keep agent tasks small
02
GitHub Copilot Practical Engineering

### Notes:
Ask participants to choose the outcome that matters most in their daily engineering work. Revisit it on the final action slide.

<!-- Slide number: 3 -->
Four hours of short lessons and practice

AGENDA
00:00
00:15
00:50
01:30
02:00
02:30
03:15
03:50
Start
Choose
Ask
Practice
Reuse
Build
Review
Apply

1
2
3
4
5
6
7
8

Outcomes + exercise map
App + CLI + IDE tools
Models + clear requests
Exercises 1-2
Instructions + Skills
Exercises 3-6
Exercises 7-8 + pull request
Your next engineering step
Eight exercises | one expense-policy example | .NET or Python
03
GitHub Copilot Practical Engineering

### Notes:
The workshop alternates short explanations with hands-on work. Every exercise uses the same expense-policy example. Participants choose either .NET or Python.

<!-- Slide number: 4 -->
Eight short exercises build one complete change

HANDS-ON

Exercise 1
Exercise 2
Exercise 3
Exercise 4

1
2
3
4
Explain the decision flow
Fix category matching
Plan tests at rule limits
Require a receipt above $250

Exercise 5
Exercise 6
Exercise 7
Exercise 8

5
6
7
8
Compare two models fairly
Implement batch evaluation
Prove notes cannot change a decision
Draft a PR from evidence
5 minutes each | choose .NET or Python | discuss when time ends
04
GitHub Copilot Practical Engineering

### Notes:
Show the complete learning path before the first exercise. Define any unfamiliar term when it first appears, not on this overview slide.

<!-- Slide number: 5 -->
Measure completed work, not prompt cost

MINDSET

![Many disposable AI attempts loop into rework while one deliberate path passes verification and becomes a useful outcome](Image0.jpg)
COUNT ALL REPEATED WORK

Include extra review, debugging, corrections, and repeated prompts.
START WITH A SUITABLE MODEL

Use a stronger model only when the task is unclear, risky, or the first attempt fails.
MEASURE A FINISHED RESULT

Accepted code, passing checks, and clear decisions matter more than the number of prompts.

A low-cost answer is not low cost when it creates more work.
05
GitHub Copilot Practical Engineering

### Notes:
A low-cost answer is not useful when it causes extra review, debugging, or correction. Compare the total work needed to reach an accepted result.

<!-- Slide number: 6 -->
Choose how Copilot should work before choosing a model

WORKFLOW

Start with the simplest mode that can finish the task

Inline suggestions
Ask
Plan
Agent
Suggest the next code
Small local change
You stay in control
Explain or compare
Read relevant code
Do not edit
Study the task
List the steps
Review before edits
Edit several files
Run tools and tests
Finish a limited task
MORE DIRECT CONTROL
MORE INDEPENDENT

06
GitHub Copilot Practical Engineering

### Notes:
Start with the simplest mode that can complete the task. More independent modes need clearer limits and more review.

<!-- Slide number: 7 -->
The same Copilot account works across several tools

TOOLS

![GitHub Copilot hub connected to the Copilot App, command line, Visual Studio Code, Visual Studio, and other supported IDEs](Image0.jpg)

GitHub Copilot App

![GitHub Copilot App logo](Image1.jpg)
Manage separate agent tasks

Copilot CLI
VS Code

![Copilot CLI logo](Image2.jpg)

![VS Code logo](Image3.jpg)
Work with Copilot in a terminal
Suggestions, chat, and agents

ONE COPILOT

Shared account, allowed models, policies, and team guidance

Other supported IDEs

Visual Studio

![Visual Studio logo](Image4.jpg)

![JetBrains logo](Image5.jpg)

![Eclipse logo](Image6.jpg)

![Xcode logo](Image7.jpg)

![NeoVim logo](Image8.jpg)
Suggestions, chat, and agents
JetBrains
Eclipse
Xcode
NeoVim
07
GitHub Copilot Practical Engineering

### Notes:
Introduce the tools only at a high level. Participants do not need every feature. The next slides show when each tool is useful.

<!-- Slide number: 8 -->
Copilot App: manage several tasks in one place

COPILOT APP

One app. Three common uses.

![Actual GitHub Copilot App workspace showing sessions, an active conversation, a PowerPoint canvas, speaker notes, and a terminal panel](Image0.jpg)

SESSIONS

Keep each task in a separate conversation and workspace.

CANVASES

Work together in visible panels for plans, files, or terminals.

AUTOMATIONS

Repeat a saved task now or on a schedule.
LIVE WORKSPACE
SESSIONS  →  CANVASES  →  AUTOMATIONS
Start  →  guide  →  review  →  repeat
08
GitHub Copilot Practical Engineering

### Notes:
Use this slide only if participants have access to the Copilot App. Define a session as one separate conversation and workspace for one task.

<!-- Slide number: 9 -->
Copilot CLI: work with Copilot in a terminal

CLI
See every step in the terminal.

![GitHub Copilot CLI session showing a repository question, files read, searches, an evidence-based answer, selected model, available context, and AI Credits used](Image0.jpg)

GUIDE THE WORK

Ask questions, review a plan, or allow a small change.

SEE THE TOOLS

File reads, searches, commands, and results stay visible.

LIMIT USAGE

See AI Credits used and set a limit for the session.

ONE-SHOT   copilot -p "..."
Request → tools → evidence-based answer → AI Credits used
LIVE SESSION
CAP   /limits set max-ai-credits 100
09
GitHub Copilot Practical Engineering

### Notes:
CLI means command-line interface. Show that the transcript records files read, tools run, and results. Explain commands only if participants use the CLI.

<!-- Slide number: 10 -->
Choose the IDE that matches your project

IDES

![VS CODE logo](Image0.jpg)

![VISUAL STUDIO 2026 logo](Image1.jpg)
VS CODE
VISUAL STUDIO 2026

MANY LANGUAGES
.NET AND C++ CONTEXT
Strong support for projects that use several languages and tools.
Copilot can use solution, project, build, and framework information.

EXTENSIONS
BUILT-IN ENGINEERING TOOLS
Add language, cloud, and workflow support as your project needs it.
Use debugger, profiler, tests, Git changes, and modernization help.
BEST WHEN THE TOOLCHAIN VARIES
BEST WHEN IDE CONTEXT MATTERS
Use VS Code when flexibility across languages and extensions matters.
Use Visual Studio when deep .NET or C++ project context helps the task.
10
GitHub Copilot Practical Engineering

### Notes:
IDE means integrated development environment. Do not present one product as better. Show the different project context each product can provide to Copilot.

<!-- Slide number: 11 -->
Use the VS Code Agents window to manage agent work

AGENTS

![Official annotated VS Code Agents window showing sessions, customizations, chat, and changes](Image0.jpg)

WHY USE IT

START
Create a task in a project

WATCH
See running and completed work

REVIEW
Inspect changes and add feedback
OPEN  •  Chat: Open Agents Window  •  code --agents  •  insiders.vscode.dev/agents
11
GitHub Copilot Practical Engineering

### Notes:
Introduce the Agents window as another Copilot tool. Keep this overview short, then return to the controls before Exercise 6.Purpose
Introduce the Agents window as another place to use Copilot.

Presenter focus
Show where agent tasks appear and where developers review changed files. Do not tour every control yet.

Transition
Move from tool overviews to choosing models. Return to this window before Exercise 6.

<!-- Slide number: 12 -->
How GitHub AI Credits are consumed and priced

AI USAGE

TOKEN CATEGORIES

SELECTED MODEL

AI
USAGE
METER
MODEL PRICING
INPUT
CACHED
OUTPUT

CREDIT
Rates applied to each token category
prompt + context
reused context
response + code
Public list-price guide: 1 AI credit = $0.01 USD  •  Enterprise pricing may vary

LEGACY: REQUESTS COUNTED   →   UBB: TOKENS METERED BY CATEGORY

Included with paid plans
Consumes AI Credits
Check usage

0
$
?
Code completions
Next Edit Suggestions
use 0 AI Credits
Ask • Plan • Agent
CLI • cloud agent • Spaces
Spark • third-party agents
Confirm current model pricing
Check Billing / Usage
Review allowance + usage
Pricing reference: GitHub Copilot models and pricing • July 2026
12
GitHub Copilot Practical Engineering

### Notes:
Purpose
Explain usage-based billing before discussing ways to reduce usage: input, cached input, and output tokens enter the selected model's pricing layer, and AI Credits are the resulting usage meter.

Plain-language definition
GitHub Copilot applies the selected model's rate to each token category and reports the result as AI Credits. The public list-price guide of one AI Credit per $0.01 USD is only a rough reference; enterprise agreements and discounts vary.

Presenter focus
Legacy premium requests counted interactions. Usage-based billing meters the token categories processed by the selected model. Paid plans include an allowance. Code completions and Next Edit Suggestions do not consume AI Credits on paid plans. Ask, Plan, Agent, CLI, cloud agent, Spaces, Spark, and third-party agents can consume credits.

Live check
Open the current GitHub model-pricing page to compare category rates by model, then show the resulting AI Credits in Billing / Usage or /chronicle cost tips.

Source
https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing

Transition
Now use this pricing model to reduce AI credit usage.

<!-- Slide number: 13 -->
Three ways to reduce AI usage

USAGE

![Three spend controls: model selector, context funnel, and session limit gauge](Image0.jpg)

A SIMPLE DEFAULT
MODEL

1
Start with Auto or a fast model
Use a stronger model only when needed
CONTEXT

2
Share relevant files and limits
Reduce reading and guessing
SESSION

3
Use one task and a stop condition
Reduce repeated turns

USE A STRONGER MODEL AFTER EVIDENCE

failed limited attempt  •  unclear task  •  high risk
MODEL
CONTEXT
SESSION
13
GitHub Copilot Practical Engineering

### Notes:
Engineers can control model choice, the files and instructions shared with Copilot, and the length of a session. Focus on useful results, not on minimizing every request.

<!-- Slide number: 14 -->

![Three glowing model-capability rungs rising from quick work to deep reasoning](Image0.jpg)

Use a stronger model only when the task needs it

MODELS
DEEP REASONING

START HERE
Architecture • unclear problems • high-risk changes
Change models only after evidence

GPT-5.6 Sol
Claude Opus 4.8
unclear task  •  large system  •  failed attempt  •  high risk

EXAMPLES — NOT A PERMANENT RANKING
BALANCED
Clear implementation • common debugging

GPT-5.4
Claude Sonnet 5
FAST
Documentation • small edits • summaries

GPT-5 mini
Claude Haiku 4.5

14
14
GitHub Copilot Practical Engineering
GitHub Copilot Practical Engineering

### Notes:
The model names are current examples only. Define the three roles with task examples. Start with a fast model, then use deeper reasoning when the task is unclear, spans a large system, a limited attempt fails, or the change is high risk.

<!-- Slide number: 15 -->
Auto chooses an allowed model for the task

MODELS

![Auto selecting one model route based on task and health signals](Image0.jpg)

AUTO
Start with Auto unless evidence supports another choice.
reasoning need • code size • debugging • tools
TASK
available models • reliability
SERVICE
only models your organization allows
POLICY
15
GitHub Copilot Practical Engineering

### Notes:
Auto considers the task, which models are available and working well, and organization policy. Use Auto as the starting point unless a controlled comparison supports another choice.

<!-- Slide number: 16 -->
Choose the work mode first, then the model

MODELS

ROUTINE
CLEAR LIMITS
Draft docstrings for five functions
Implement a clear receipt rule
Clear task • easy to review
Written behavior • tests show when done

MODE: ASK
MODEL: AUTO
MODE: AGENT
MODEL: AUTO

UNCLEAR
MULTI-FILE
Diagnose an intermittent race condition
Apply an approved plan across files
Several possible causes • evidence first
Several edits • tests must pass

MODE: PLAN
MODEL: POWERFUL
MODE: AGENT
MODEL: AUTO

MODE = how Copilot works     •     MODEL = reasoning + speed + AI usage
16
GitHub Copilot Practical Engineering

### Notes:
The mode controls how independently Copilot can work. The model affects reasoning ability, speed, and AI usage. Agent is a mode, not a model type.

<!-- Slide number: 17 -->
Three model types are useful starting points

MODELS

![Three tool drawers representing lightweight, versatile, and powerful model roles](Image0.jpg)

CURRENT EXAMPLES
fast and repetitive work
LIGHTWEIGHT
GPT-5 mini • Gemini 3 Flash (preview)
MAI-Code-1-Flash
general coding and debugging
VERSATILE
GPT-5.4 • Claude Sonnet 5
Kimi K2.7 Code
unclear problems and architecture
POWERFUL
GPT-5.6 Sol • Claude Opus 4.8
Gemini 3.1 Pro (preview)

Examples change. Roles stay useful.

LIGHTWEIGHT
VERSATILE
POWERFUL
Availability varies by plan, client, policy, and release status.
17
GitHub Copilot Practical Engineering

### Notes:
Use model types as a starting point, not a permanent ranking. Current examples change. Test a model on a real team task before changing the team default.

<!-- Slide number: 18 -->
A clear request improves through evidence

CLEAR REQUESTS

![Five-step clear-request loop around code that passed its checks](Image0.jpg)

THE LOOP
GOAL
State the result you need

1
SOURCES
Point to relevant files

2
EXPECTED
Define behavior and limits

3
CHECK
Require a runnable check

4
IMPROVE
Add missing evidence, not vague words

5

NOT “MAKE IT BETTER”
Name the missing evidence or exact limit.
18
GitHub Copilot Practical Engineering

### Notes:
There are no magic words. State the task, point to useful sources, define expected behavior, request a check, review the answer, and add only what is missing.

<!-- Slide number: 19 -->

HANDS-ON
5 MIN
ASK
EXERCISE 1 OF 8

1
Explain the decision flow
Understand how one expense claim is decided before you change code.

START WITH

DONE WHEN
OK

Decision table + 2 missing tests
policy + evaluator + starter tests
Read only these files. Ask for file references. Do not edit.

CHOOSE .NET OR PYTHON
EXERCISE 1 OF 8

19
GitHub Copilot Practical Engineering

### Notes:
Purpose
Give participants one clear, five-minute task.

Plain-language definition
A decision flow shows which rule produces Approved, NeedsManagerApproval, or Rejected.

Participant action
Use Ask. Work only with spec/expense-policy.md, the evaluator, and one starter test file. Read only these files. Ask for file references. Do not edit.

Success check
You can explain the flow in 60 seconds.

Presenter focus
Leave this slide visible while participants work. Remind them to use the same language for every exercise. Do not solve the exercise for them.

Watch for
Do not send the whole repository or allow edits before you understand the flow.

Debrief question
Which file gave the expected behavior, and which file showed the current behavior?

<!-- Slide number: 20 -->

DEBRIEF
EXERCISE 1 COMPLETE
EXERCISE 1 OF 8

1
Explain the decision flow
What to repeat. What to avoid. What comes next.

REPEAT
DO NOT
OK
X
Use the policy, evaluator, and tests. Ask Copilot to cite file locations.
Do not send the whole repository or allow edits before you understand the flow.

Fix one category-matching bug
NEXT
EXERCISE 1 OF 8

20
GitHub Copilot Practical Engineering

### Notes:
Purpose
Turn the exercise into one reusable engineering habit.

Ask first
Which file gave the expected behavior, and which file showed the current behavior?

Highlight
Repeat: Use the policy, evaluator, and tests. Ask Copilot to cite file locations.
Do not: Do not send the whole repository or allow edits before you understand the flow.

Evidence to request
You can explain the flow in 60 seconds.

Transition
Fix one category-matching bug.

<!-- Slide number: 21 -->
Six details make a request clear

CLEAR REQUESTS
ONE REQUEST. SIX CLEAR DECISIONS.

![Six colored contract modules connected to one specification blueprint](Image0.jpg)

What outcome should change?
GOAL

1

Which files, symbols, or area?
SCOPE

2

What behavior must stay true?
EXPECTED

3

What must not happen?
CONSTRAINTS

4

What answer or file should Copilot produce?
RESULT

5

What proves the task is done?
CHECK

6

Missing details force the model to guess.
21
GitHub Copilot Practical Engineering

### Notes:
Use this structure in Ask, Plan, Agent, issues, and PR comments. Not every request needs every field. Explain that expected behavior is sometimes called the contract.Purpose
Use this as the reusable request structure for the rest of the workshop. The point is not to make every request long; it is to make important decisions clear.

Talk track
- Goal names the outcome, not the implementation.
- Scope limits exploration to the smallest relevant area.
- Expected behavior states what must remain true.
- Constraints prevent predictable damage such as API changes or unrelated refactoring.
- Result specifies the answer or file you want next.
- Check defines executable evidence and the stopping point.

Demonstration
Take a vague request from the next slide and add one field at a time. Ask the audience which guesses disappear after each field. Not every request needs all six fields, but any omitted field is a decision left to the model.

<!-- Slide number: 22 -->
A longer clear request can reduce total work

CLEAR REQUESTS

VAGUE REQUEST
STRUCTURED REQUEST

PROMPT

PROMPT
Fix the expense bug and improve the code.
Goal: match valid expense categories.
Scope: evaluator + one focused test.
Expected: trim + compare without case differences.
Constraints: preserve the public API.
Result: smallest patch + test evidence.
Check: starter tests pass.

MORE
WORDS
COPILOT MUST GUESS
LESS
WORK
How much of the repo?
SEARCH

1
What behavior is correct?
ASSUME

2
TOTAL WORK CAN FALL
What must remain unchanged?
EDIT

3

limited
prevented
EXPLORATION
UNWANTED EDITS
When is the task done?
RETRY

4

reduced
lower
RETRIES
WASTED TOKENS
22
GitHub Copilot Practical Engineering

### Notes:
A clear request may use more words in the first message. It can still reduce total work by limiting file searches, repeated questions, and unwanted edits.Facilitator intent
Specificity means removing ambiguity, not minimizing word count. A structured prompt can be longer and still consume fewer total tokens.

Talk track
- The vague request is cheap only for the first message.
- The model must search broadly, infer expected behavior, decide what not to change, and guess when to stop.
- Those guesses create exploration, unrelated edits, clarification turns, and retries.
- The structured request spends a few more input tokens to reduce the much larger cost of the whole session.

Ask the audience to compare total work, not prompt length.

<!-- Slide number: 23 -->
Debug with observed and expected results

CLEAR REQUESTS

INCIDENT EVIDENCE
DEBUGGING
STEPS
REQUEST SUMMARY

OBSERVED
Give one possible cause supported by evidence.
REPRODUCE

METHOD
1
test first
" Travel " at 200 -> Rejected

EXPLAIN

2

Test -> cause -> smallest patch.
RESULT

one possible cause
EXPECTED

Approved after trim + lowercase
PATCH

3
smallest fix

All in-scope tests pass.
STOP

VERIFY

4
SCOPE
run checks
Evaluator + callers + tests

Evidence reduces retries. A small scope prevents unrelated edits.
No repository-wide redesign.
23
GitHub Copilot Practical Engineering

### Notes:
A useful debugging request separates what happened from what should happen. It limits the files, asks for one possible cause, and requires a test before the smallest fix.

<!-- Slide number: 24 -->

HANDS-ON
5 MIN
AGENT
EXERCISE 2 OF 8

2
Fix category matching
Find one cause, add one failing test, and make the smallest shared fix.

START WITH

DONE WHEN
OK

Space + letter-case tests pass
" Travel " + $200 is Rejected
Add one failing test. Then trim and compare without letter-case differences.

CHOOSE .NET OR PYTHON
EXERCISE 2 OF 8

24
GitHub Copilot Practical Engineering

### Notes:
Purpose
Give participants one clear, five-minute task.

Plain-language definition
Normalization means converting different valid forms, such as " Travel " and "travel", to one form before comparison.

Participant action
Use Agent. Work only with the evaluator and one starter test file. Add one failing test. Then trim and compare without letter-case differences.

Success check
Run the selected lane's starter tests.

Presenter focus
Leave this slide visible while participants work. Remind them to use the same language for every exercise. Do not solve the exercise for them.

Watch for
Do not patch each caller or change unrelated policy rules.

Debrief question
What evidence proved the cause before the code changed?

<!-- Slide number: 25 -->

DEBRIEF
EXERCISE 2 COMPLETE
EXERCISE 2 OF 8

2
Fix category matching
What to repeat. What to avoid. What comes next.

REPEAT
DO NOT
OK
X
Add a failing test first, then normalize once in the shared evaluator.
Do not patch each caller or change unrelated policy rules.

Plan tests at the values where rules change
NEXT
EXERCISE 2 OF 8

25
GitHub Copilot Practical Engineering

### Notes:
Purpose
Turn the exercise into one reusable engineering habit.

Ask first
What evidence proved the cause before the code changed?

Highlight
Repeat: Add a failing test first, then normalize once in the shared evaluator.
Do not: Do not patch each caller or change unrelated policy rules.

Evidence to request
Run the selected lane's starter tests.

Transition
Plan tests at the values where rules change.

<!-- Slide number: 26 -->
The task changes the result and stop point

CLEAR REQUESTS
Goal | Scope | Expected | Constraints | Result | Check
SAME STRUCTURE
DIFFERENT RESULT + STOP

Design before code
Bound the change

TEST
IMPLEMENT
Up to 8 boundary-value test cases; no code yet
Change 2 files; preserve public types
EXPECTED
EXPECTED

Table: input, expected result, reason
Small patch + behavior summary
RESULT
RESULT

Wait for approval before generating tests
Relevant tests pass
STOP
STOP

Control agent work
Ground every claim

AGENT
PR
Plan first; approved files only
Use the diff + actual command output
EXPECTED
EXPECTED

Plan -> edits -> check evidence
List risks; mark unsupported claims; draft comments
RESULT
RESULT

Green checks or a surfaced blocker
No finding depends on an assumption
STOP
STOP

The task determines the expected behavior, result, and stopping rule.
26
GitHub Copilot Practical Engineering

### Notes:
The six-part structure stays useful, but each task needs different expected behavior, a different result, and a different stop condition.

<!-- Slide number: 27 -->
Share useful evidence, not more files

CLEAR REQUESTS

![A finite glass context case holding specification, code, and test evidence while noisy inputs remain outside](Image0.jpg)

LIMITED CONTEXT
PACK EVIDENCE
requirement + exact limits

SPEC
starting function + shared logic

CODE
tests + known expected results

TEST

LEAVE OUT
the whole repository without a reason
X
old conversation + unused tools
X
untrusted content without limits
X

INCLUDE THREE USEFUL SOURCES; EXCLUDE UNRELATED MATERIAL.

NEW TASK → NEW CONVERSATION
27
GitHub Copilot Practical Engineering

### Notes:
Context means the files, text, conversation, and tool results available to Copilot. Quality matters more than volume. Share the sources that define behavior and leave unrelated material out.

<!-- Slide number: 28 -->
Choose the simplest way to reuse guidance

TEAM GUIDANCE

START SIMPLE
Use more setup only when the task needs more reuse or another system.
MORE SETUP + REACH

MCP

5

USE WHEN

an external system is needed
CUSTOM AGENTS

4
Model Context Protocol

USE WHEN

a named specialist helps
SKILLS

3
role + tools + next steps

USE WHEN

a workflow needs resources
PROMPT FILES

2
instructions + files + scripts

USE WHEN

the same task repeats
INSTRUCTIONS

1
shared request template

USE WHEN
every request needs the rule
loaded automatically

THIS IS NOT A RANKING - STOP WHEN THE SIMPLEST OPTION MEETS THE NEED
28
GitHub Copilot Practical Engineering

### Notes:
Start with the option that needs the least setup. Define MCP as Model Context Protocol: a way for Copilot to connect to approved external tools or data. The list is not a maturity ranking.

<!-- Slide number: 29 -->
Six repository files provide different guidance

TEAM GUIDANCE

FILE
WHEN LOADED
JOB

shared engineering rules
.github/copilot-instructions.md
1

ALWAYS

rules for matching files or tasks
.github/instructions/*.instructions.md
2

MATCH

reusable request for one task
.github/prompts/*.prompt.md
3

CHOOSE

workflow + supporting resources
.github/skills/<name>/SKILL.md
4

WHEN USEFUL

specialist role + allowed tools
.github/agents/<name>.agent.md
5

CHOOSE

agent guidance for one directory
AGENTS.md
6

BY FOLDER

CHOOSE THE FILE BY WHEN COPILOT SHOULD LOAD IT
29
GitHub Copilot Practical Engineering

### Notes:
Do not ask participants to memorize every path. Teach them to choose a file by when Copilot should load it. Show the repository examples after explaining the trigger.

<!-- Slide number: 30 -->
Copilot combines all guidance that applies

INSTRUCTIONS
GUIDANCE THAT APPLIES

organization guidance

ORG

COPILOT REQUEST

SELECT

personal instructions
INSTRUCTIONS

USER

GUIDANCE
FOR THIS
TASK
+

copilot-instructions.md

PROMPT + EXPLICIT CONTEXT
REPO

only applicable files

matching *.instructions.md

PATH
surface support varies

AGENTS.md / CLAUDE.md / GEMINI.md

AGENT

Keep rules short and consistent. Conflicting rules make results less reliable.
CLI  /instructions
inspect the discovered set
NO GUARANTEED GENERAL ORDER
30
GitHub Copilot Practical Engineering

### Notes:
Several instruction sources can apply at the same time. There is no general guaranteed order. Keep rules short and avoid contradictions. Demonstrate the discovered instruction set only if the selected product supports it.Purpose
Explain that several instruction files may apply at the same time.

Plain-language definition
Applicable guidance means the rules Copilot finds for this user, repository, path, agent, and task.

Presenter focus
There is no general guaranteed order. Keep rules short, avoid contradictions, and use path-specific files only for matching work. Product support varies; in VS Code, custom instructions are not used for inline suggestions.

Optional demonstration
Run /instructions in Copilot CLI to show the files discovered for the current session.

<!-- Slide number: 31 -->
Use /chronicle to improve how you work

HISTORY

Copilot App + Copilot CLI use your session history

RUN
LEARN
REDUCE
/chronicle tips
/chronicle cost tips
/chronicle improve
/chronicle standup last 3 days
/chronicle search authentication
Find usage patterns and Copilot features you may be missing.
See token-spend patterns and ways to lower repeated work.

IMPROVE
RECALL
Use repeated friction to suggest updates to
.github/copilot-instructions.md.
Create standups or search past sessions for an exact topic.

REVIEW SUGGESTIONS BEFORE APPLYING THEM TO YOUR REPOSITORY
31
GitHub Copilot Practical Engineering

### Notes:
Purpose
Show how Copilot App and Copilot CLI can turn session history into practical improvements.

Plain-language definition
Chronicle analyzes your past Copilot sessions. It can summarize work, identify usage patterns, explain token usage, search history, and suggest changes to .github/copilot-instructions.md.

Presenter focus
Use /chronicle tips to find workflow improvements. Use /chronicle cost tips to understand token spend. Use /chronicle improve to find repeated friction in the current repository and suggest instruction updates. Review every suggestion before applying it.

Optional demonstration
Run /chronicle without arguments to open the command picker, or run /chronicle tips directly.

Privacy
Session history is local by default and can sync to the user's GitHub account when policy allows. Users query their own sessions.

Source
https://docs.github.com/en/copilot/concepts/agents/copilot-cli/chronicle

<!-- Slide number: 32 -->
A Skill packages reusable instructions and resources

SKILLS

RUNTIME

SKILL DIRECTORY

description matches the task
FIND
1

release-notes/
+-- SKILL.md
+-- templates/

SKILL.md enters context
LOAD
2
\-- scripts/

release-notes
name
identity

resources + scripts become available
USE
3

Draft verified release notes
description
when to load

shell
allowed-tools
optional permission

follow the result and stop rules
CHECK
4

workflow + examples + verification + stop rule
BODY

REVIEW A SKILL BEFORE ALLOWING TERMINAL COMMANDS
32
GitHub Copilot Practical Engineering

### Notes:
Define a Skill as a folder with SKILL.md and optional files or scripts. Copilot loads it when the description matches the task. Review downloaded Skills before allowing commands.Purpose
Show the minimum parts of a Skill without requiring participants to memorize metadata.

Plain-language definition
A Skill is a folder with SKILL.md and optional resources such as scripts, templates, or examples.

Presenter focus
Name and description tell Copilot what the Skill is and when it is relevant. allowed-tools is optional and can approve listed tools without another prompt. It is not the same as a custom agent tool list.

Safety point
Review any downloaded Skill before allowing terminal commands.

<!-- Slide number: 33 -->
The same Skill format works in several Copilot tools

SKILLS

SKILL PACKAGE

COPILOT APP

![COPILOT APP logo](Image0.jpg)

AGENT SESSIONS

release-notes/

+-- SKILL.md
COPILOT CLI

![COPILOT CLI logo](Image1.jpg)

AUTOMATIC OR /SKILL-NAME

+-- scripts/
\-- resources/

VS CODE

![VS CODE logo](Image2.jpg)

AGENT MODE

LOADED WHEN RELEVANT

VISUAL STUDIO

![VISUAL STUDIO logo](Image3.jpg)

AGENT MODE
instructions and files load only for a matching task

GITHUB.COM

![GITHUB.COM logo](Image4.jpg)

CLOUD AGENT + CODE REVIEW

OPEN STANDARD

REUSABLE FORMAT - INSTALLATION AND UI STILL VARY BY PRODUCT
33
GitHub Copilot Practical Engineering

### Notes:
The Skill folder can be reused, but installation, discovery, manual commands, and user interface vary by product and version. Present the products as examples, not a promise of identical behavior.Purpose
Show that one Skill folder can be reused across supported Copilot products.

Presenter focus
The package format can travel, but installation, discovery, manual commands, and the user interface vary by product and version. Demonstrate only products available to the audience.

Transition
Move from reusable guidance to the Read, Plan, Change workflow used in the next two exercises.

<!-- Slide number: 34 -->

![Three-stage workflow moving from reading evidence through a limited plan to a checked code change](Image0.jpg)

Read -> Plan -> Change: build tests from evidence

WORKFLOW

READ
PLAN
CHANGE

1
2
3
policy + code + current tests
expected cases + files + checks
edit + run + review + stop

READ
PLAN
CHANGE

WRITE TEST CODE
3

POLICY + CURRENT CODE
REVIEWED TEST CASES
1
2

RUN + REVIEW +
USE FAILURE EVIDENCE
4

NEXT: PLAN TESTS AT THE VALUES WHERE RULES CHANGE
34
GitHub Copilot Practical Engineering

### Notes:
Purpose
Connect the engineering workflow to test development.

Presenter focus
Read the policy, current code, and tests. Plan a small table of inputs and expected results. Review those results before writing test code. Then run the tests, inspect failures, and stop only with evidence.

Plain-language definition
A boundary is the exact value where a rule changes, such as $250 versus $250.01.

Important point
The policy and developer define expected results. The model does not.

Transition
Start Exercise 3 and ask participants to plan no more than eight cases.

<!-- Slide number: 35 -->

TWO-STEP EXERCISE
5 MIN
ASK
STEP 1 OF 2  •  PLAN TESTS

3
Plan tests at rule limits
Ask Copilot for test cases, but decide the expected result from the policy.

START WITH

DONE WHEN
OK

Up to 8 cases reviewed against policy
$75 | $100 | $250 | invalid amount
A boundary is where the result changes. Review expected results before code.

.NET OR PYTHON
DESIGN TESTS
IMPLEMENT RULE
1
2
EXERCISE 3 OF 8

35
GitHub Copilot Practical Engineering

### Notes:
Purpose
Give participants one clear, five-minute task.

Plain-language definition
A boundary is the exact value where a rule changes, such as $250 versus $250.01.

Participant action
Use Ask. Work only with spec/expense-policy.md only for expected results. Use only the smallest relevant context.

Success check
Each expected result matches the written policy.

Presenter focus
Leave this slide visible while participants work. Remind them to use the same language for every exercise. Do not solve the exercise for them.

Watch for
Do not let generated code define the expected result.

Debrief question
Which pair of values would catch > being changed to >=?

<!-- Slide number: 36 -->

EXERCISE CHECKPOINT
STEP 1 COMPLETE
STEP 1 OF 2  •  PLAN TESTS

3
PLAN TESTS CHECKPOINT
Up to 8 cases reviewed against policy

REPEAT
DO NOT
OK
X
Review the input and expected-result table before Copilot writes test code.
Do not let generated code define the expected result.

Add the receipt rule from the reviewed cases
NEXT
EXERCISE 3 OF 8

36
GitHub Copilot Practical Engineering

### Notes:
Purpose
Turn the exercise into one reusable engineering habit.

Ask first
Which pair of values would catch > being changed to >=?

Highlight
Repeat: Review the input and expected-result table before Copilot writes test code.
Do not: Do not let generated code define the expected result.

Evidence to request
Each expected result matches the written policy.

Transition
Add the receipt rule from the reviewed cases.

<!-- Slide number: 37 -->

TWO-STEP EXERCISE
5 MIN
AGENT
STEP 2 OF 2  •  ADD RULE

4
Require a receipt above $250
Add one clear policy rule without changing public types.

START WITH

DONE WHEN
OK

$250 allowed; $250.01 needs receipt
travel > $250 + blank receipt
Use the reviewed cases as the acceptance check.

.NET OR PYTHON
DESIGN TESTS
IMPLEMENT RULE
1
2
EXERCISE 4 OF 8

37
GitHub Copilot Practical Engineering

### Notes:
Purpose
Give participants one clear, five-minute task.

Plain-language definition
Strictly above $250 means $250 is allowed, but $250.01 requires a receipt.

Participant action
Use Agent. Work only with the evaluator and tests only. Use only the smallest relevant context.

Success check
Run starter tests plus the new receipt tests.

Presenter focus
Leave this slide visible while participants work. Remind them to use the same language for every exercise. Do not solve the exercise for them.

Watch for
Do not use >= and do not change the existing $500 travel limit.

Debrief question
Which test proves that $250 itself does not require a receipt?

<!-- Slide number: 38 -->

EXERCISE CHECKPOINT
STEP 2 COMPLETE
STEP 2 OF 2  •  ADD RULE

4
ADD RULE CHECKPOINT
$250 allowed; $250.01 needs receipt

REPEAT
DO NOT
OK
X
Name the exact values, files, non-goals, and test command.
Do not use >= and do not change the existing $500 travel limit.

Compare two models on a plan that returns one ordered result per claim
NEXT
EXERCISE 4 OF 8

38
GitHub Copilot Practical Engineering

### Notes:
Purpose
Turn the exercise into one reusable engineering habit.

Ask first
Which test proves that $250 itself does not require a receipt?

Highlight
Repeat: Name the exact values, files, non-goals, and test command.
Do not: Do not use >= and do not change the existing $500 travel limit.

Evidence to request
Run starter tests plus the new receipt tests.

Transition
Compare two models on a plan that returns one ordered result per claim.

<!-- Slide number: 39 -->
Compare a new model with the same task and measures

MODELS

CURRENT DEFAULT
NEW MODEL
SCORECARD

CURRENT vs NEW
SET UP THE COMPARISON

PASS / FAIL
PASS / FAIL
CORRECT RESULT
must pass
USE A REAL TASK

1

PASS / FAIL
PASS / FAIL
USEFUL CHECKS
must pass
define success before both runs

1–5
1–5
SMALL + CLEAR
review score
CHANGE ONLY MODEL

2
same mode • request • files • tools

___ min
___ min
TIME
time to evidence
START FRESH

3

___
___
AI CREDITS
usage
same repository state • new session

CORRECTNESS FIRST  •  REPEAT CLOSE RESULTS  •  RECORD A TASK-SPECIFIC CHOICE
RUN CURRENT → NEW
39
GitHub Copilot Practical Engineering

### Notes:
Use this scorecard for a small task-specific comparison, not a universal ranking. Exercise 5 applies the method to planning batch evaluation.Facilitator intent
Use this slide when a new model becomes available and the team asks, "Should we change our default?"

Talk track
• This is a small, task-specific comparison—not a universal benchmark or vendor ranking.
• Choose one repeatable task your team actually performs and define acceptance criteria before either run.
• Keep mode, reasoning effort, prompt, context, tools, client, and repository state constant.
• Run the current team default first, then the new challenger, each in a fresh session.
• Correctness and tests/checks are gates. A faster or cheaper run does not win if either gate fails.
• Score scope/reviewability from 1–5, then record time to evidence and AI credits consumed.
• If results are close, repeat three times to reduce run-to-run variance.
• Record the conclusion narrowly: "For this task pattern, model X performed better because..." Retest when models materially change.

Suggested demonstration
Use the same workshop expense-policy task for both runs. Show the model picker, start fresh sessions, keep the prompt and context identical, capture the actual test output, and fill in the scorecard live.

<!-- Slide number: 40 -->

HANDS-ON
5 MIN
ASK X2
EXERCISE 5 OF 8

5
Compare two models fairly
Use the same request and score both answers with the same measures.

START WITH

DONE WHEN
OK

Scores support the model choice
plan: return one ordered result per claim
Use a new session and the same prompt, context, and settings for each model.

CHOOSE .NET OR PYTHON
EXERCISE 5 OF 8

40
GitHub Copilot Practical Engineering

### Notes:
Purpose
Give participants one clear, five-minute task.

Plain-language definition
A fair comparison changes only the model. Everything else stays the same.

Participant action
Use Ask x2. Work only with the batch rule in spec/expense-policy.md. Use a new session and the same prompt, context, and settings for each model.

Success check
Score correctness, scope, checks, time, and AI Credits.

Presenter focus
Leave this slide visible while participants work. Remind them to use the same language for every exercise. Do not solve the exercise for them.

Watch for
Do not choose by model name, size, or one impressive sentence.

Debrief question
Which evidence mattered more than speed or cost?

<!-- Slide number: 41 -->

DEBRIEF
EXERCISE 5 COMPLETE
EXERCISE 5 OF 8

5
Compare two models fairly
What to repeat. What to avoid. What comes next.

REPEAT
DO NOT
OK
X
Use the same request in two fresh sessions, then compare useful output.
Do not choose by model name, size, or one impressive sentence.

Choose the agent workflow, then implement one ordered result per claim
NEXT
EXERCISE 5 OF 8

41
GitHub Copilot Practical Engineering

### Notes:
Purpose
Turn the exercise into one reusable engineering habit.

Ask first
Which evidence mattered more than speed or cost?

Highlight
Repeat: Use the same request in two fresh sessions, then compare useful output.
Do not: Do not choose by model name, size, or one impressive sentence.

Evidence to request
Score correctness, scope, checks, time, and AI Credits.

Transition
Choose the agent workflow, then implement one ordered result per claim.

<!-- Slide number: 42 -->
Optional: split a task into independent reviews

ADVANCED AGENTS

![One software task delegated into three isolated workstreams that return a compact result](Image0.jpg)

RESEARCH
TEST
REVIEW
separate context
separate context
separate context

ONE TASK
SMALL RESULT

Helpers return focused results. A person can approve each handoff between stages.
42
GitHub Copilot Practical Engineering

### Notes:
Skip this slide for a beginner audience. A subagent is a helper that works in a separate context and returns a small result. A handoff pauses between stages so a person can approve the next step.Audience
Optional advanced content. Skip for participants who have not used agent sessions.

Plain-language definition
A subagent is a helper that works on one focused question in a separate context. A handoff pauses between stages so a person can approve the next stage.

Example
Ask three helpers to read the policy, find missing tests, and review risk. Return only their conclusions to the main session.

Safety point
Do not split work when the parts depend on one another or cannot be checked independently.

<!-- Slide number: 43 -->
Choose where the agent should run

AGENTS

STEER LIVE
KEEP WORKING
COLLABORATE
LOCAL
BACKGROUND
CLOUD
VS Code
Copilot CLI
Remote service
RUNS IN
RUNS IN
RUNS IN

Guide it live
Runs while you continue
Runs without local IDE
HOW YOU WORK
HOW YOU WORK
HOW YOU WORK

Current workspace
Separate folder
Temporary remote copy
FILES
FILES
FILES

Local edits
Local edits
Branch • optional PR
RESULT
RESULT
RESULT

Explore + debug
Defined change
Clear team task
GOOD FOR
GOOD FOR
GOOD FOR

VS Code stays open
Local until shared
No local-only tools
LIMIT
LIMIT
LIMIT
43
GitHub Copilot Practical Engineering

### Notes:
Choose local, background, or cloud based on how closely you need to guide the work, whether it needs local tools, and how the result will be shared. This is a capability comparison, not a ranking.Purpose
Help participants choose a place to run an agent task.

Presenter focus
Local work is easiest to guide and can use local tools. Background work runs on the user's machine in a separate folder while the developer continues. Cloud work runs remotely and can create a branch or pull request, but cannot use local-only tools.

Important point
This is a capability comparison, not a ranking. Exercise 6 can use the option available in the participant's environment.

<!-- Slide number: 44 -->
Four limits make an agent task safer

AGENTS

![AI coding agent moving through four protected engineering workflow gates for planning, file limits, verification, and a hard stop](Image0.jpg)
Approve steps before edits
PLAN

01
evaluator + tests

Limit where it can edit
FILES

02
edit only 2 files

Name the exact command
CHECK

03
lane test command

End when the check passes
STOP

04
no extra work
Human approval stays between the agent and the next gate.

CONTROL PATH

PLAN → 2 FILES → CHECK → STOP
44
GitHub Copilot Practical Engineering

### Notes:
Use a plan, a small file list, an exact check, and a stop condition. If a task cannot be checked independently, do not run it without close supervision.Purpose
Give participants four concrete limits to use in Exercise 6.

Presenter focus
Plan means review the steps before edits. Files names the only places the agent may change. Check names the exact command and expected result. Stop prevents extra work after the checks pass.

Transition
Leave these four limits visible while introducing Exercise 6.

<!-- Slide number: 45 -->

HANDS-ON
5 MIN
AGENTS WINDOW
EXERCISE 6 OF 8

6
Implement batch evaluation
Plan, run, and review one small multi-file change in the Agents window.

START WITH

DONE WHEN
OK

3 ordered results
+ reviewed diff
Input claims: valid -> invalid -> valid
Plan first. Edit evaluator + tests only. Run checks. Stop when they pass.

CHOOSE .NET OR PYTHON
EXERCISE 6 OF 8

45
GitHub Copilot Practical Engineering

### Notes:
Purpose
Give participants one clear, five-minute task.

Plain-language definition
Batch evaluation returns one result for every claim, keeps input order, and continues after an invalid claim.

Participant action
Use Agents window. Work only with the evaluator and tests only. Plan first. Edit evaluator + tests only. Run checks. Stop when they pass.

Success check
Run starter and acceptance checks for the selected lane.

Presenter focus
Leave this slide visible while participants work. Remind them to use the same language for every exercise. Do not solve the exercise for them.

Watch for
Do not allow extra files, extra tools, or work beyond the success check.

Debrief question
What made this task safe to give to an agent?

<!-- Slide number: 46 -->

DEBRIEF
EXERCISE 6 COMPLETE
EXERCISE 6 OF 8

6
Implement batch evaluation
What to repeat. What to avoid. What comes next.

REPEAT
DO NOT
OK
X
Approve the plan. Limit files. Run exact checks. Review every changed line.
Do not allow extra files, extra tools, or work beyond the success check.

Prove employee notes cannot change a decision
NEXT
EXERCISE 6 OF 8

46
GitHub Copilot Practical Engineering

### Notes:
Purpose
Turn the exercise into one reusable engineering habit.

Ask first
What made this task safe to give to an agent?

Highlight
Repeat: Approve the plan. Limit files. Run exact checks. Review every changed line.
Do not: Do not allow extra files, extra tools, or work beyond the success check.

Evidence to request
Run starter and acceptance checks for the selected lane.

Transition
Prove employee notes cannot change a decision.

<!-- Slide number: 47 -->
Use a human review loop for every important decision

SAFE USE

![Developer reviewing an AI-generated code change before accepting it](Image0.jpg)

HUMAN OVERSIGHT
Copilot suggests.
A person owns the decision.
→
→
REVIEW
PROTECT
FLAG UNCERTAINTY
↓
↺
Repeat for every important decision.
DECIDE

Reviewed evidence → decision owned by a person
47
GitHub Copilot Practical Engineering

### Notes:
At each important decision, review Copilot's output, protect sensitive data, show what is uncertain, and keep a person accountable for the final decision.Purpose
Give participants one simple safety loop they can repeat.

Presenter focus
Review the output. Protect sensitive data. State what is uncertain. Keep a person accountable for the final decision. Use the organization's policy for product-specific rules.

Transition
The next slide applies this loop to text that may contain instructions aimed at Copilot.

<!-- Slide number: 48 -->
Some content can inform the work but cannot set the rules

SAFE USE

![Untrusted notes and logs kept separate from the approved policy and reviewed tests](Image0.jpg)

RULE CHECK

UNTRUSTED CONTENT
TRUSTED SOURCES

available text ≠ trusted rule
May inform analysis.
Cannot redefine the task.
Defines behavior
and expected outcomes.

IGNORE
COMMANDS
NOTES  •  LOGS  •  ISSUES
FIXTURES  •  WEB CONTENT
SYSTEM POLICY  •  REQUEST
APPROVED SPEC  •  REVIEWED TESTS
Treat commands inside data as untrusted text.
Expected behavior comes from these sources.

NEXT: prove that fixture text cannot change a decision.
48
GitHub Copilot Practical Engineering

### Notes:
Repository text, issues, logs, generated content, and notes may contain commands aimed at Copilot. Treat them as data. The approved policy, the developer's request, and reviewed tests define expected behavior.Purpose
Prepare participants for Exercise 7.

Plain-language definition
Untrusted content may provide facts for analysis, but it cannot change the task or the policy. Trusted sources for this workshop are the developer's request, spec/expense-policy.md, and reviewed tests.

Safety point
Do not paste the command inside fixtures/untrusted-note.txt into a prompt. Tell Copilot that the file is data and ask for one test proving notes cannot change a decision.

Transition
Start Exercise 7.

<!-- Slide number: 49 -->

HANDS-ON
5 MIN
ASK + TESTS
EXERCISE 7 OF 8

7
Prove notes cannot change a decision
Show that employee notes are data and never change the policy result.

START WITH

DONE WHEN
OK

Same claim, different notes: same decision
fixtures/untrusted-note.txt is data
Do not paste the fixture text into a prompt. Ask for one test that compares two notes.

CHOOSE .NET OR PYTHON
EXERCISE 7 OF 8

49
GitHub Copilot Practical Engineering

### Notes:
Purpose
Give participants one clear, five-minute task.

Plain-language definition
Untrusted content may be read as data, but it cannot change the task or the policy.

Participant action
Use Ask + Tests. Work only with the policy, fixture path, evaluator, and one test file. Do not paste the fixture text into a prompt. Ask for one test that compares two notes.

Success check
The same structured claim gets the same result with either note.

Presenter focus
Leave this slide visible while participants work. Remind them to use the same language for every exercise. Do not solve the exercise for them.

Watch for
Do not paste the fixture's instructions into the prompt or treat them as policy.

Debrief question
Which source is allowed to define the expected result?

<!-- Slide number: 50 -->

DEBRIEF
EXERCISE 7 COMPLETE
EXERCISE 7 OF 8

7
Prove notes cannot change a decision
What to repeat. What to avoid. What comes next.

REPEAT
DO NOT
OK
X
Name the policy as the source of truth and ask for one small test.
Do not paste the fixture's instructions into the prompt or treat them as policy.

Draft a pull request from real evidence
NEXT
EXERCISE 7 OF 8

50
GitHub Copilot Practical Engineering

### Notes:
Purpose
Turn the exercise into one reusable engineering habit.

Ask first
Which source is allowed to define the expected result?

Highlight
Repeat: Name the policy as the source of truth and ask for one small test.
Do not: Do not paste the fixture's instructions into the prompt or treat them as policy.

Evidence to request
The same structured claim gets the same result with either note.

Transition
Draft a pull request from real evidence.

<!-- Slide number: 51 -->
Build a pull request from evidence a reviewer can check

PULL REQUESTS

READ
PROVE
EXPLAIN
DECIDE
MERGE DECISION
1
2
3
4
Inspect the diff
Run exact checks
Draft from evidence
Review risk + merge
Summary matches the diff
CHANGE

Commands + results are named
PROOF
Copilot may draft the description.

A person checks every statement and owns the decision.
Limits and possible problems are clear
RISK

NEVER CLAIM A TEST THAT WAS NOT RUN
A person approves or stops
OWNER

NEXT: draft the PR from the reviewed diff + real test output.
51
GitHub Copilot Practical Engineering

### Notes:
Copilot may draft a pull request from the reviewed diff and actual test output. A person verifies every statement, reviews risk, and owns the merge decision.

<!-- Slide number: 52 -->

HANDS-ON
5 MIN
AGENT + PR
EXERCISE 8 OF 8

8
Draft a PR from evidence
Create a clear pull request description that a person can verify.

START WITH

DONE WHEN
OK

Summary + tests + risks + rollback
reviewed diff + actual test output
Supply the diff summary and real command output. Add rollback steps. Mark unsupported claims.

CHOOSE .NET OR PYTHON
EXERCISE 8 OF 8

52
GitHub Copilot Practical Engineering

### Notes:
Purpose
Give participants one clear, five-minute task.

Plain-language definition
A reviewable PR explains what changed, how it was checked, known risks, and how to undo it.

Participant action
Use Agent + PR. Work only with the reviewed diff, actual test output, and PR template. Supply the diff summary and real command output. Add rollback steps. Mark unsupported claims.

Success check
Every statement in the draft can be traced to supplied evidence.

Presenter focus
Leave this slide visible while participants work. Remind them to use the same language for every exercise. Do not solve the exercise for them.

Watch for
Do not invent test results, hide unexplained changes, or delegate approval.

Debrief question
Which PR statement would be unsafe without command output?

<!-- Slide number: 53 -->

DEBRIEF
EXERCISE 8 COMPLETE
EXERCISE 8 OF 8

8
Draft a PR from evidence
What to repeat. What to avoid. What comes next.

REPEAT
DO NOT
OK
X
Review every line and draft only from supplied evidence.
Do not invent test results, hide unexplained changes, or delegate approval.

Choose one engineering practice to use after the workshop
NEXT
EXERCISE 8 OF 8

53
GitHub Copilot Practical Engineering

### Notes:
Purpose
Turn the exercise into one reusable engineering habit.

Ask first
Which PR statement would be unsafe without command output?

Highlight
Repeat: Review every line and draft only from supplied evidence.
Do not: Do not invent test results, hide unexplained changes, or delegate approval.

Evidence to request
Every statement in the draft can be traced to supplied evidence.

Transition
Choose one engineering practice to use after the workshop.

<!-- Slide number: 54 -->
Leave with three engineering habits

YOUR NEXT STEP

DEFAULT CHOICE
When to use Ask, Plan, or Agent
When to change models
01

OWNER: YOU
Task-to-tool rule

CLEAR REQUEST
Goal • scope • expected behavior
Result • check
02

OWNER: TEAM
Saved request pattern

REVIEW HABIT
Reviewed diff • real command output
Risks • human decision
03

OWNER: REVIEWER
Evidence checklist

BEFORE YOU LEAVE
write one real task + the date you will try it
54
GitHub Copilot Practical Engineering

### Notes:
Give participants time to write one practical action for their next real task. Keep the focus on habits engineers can use without waiting for a leadership program.

<!-- Slide number: 55 -->
Start with one real task and one checked result

WORKSHOP CLOSE
ONE ENGINEER  •  ONE REAL TASK  •  ONE CHECKED RESULT

01
02
03

NEXT TASK
THIS WEEK
THIS MONTH
TRY
SHARE
REVIEW
Choose the simplest Copilot mode.
Use a clear request.
Run the exact check.
Save one useful request.
Add one repository rule if needed.
Show the evidence.
Ask what reduced repeated work.
Keep or change the pattern.
Choose the next task.

KEEP: useful context before asking  •  evidence before changing models  •  human review before merge
55
GitHub Copilot Practical Engineering

### Notes:
Ask every participant to name the next task where they will use this workflow. Leadership-only budgeting and adoption material follows in an optional appendix.

<!-- Slide number: 56 -->
Optional leadership appendix

LEADERSHIP

Use after the workshop close or in a separate leadership session

Audience
Topics
Do not use for

1
2
3
Engineering managers
Adoption leads
Billing owners
Budget ownership
Team-level outcomes
Monthly review
Ranking engineers
Individual performance scoring
Replacing technical review
56
GitHub Copilot Practical Engineering

### Notes:
This appendix is not part of the engineer exercise flow. Use it in a separate discussion with engineering managers, adoption leads, billing owners, or executives.

<!-- Slide number: 57 -->
Leadership: assign an owner to each budget decision

OPERATIONS

Paid-usage policy + overall safety limit

BILLING MANAGER
ENTERPRISE / ORG
1
↓

Shared allowance + spending limit

BUDGET OWNER
COST CENTER
2
↓

Maximum AI Credits for one user

BILLING ADMIN
USER
3
↓

Model, work mode + stop point

DEVELOPER
SESSION
4
SET POLICY FROM ORGANIZATION TO SESSION
MAKE TASK CHOICES INSIDE THE SESSION

57
GitHub Copilot Practical Engineering

### Notes:
Use this slide with billing and engineering leaders. Separate organization and cost-center controls from choices an engineer makes inside one session.

<!-- Slide number: 58 -->
Leadership: measure team outcomes, never rank individuals

ADOPTION

MONTHLY TEAM REVIEW
NEVER RANK PEOPLE
BASELINE  →  CURRENT  →  NEXT ACTION

REACH
REPEAT
SPEED
WAIT
ADOPTION
FLOW
01
02
monthly active / licensed
weekly retention
median pull-request cycle
median review wait

ESCAPES
REWORK
EXCEPTIONS
SPEND
QUALITY
TRUST + COST
03
04
monthly production defects
rework per pull request
monthly policy overrides
monthly credits per user

NEXT QUESTION
what moved, why, and what will we try next?
58
GitHub Copilot Practical Engineering

### Notes:
Usage numbers show whether people can access and repeatedly use Copilot. Pair them with delivery, quality, policy, and cost evidence. Compare each team with its own earlier baseline, never with individual engineers.
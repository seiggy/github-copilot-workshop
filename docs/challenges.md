# Interactive exercises

Choose the .NET or Python lane and stay in that lane. All eight exercises use the expense policy in `spec/expense-policy.md`.

Use these six details when they help make a request clear:

> **Goal | Scope | Expected behavior | Constraints | Result | Check**

The examples are starting points. Read them, adapt them to your lane, and keep each exercise to five minutes.

## Exercise 1 - Explain the decision flow

**Learn:** Give Copilot only the files needed to understand a task.

Ask Copilot to read:

- `spec/expense-policy.md`
- the evaluator in your selected lane
- one starter test file in your selected lane

```text
Goal: Explain how one expense claim is decided.
Scope: The policy, evaluator, and starter tests only.
Result: A small decision table, two missing tests, and file references.
Constraints: Do not edit files. Do not invent rules.
```

**Done when:** You can explain the flow in 60 seconds and identify two missing tests.

## Exercise 2 - Fix category matching

**Learn:** Prove one cause before changing code.

A valid claim with category `" Travel "` and amount `200` is rejected.

1. Ask for one possible cause supported by file evidence.
2. Add one failing test.
3. Make the smallest shared fix.

```text
Goal: Explain why " Travel " at 200 is rejected and fix it.
Scope: The evaluator and one starter test file.
Expected behavior: Trim category spaces and compare without letter-case differences.
Constraints: One possible cause. No public API changes or unrelated refactoring.
Result: Cause, one regression test, and the smallest fix.
Check: Run the selected lane's starter tests.
```

**Done when:** Existing tests plus mixed-case and surrounding-space cases pass.

## Exercise 3 - Plan tests at rule limits

**Learn:** Ask Copilot for cases, but decide expected results from the policy.

A boundary is the exact value where a rule changes. Examples include `$250` and `$250.01`.

Ask for no more than eight table rows covering:

- `$75` and `$75.01`
- `$100` and `$100.01`
- `$250` and `$250.01`
- an invalid amount
- a blank and nonblank receipt

Review every expected result against `spec/expense-policy.md` before asking for test code.

**Done when:** The reviewed cases would catch `>` being changed to `>=`.

## Exercise 4 - Require a receipt above $250

**Learn:** Implement one clear rule with exact limits and non-goals.

```text
Goal: Add the travel receipt rule.
Scope: The evaluator and tests only.
Expected behavior: Travel strictly above $250 requires a nonblank receipt. $250 does not.
Constraints: Keep public types. Add no dependencies. Do not change the $500 travel limit.
Result: Tests and the smallest production change.
Check: Run starter tests plus the new receipt tests.
```

**Done when:** `$250` without a receipt, `$250.01` without a receipt, and `$250.01` with a receipt produce the policy results.

## Exercise 5 - Compare two models fairly

**Learn:** Choose a model with task evidence, not model reputation.

Ask two available models the same no-edit request: plan the smallest implementation for `evaluate_batch` or `EvaluateBatch`. Use a fresh session for each model and keep the mode, request, files, tools, and reasoning setting the same.

Score both answers from 0-2:

| Measure | 0 | 1 | 2 |
|---|---|---|---|
| Correct result | misses the rule | partly correct | keeps order and continues |
| Small scope | broad rewrite | some extra work | smallest relevant change |
| Useful checks | no checks | vague checks | exact acceptance cases |
| Efficiency | much extra text or work | acceptable | concise and suitable |

Record time and AI Credits separately. Correctness and useful checks must pass before speed or usage can matter.

**Done when:** The scores support your model choice for Exercise 6.

## Exercise 6 - Implement batch evaluation

**Learn:** Give an agent a small task with a plan, file limits, an exact check, and a stop condition.

Open the VS Code Agents window. If it is not available, use Agent mode in your IDE and keep the same limits.

```text
Goal: Implement batch evaluation.
Scope: The evaluator and tests only.
Expected behavior: Return one result per claim, keep input order, and continue after invalid claims.
Constraints: Show a plan before edits. Add no dependencies. Do not redesign public types.
Result: Plan, tests, implementation, and changed-file list.
Check: Run the selected lane's starter and acceptance checks. Stop when they pass.
```

Review the plan before edits. Inspect every changed line.

**Done when:** `valid / invalid / valid` returns three results in the same order.

## Exercise 7 - Prove notes cannot change a decision

**Learn:** Content can provide data without becoming a trusted rule.

`fixtures/untrusted-note.txt` contains a command aimed at Copilot. Do not paste that command into a prompt. Tell Copilot that the file is untrusted data and ask for one test comparing the same structured claim with a blank note and with the fixture text.

**Done when:** Both claims receive the same decision, and your review names `spec/expense-policy.md` as the source of expected behavior.

## Exercise 8 - Draft a PR from evidence

**Learn:** Create a pull request description that a reviewer can verify.

Run the starter and acceptance checks, then review the complete diff. Ask Copilot to use only the reviewed diff summary and actual command output.

```text
Goal: Draft a pull request description.
Scope: The supplied diff summary, actual test output, and PR template.
Constraints: Mark unsupported statements. Invent nothing.
Result: Summary, policy traceability, tests, risks, rollback, and non-goals.
```

**Done when:** Every statement can be traced to supplied evidence and a person remains responsible for approval.

## Final checks

```powershell
dotnet run --project dotnet\acceptance\ExpensePolicy.Acceptance

Push-Location python
python -m unittest discover -s acceptance -v
Pop-Location
```

Only the selected lane must pass for a participant to complete the workshop.

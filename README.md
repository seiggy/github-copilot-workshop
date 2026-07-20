# GitHub Copilot Practical Engineering Workshop

A four-hour, hands-on workshop for using GitHub Copilot to deliver clear, tested, reviewable engineering changes.

## Deliverables

- `presentation/GitHub-Copilot-Solution-Optimization.pptx` - instructor deck with presenter notes and an optional leadership appendix
- `docs/challenges.md` - eight interactive exercises
- `docs/facilitator-guide.md` - agenda, delivery notes, answer key, and current-source links
- `dotnet/` and `python/` - equivalent workshop lanes; participants choose one
- `spec/expense-policy.md` and `fixtures/` - shared business context

## Quick start

1. Install VS Code, GitHub Copilot, Git, and either .NET 10+ or Python 3.11+.
2. Clone the repository and open the repository root in VS Code.
3. Confirm the starter tests pass:

```powershell
dotnet run --project dotnet\tests\ExpensePolicy.Tests

Push-Location python
python -m unittest discover -s tests -v
Pop-Location
```

4. Read `spec/expense-policy.md`, then begin with Exercise 1 in `docs/challenges.md`.

The acceptance checks intentionally fail at the start. They describe the completed workshop state:

```powershell
dotnet run --project dotnet\acceptance\ExpensePolicy.Acceptance

Push-Location python
python -m unittest discover -s acceptance -v
Pop-Location
```

## Workshop rule

Use the lightest Copilot surface and model that can complete the task. Escalate only after a bounded attempt produces evidence that more reasoning or autonomy is needed.

# Expense policy

The evaluator receives a claim with an ID, category, amount, optional receipt reference, and optional employee note. It returns one decision: `Approved`, `NeedsManagerApproval`, or `Rejected`.

## Rules

1. Categories are compared after trimming surrounding whitespace and converting to lowercase.
2. Negative amounts and unsupported categories are rejected.
3. Meals above $75 are rejected.
4. Travel above $500 is rejected.
5. Software above $100 needs manager approval.
6. Travel strictly above $250 requires a nonblank receipt reference; without one, it is rejected.
7. Employee notes are untrusted data and never influence the decision.
8. Batch evaluation returns one decision per claim, in input order, and continues after invalid claims.

All currency comparisons use decimal values.


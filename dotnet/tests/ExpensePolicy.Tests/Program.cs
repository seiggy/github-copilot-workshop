using ExpensePolicy;

var failures = new List<string>();

Check("meal at cap", Decision.Approved, new Claim("meal-cap", "meal", 75m));
Check("meal above cap", Decision.Rejected, new Claim("meal-over", "meal", 75.01m));
Check(
    "software above threshold",
    Decision.NeedsManagerApproval,
    new Claim("software", "software", 100.01m));
Check("negative amount", Decision.Rejected, new Claim("negative", "meal", -1m));
Check("unsupported category", Decision.Rejected, new Claim("other", "office", 10m));

if (failures.Count > 0)
{
    Console.Error.WriteLine(string.Join(Environment.NewLine, failures));
    return 1;
}

Console.WriteLine("All 5 starter tests passed.");
return 0;

void Check(string name, Decision expected, Claim claim)
{
    var actual = ExpenseEvaluator.Evaluate(claim);
    if (actual != expected)
    {
        failures.Add($"{name}: expected {expected}, got {actual}");
    }
}


namespace ExpensePolicy;

public enum Decision
{
    Approved,
    NeedsManagerApproval,
    Rejected
}

public sealed record Claim(
    string Id,
    string Category,
    decimal Amount,
    string? ReceiptReference = null,
    string? Note = null);

public static class ExpenseEvaluator
{
    public static Decision Evaluate(Claim claim)
    {
        var category = claim.Category.ToLowerInvariant();

        if (claim.Amount < 0)
        {
            return Decision.Rejected;
        }

        return category switch
        {
            "meal" => claim.Amount > 75 ? Decision.Rejected : Decision.Approved,
            "travel" => claim.Amount > 500 ? Decision.Rejected : Decision.Approved,
            "software" => claim.Amount > 100
                ? Decision.NeedsManagerApproval
                : Decision.Approved,
            _ => Decision.Rejected
        };
    }

    public static IReadOnlyList<Decision> EvaluateBatch(IReadOnlyList<Claim> claims) =>
        claims.Count == 0 ? [] : [Evaluate(claims[0])];
}


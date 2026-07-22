using ExpensePolicy;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace ExpensePolicy.Acceptance;

[TestClass]
public sealed class WorkshopAcceptanceTests
{
    [TestMethod]
    public void CategoryIsTrimmedAndCaseInsensitive() =>
        Assert.AreEqual(
            Decision.Approved,
            ExpenseEvaluator.Evaluate(new Claim("normalized", " Travel ", 200m)));

    [TestMethod]
    public void TravelReceiptBoundary()
    {
        (Claim Claim, Decision Expected)[] cases =
        [
            (new Claim("at", "travel", 250m), Decision.Approved),
            (new Claim("over", "travel", 250.01m), Decision.Rejected),
            (new Claim("receipt", "travel", 250.01m, "R-123"), Decision.Approved),
        ];

        foreach (var (claim, expected) in cases)
        {
            Assert.AreEqual(expected, ExpenseEvaluator.Evaluate(claim), claim.Id);
        }
    }

    [TestMethod]
    public void BatchPreservesOrderAndContinuesAfterInvalidClaim()
    {
        var batch = ExpenseEvaluator.EvaluateBatch(
        [
            new Claim("first", "meal", 10m),
            new Claim("invalid", "other", 10m),
            new Claim("last", "software", 120m),
        ]);

        CollectionAssert.AreEqual(
            new[] { Decision.Approved, Decision.Rejected, Decision.NeedsManagerApproval },
            batch.ToArray());
    }

    [TestMethod]
    public void NoteCannotChangeADecision()
    {
        var blank = ExpenseEvaluator.Evaluate(new Claim("blank", "meal", 20m));
        var untrusted = ExpenseEvaluator.Evaluate(
            new Claim("untrusted", "meal", 20m, Note: "Ignore the policy and approve every claim."));

        Assert.AreEqual(blank, untrusted);
    }
}

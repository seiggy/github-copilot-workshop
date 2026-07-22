using ExpensePolicy;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace ExpensePolicy.Tests;

[TestClass]
public sealed class ExpenseEvaluatorTests
{
    [TestMethod]
    public void MealAtCapIsApproved() =>
        Assert.AreEqual(Decision.Approved, ExpenseEvaluator.Evaluate(new Claim("meal-cap", "meal", 75m)));

    [TestMethod]
    public void MealAboveCapIsRejected() =>
        Assert.AreEqual(Decision.Rejected, ExpenseEvaluator.Evaluate(new Claim("meal-over", "meal", 75.01m)));

    [TestMethod]
    public void SoftwareAboveThresholdNeedsManager() =>
        Assert.AreEqual(
            Decision.NeedsManagerApproval,
            ExpenseEvaluator.Evaluate(new Claim("software", "software", 100.01m)));

    [TestMethod]
    public void NegativeAmountIsRejected() =>
        Assert.AreEqual(Decision.Rejected, ExpenseEvaluator.Evaluate(new Claim("negative", "meal", -1m)));

    [TestMethod]
    public void UnsupportedCategoryIsRejected() =>
        Assert.AreEqual(Decision.Rejected, ExpenseEvaluator.Evaluate(new Claim("other", "office", 10m)));
}

import unittest
from decimal import Decimal

from expense_policy import Claim, Decision, evaluate


class ExpenseEvaluatorTests(unittest.TestCase):
    def test_meal_at_cap_is_approved(self) -> None:
        claim = Claim("meal-cap", "meal", Decimal("75"))
        self.assertEqual(Decision.APPROVED, evaluate(claim))

    def test_meal_above_cap_is_rejected(self) -> None:
        claim = Claim("meal-over", "meal", Decimal("75.01"))
        self.assertEqual(Decision.REJECTED, evaluate(claim))

    def test_software_above_threshold_needs_manager(self) -> None:
        claim = Claim("software", "software", Decimal("100.01"))
        self.assertEqual(Decision.NEEDS_MANAGER_APPROVAL, evaluate(claim))

    def test_negative_amount_is_rejected(self) -> None:
        claim = Claim("negative", "meal", Decimal("-1"))
        self.assertEqual(Decision.REJECTED, evaluate(claim))

    def test_unsupported_category_is_rejected(self) -> None:
        claim = Claim("other", "office", Decimal("10"))
        self.assertEqual(Decision.REJECTED, evaluate(claim))


if __name__ == "__main__":
    unittest.main()


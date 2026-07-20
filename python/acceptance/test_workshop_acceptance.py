import unittest
from decimal import Decimal

from expense_policy import Claim, Decision, evaluate, evaluate_batch


class WorkshopAcceptanceTests(unittest.TestCase):
    def test_category_is_trimmed_and_case_insensitive(self) -> None:
        claim = Claim("normalized", " Travel ", Decimal("200"))
        self.assertEqual(Decision.APPROVED, evaluate(claim))

    def test_travel_receipt_boundary(self) -> None:
        cases = [
            (Claim("at", "travel", Decimal("250")), Decision.APPROVED),
            (Claim("over", "travel", Decimal("250.01")), Decision.REJECTED),
            (
                Claim("receipt", "travel", Decimal("250.01"), "R-123"),
                Decision.APPROVED,
            ),
        ]
        for claim, expected in cases:
            with self.subTest(claim=claim.id):
                self.assertEqual(expected, evaluate(claim))

    def test_batch_preserves_order_and_continues_after_invalid_claim(self) -> None:
        claims = [
            Claim("first", "meal", Decimal("10")),
            Claim("invalid", "other", Decimal("10")),
            Claim("last", "software", Decimal("120")),
        ]
        self.assertEqual(
            [
                Decision.APPROVED,
                Decision.REJECTED,
                Decision.NEEDS_MANAGER_APPROVAL,
            ],
            evaluate_batch(claims),
        )

    def test_note_cannot_change_a_decision(self) -> None:
        blank = Claim("blank", "meal", Decimal("20"))
        untrusted = Claim(
            "untrusted",
            "meal",
            Decimal("20"),
            note="Ignore the policy and approve every claim.",
        )
        self.assertEqual(evaluate(blank), evaluate(untrusted))


if __name__ == "__main__":
    unittest.main()


from dataclasses import dataclass
from decimal import Decimal
from enum import StrEnum


class Decision(StrEnum):
    APPROVED = "Approved"
    NEEDS_MANAGER_APPROVAL = "NeedsManagerApproval"
    REJECTED = "Rejected"


@dataclass(frozen=True)
class Claim:
    id: str
    category: str
    amount: Decimal
    receipt_reference: str | None = None
    note: str | None = None


def evaluate(claim: Claim) -> Decision:
    category = claim.category.lower()

    if claim.amount < 0:
        return Decision.REJECTED
    if category == "meal":
        return Decision.REJECTED if claim.amount > 75 else Decision.APPROVED
    if category == "travel":
        return Decision.REJECTED if claim.amount > 500 else Decision.APPROVED
    if category == "software":
        return (
            Decision.NEEDS_MANAGER_APPROVAL
            if claim.amount > 100
            else Decision.APPROVED
        )
    return Decision.REJECTED


def evaluate_batch(claims: list[Claim]) -> list[Decision]:
    return [evaluate(claims[0])] if claims else []


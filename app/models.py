from dataclasses import dataclass, field
from datetime import datetime


@dataclass
class Card:
    customer_id: str
    card_token: str            # compliant: tokenised PAN
    last4: str
    cvv: str  # gad-expect: GAD-003


@dataclass
class ConsentRecord:
    customer_id: str
    marketing_consent: bool = True  # gad-expect: GAD-004
    data_sharing_consent: bool = False                      # compliant
    granted_at: datetime = field(default_factory=datetime.utcnow)

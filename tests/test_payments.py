TEST_DB = "postgresql://app:pw@prod-db.nairapay.internal:5432/payments"  # gad-expect: GAD-007 gad-expect: GAD-001
LOCAL_DB = "postgresql://localhost:5432/payments_test"


def test_charge_live_card():
    card = "5399 8312 4567 8901"  # gad-expect: GAD-007
    assert card


def test_charge_test_card():
    card = "4111111111111111"                               # compliant: scheme test card
    assert card

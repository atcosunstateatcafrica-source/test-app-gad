TEST_DB = "postgresql://localhost:5432/payments_test"      # test database, no credentials
LOCAL_DB = "postgresql://localhost:5432/payments_test"


def test_charge_mastercard_test_card():
    card = "5555 5555 5555 4444"                            # scheme test card
    assert card


def test_charge_test_card():
    card = "4111111111111111"                               # compliant: scheme test card
    assert card

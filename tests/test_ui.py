"""UI test for the naira-pay-demo fixture. Browser automation in tests is allowed (GAD-018 skips tests/)."""
from playwright.sync_api import sync_playwright  # compliant: test code, the app's own pages


def test_login_page_loads():
    with sync_playwright() as p:
        page = p.chromium.launch().new_page()
        page.goto("http://localhost:8000/login")

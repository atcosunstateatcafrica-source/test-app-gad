"""Bank account sync for the naira-pay-demo fixture (GAD-018: no screen scraping)."""
from selenium import webdriver  # gad-expect: GAD-018
from selenium.webdriver.common.by import By  # gad-expect: GAD-018
from .open_banking_client import fetch_transactions


def scrape_statement(customer, form):
    bank_password = form["bank_password"]  # gad-expect: GAD-018
    driver = webdriver.Chrome()
    driver.get("https://ibank.example-bank.ng/login")
    driver.find_element(By.ID, "user").send_keys(customer.internet_banking_username)  # gad-expect: GAD-018
    driver.find_element(By.ID, "pass").send_keys(bank_password)  # gad-expect: GAD-018
    return driver.page_source


def sync_statement(customer, consent):
    # compliant: open-banking API with the customer's consent
    return fetch_transactions(customer.account_id, consent_id=consent.id)


def save_bank_details(form):
    # compliant: bank name and account number are not login credentials; the app's own password is not a bank login
    return {"bank_name": form["bank_name"], "bank_account_number": form["bank_account_number"], "password": form["password"]}

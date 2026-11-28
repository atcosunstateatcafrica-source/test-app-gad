// Bank linking for the naira-pay-demo fixture (GAD-018: no screen scraping).
const puppeteer = require("puppeteer");  // gad-expect: GAD-018
import { chromium } from "playwright";  // gad-expect: GAD-018
import { connectAccount } from "./openBankingClient";

export async function linkBankByScraping({ onlineBankingUsername, onlineBankingPassword }) {  // gad-expect: GAD-018
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto("https://online.example-bank.ng");
  return page.content();
}

export async function linkBank(consentToken) {
  return connectAccount(consentToken);  // compliant: open-banking API
}

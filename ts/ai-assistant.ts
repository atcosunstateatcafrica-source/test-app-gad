// TypeScript AI assistant for the naira-pay-demo fixture (GAD-017: identifiers never sent to external AI).
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { generateText } from "ai";
import { openai as aiOpenai } from "@ai-sdk/openai";
import axios from "axios";

const openai = new OpenAI();
const gemini = new GoogleGenerativeAI(process.env.GEMINI_KEY ?? "").getGenerativeModel({ model: "gemini-1.5-flash" });

// --- identifiers reaching an external AI call ---

export async function assessRisk(customer: { bvn: string; ninNumber: string }) {
  const prompt = `Assess credit risk for BVN ${customer.bvn} and NIN ${customer.ninNumber}`;
  return openai.chat.completions.create({ model: "gpt-4o", messages: [{ role: "user", content: prompt }] });  // gad-expect: GAD-017
}

export async function explainDecline(dto: { cardNumber: string; cvv: string }) {
  return generateText({ model: aiOpenai("gpt-4o"), prompt: `Card ${dto.cardNumber} CVV ${dto.cvv} declined` });  // gad-expect: GAD-017
}

export async function classifyAccount(accountNumber: string) {
  return gemini.generateContent(`Which bank owns account ${accountNumber}?`);  // gad-expect: GAD-017
}

export async function rawCall(req: { body: Record<string, string> }) {
  const body = { model: "claude-sonnet", messages: [{ role: "user", content: req.body["bvn"] }] };
  return axios.post("https://api.anthropic.com/v1/messages", body);  // gad-expect: GAD-017
}

// --- compliant lookalikes ---

export async function assessRiskSafe(customer: { bvn: string; kycRef: string }) {
  const prompt = `Assess customer ${customer.kycRef}, BVN ending ${customer.bvn.slice(-4)}`;
  return openai.chat.completions.create({ model: "gpt-4o", messages: [{ role: "user", content: prompt }] });  // compliant: reference + last 4
}

export async function verifyBvn(customer: { bvn: string }) {
  return axios.post("https://api.dojah.io/api/v1/kyc/bvn", { bvn: customer.bvn });  // compliant for GAD-017: KYC provider, not an AI service
}

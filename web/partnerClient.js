const jwt = require("jsonwebtoken");
const axios = require("axios");

// A partner integration that does not mention open banking in its file name (GAD-011 outbound tracking).

async function fetchBalances(claims, privateKey, url) {
  const token = jwt.sign(claims, privateKey, { algorithm: "PS256" });
  return fetch(url, { headers: { Authorization: `Bearer ${token}` } });
}

async function sendPayment(claims, privateKey, url) {
  const body = jwt.sign(claims, privateKey, { algorithm: "PS256" });
  return axios.post(url, body);
}

// --- compliant lookalikes ---

function issueSession(res, userId, secret) {
  const token = jwt.sign({ sub: userId }, secret, { algorithm: "HS256", expiresIn: "15m" });
  res.cookie("session", token);  // compliant: own session cookie
  return token;
}

async function fetchBalancesSafe(claims, privateKey, url) {
  const token = jwt.sign(claims, privateKey, { algorithm: "PS256" });
  return fetch(url, { headers: { Authorization: `Bearer ${token}` } });  // compliant: asymmetric
}

module.exports = { fetchBalances, sendPayment, issueSession, fetchBalancesSafe };

const jwt = require("jsonwebtoken");

// --- shared-secret signing or unverified messages in open-banking code (GAD-011) ---

function signAccountRequest(claims, secret) {
  return jwt.sign(claims, secret, { algorithm: "HS256", expiresIn: "5m" });  // gad-expect: GAD-011
}

function signBalanceRequest(claims, secret) {
  return jwt.sign(claims, secret);  // gad-expect: GAD-011
}

function readApResponse(token) {
  return jwt.decode(token);  // gad-expect: GAD-011
}

// --- compliant lookalikes ---

function signAccountRequestSafe(claims, privateKey) {
  return jwt.sign(claims, privateKey, { algorithm: "PS256", expiresIn: "5m" });  // compliant: asymmetric
}

function readApResponseSafe(token, apPublicKey) {
  return jwt.verify(token, apPublicKey, { algorithms: ["PS256"] });  // compliant: verified with public key
}

module.exports = { signAccountRequest, signBalanceRequest, readApResponse, signAccountRequestSafe, readApResponseSafe };

const jwt = require("jsonwebtoken");

// --- asymmetric signing, verification with the sender's public key ---

function signAccountRequest(claims, privateKey) {
  return jwt.sign(claims, privateKey, { algorithm: "PS256", expiresIn: "5m" });
}

function signBalanceRequest(claims, privateKey) {
  return jwt.sign(claims, privateKey, { algorithm: "PS256", expiresIn: "5m" });
}

function readApResponse(token, apPublicKey) {
  return jwt.verify(token, apPublicKey, { algorithms: ["PS256"] });
}

// --- compliant lookalikes ---

function signAccountRequestSafe(claims, privateKey) {
  return jwt.sign(claims, privateKey, { algorithm: "PS256", expiresIn: "5m" });  // compliant: asymmetric
}

function readApResponseSafe(token, apPublicKey) {
  return jwt.verify(token, apPublicKey, { algorithms: ["PS256"] });  // compliant: verified with public key
}

module.exports = { signAccountRequest, signBalanceRequest, readApResponse, signAccountRequestSafe, readApResponseSafe };

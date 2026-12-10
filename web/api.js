const https = require("https");

const insecureAgent = new https.Agent({ minVersion: "TLSv1.2" });
const oldTlsAgent = new https.Agent({ minVersion: "TLSv1.2" });
const goodAgent = new https.Agent({ minVersion: "TLSv1.2" });

module.exports = { insecureAgent, oldTlsAgent, goodAgent };

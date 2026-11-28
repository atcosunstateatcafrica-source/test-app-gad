const https = require("https");

const insecureAgent = new https.Agent({ rejectUnauthorized: false }); // gad-expect: GAD-002
const oldTlsAgent = new https.Agent({ minVersion: "TLSv1" }); // gad-expect: GAD-002
const goodAgent = new https.Agent({ minVersion: "TLSv1.2" });

module.exports = { insecureAgent, oldTlsAgent, goodAgent };

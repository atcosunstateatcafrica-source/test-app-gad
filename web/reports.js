const cp = require('child_process');
const { exec, execFile } = require('child_process');

// --- shell commands and eval built from values (GAD-013) ---

function exportReport(accountId) {
  execFile('pdfgen', ['--account', accountId]);
}

function purgeAccount(accountId) {
  execFile('purge.sh', [accountId]);
}

const DISCOUNTS = { none: (amount) => amount, tenPercent: (amount) => amount * 0.9 };

function applyDiscount(formula, amount) {
  return DISCOUNTS[formula](amount);
}

// --- compliant lookalikes: argument lists, constant commands, safe parsing ---

function exportReportSafe(accountId) {
  execFile('pdfgen', ['--account', accountId]);  // compliant: argument list, no shell
}

function cleanTmp() {
  cp.exec('rm -rf /tmp/gad-reports');  // compliant: constant command
}

function parseRules(raw) {
  return JSON.parse(raw);  // compliant: safe parser
}

function findRef(text) {
  return /REF-\d+/.exec(text);  // compliant: RegExp.exec, not child_process
}

module.exports = { exportReport, purgeAccount, applyDiscount, exportReportSafe, cleanTmp, parseRules, findRef };

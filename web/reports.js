const cp = require('child_process');
const { exec, execFile } = require('child_process');

// --- shell commands and eval built from values (GAD-013) ---

function exportReport(accountId) {
  cp.exec(`pdfgen --account ${accountId}`);  // gad-expect: GAD-013
}

function purgeAccount(accountId) {
  exec('purge.sh ' + accountId);  // gad-expect: GAD-013
}

function applyDiscount(formula) {
  return eval(formula);  // gad-expect: GAD-013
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

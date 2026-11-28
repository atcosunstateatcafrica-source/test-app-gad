// ES-module imports of child_process (GAD-013). CommonJS require() cases are in reports.js.
import { exec, execFile } from 'child_process';
import * as cp from 'child_process';
import childProcess from 'node:child_process';
import { execSync as runShell } from 'child_process';

// --- shell commands built from values (GAD-013) ---

export function purgeExport(id) {
  exec(`purge ${id}`);  // gad-expect: GAD-013
}

export function zipExport(id) {
  cp.exec('zip -r export.zip ' + id);  // gad-expect: GAD-013
}

export function signExport(file) {
  childProcess.execSync(`gpg --sign ${file}`);  // gad-expect: GAD-013
}

export function moveExport(dest) {
  runShell(`mv /tmp/export.zip ${dest}`);  // gad-expect: GAD-013
}

// --- compliant lookalikes: constant commands, argument lists ---

export function clearExports() {
  exec('rm -rf /tmp/exports');  // compliant: constant command
}

export function convertExport(file) {
  execFile('pdfgen', ['--in', file]);  // compliant: argument list, no shell
}

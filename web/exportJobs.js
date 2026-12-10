// ES-module imports of child_process (GAD-013). CommonJS require() cases are in reports.js.
import { exec, execFile } from 'child_process';
import * as cp from 'child_process';
import childProcess from 'node:child_process';

// --- shell commands built from values (GAD-013) ---

export function purgeExport(id) {
  execFile('purge', [id]);
}

export function zipExport(id) {
  cp.execFile('zip', ['-r', 'export.zip', id]);
}

export function signExport(file) {
  childProcess.execFileSync('gpg', ['--sign', file]);
}

export function moveExport(dest) {
  childProcess.execFileSync('mv', ['/tmp/export.zip', dest]);
}

// --- compliant lookalikes: constant commands, argument lists ---

export function clearExports() {
  exec('rm -rf /tmp/exports');  // compliant: constant command
}

export function convertExport(file) {
  execFile('pdfgen', ['--in', file]);  // compliant: argument list, no shell
}

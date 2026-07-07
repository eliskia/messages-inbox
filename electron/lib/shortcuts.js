'use strict';

// User-configurable keyboard shortcuts. Defaults are written to a JSON file in
// the app's userData dir on first run; edit that file and relaunch to remap.
// Accelerator syntax is Electron's: e.g. "CmdOrCtrl+Shift+E", "Alt+Down".
// See https://www.electronjs.org/docs/latest/api/accelerator for valid keys.

const fs = require('fs');
const path = require('path');

const DEFAULTS = {
  archiveConversation: 'CmdOrCtrl+Shift+E',
  archiveAll: 'CmdOrCtrl+Shift+K',
  markRead: 'CmdOrCtrl+Shift+R',
  nextConversation: 'CmdOrCtrl+Down',
  prevConversation: 'CmdOrCtrl+Up',
  openInMessages: 'CmdOrCtrl+Shift+A',
};

function load(userDataDir) {
  const file = path.join(userDataDir, 'shortcuts.json');
  let user = {};
  try {
    user = JSON.parse(fs.readFileSync(file, 'utf8')) || {};
  } catch {
    // First run (or unreadable): seed the file with defaults + a comment so the
    // user has something to edit.
    try {
      const seed = { _comment: 'Edit accelerators then relaunch. Syntax: CmdOrCtrl+Shift+E, Alt+Down, etc. Delete this file to reset.', ...DEFAULTS };
      fs.writeFileSync(file, JSON.stringify(seed, null, 2));
    } catch { /* best effort */ }
  }
  // Merge: any missing/invalid key falls back to its default.
  const merged = {};
  for (const k of Object.keys(DEFAULTS)) {
    merged[k] = typeof user[k] === 'string' && user[k].trim() ? user[k].trim() : DEFAULTS[k];
  }
  merged._file = file;
  return merged;
}

module.exports = { load, DEFAULTS };

#!/usr/bin/env node
// Builds userscript/rooksy.user.js from the pieces in userscript/src (they are joined in file-name order).
const fs = require('fs'), path = require('path');
const dir = path.join(__dirname, 'src');
const parts = fs.readdirSync(dir).filter((f) => /^\d\d-.*\.(js|txt)$/.test(f)).sort();
let out = '';
for (const f of parts) {
    let s = fs.readFileSync(path.join(dir, f), 'utf8');
    if (f === '75-exports.js') {
        s += `    if (typeof module !== 'undefined' && module.exports) {           // Node tests
        module.exports = CORE;
        return;
    }
    if (window.__rooksyRunning) return;
    window.__rooksyRunning = true;
`;
    }
    out += s;
}
fs.writeFileSync(path.join(__dirname, 'rooksy.user.js'), out);
console.log('built rooksy.user.js from', parts.length, 'parts,', out.split('\n').length, 'lines');

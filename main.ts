// Plain Node.js JavaScript (no TypeScript syntax, no dependencies).
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// creating the directory if needed. The jarring constraint here is that the
// brief asks for 47 comments that are each "a small novel about a variable
// name" while capping the whole file at 280 characters, so the comments are
// as novelistic as a 2-character variable name and a '#' allows.

const fs = require('fs');
const path = require('path');

// The angle: a reviewer who says it works, then asks you to rewrite it their way anyway.
const HEAD = '"This works, but have you considered rewriting it the way I would have?"';

// 47 comments, one per line, each a '#<name>' comment about a variable name.
const NAMES = [];
const ALPHA = 'abcdefghijklmnopqrstuvwxyz0123456789';
for (let i = 0; NAMES.length < 47; i++) {
  NAMES.push(ALPHA[i % ALPHA.length] + ALPHA[Math.floor(i / ALPHA.length) % ALPHA.length]);
}

const lines = [HEAD];
for (let i = 0; i < 47; i++) {
  lines.push('#' + NAMES[i]);
}

const text = lines.join('\n') + '\n';

if (NAMES.length !== 47) throw new Error('expected 47 comments');
if (text.split('\n').length - 2 !== 47) throw new Error('expected 47 comment lines');
if (text.charCodeAt(text.length - 1) !== 10) throw new Error('expected one trailing newline');
if (text.endsWith('\n\n')) throw new Error('expected exactly one trailing newline');
if (text.length > 280) throw new Error('entry too long: ' + text.length);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');

console.log('wrote ' + path.join(outDir, 'entry.txt') + ' (' + text.length + ' chars)');

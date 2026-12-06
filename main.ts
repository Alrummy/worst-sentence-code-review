const fs = require('fs');
const path = require('path');

// The joke: a reviewer who says it works, then asks you to rewrite it their way anyway.
const ENTRY =
  '"This works, but have you considered rewriting it the way I would have?" ' +
  '\u2014 followed by 47 comments, each one a small novel about a variable name.';

const text = ENTRY + '\n';

if (text.split('\n').length !== 2) throw new Error('expected exactly one line');
if (text.length > 281) throw new Error('entry too long: ' + text.length);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');

console.log('wrote ' + path.join(outDir, 'entry.txt') + ' (' + ENTRY.length + ' chars)');

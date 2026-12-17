'use strict'
// Asserts the compatibility matrix lists this repo's current version.

const fs = require('node:fs')
const path = require('node:path')

const ROOT = path.resolve(__dirname, '..')
const version = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8')).version
const doc = fs.readFileSync(path.join(ROOT, 'docs', 'COMPATIBILITY-MATRIX.md'), 'utf8')

const row = doc.split('\n').find(l => l.startsWith('| UACP |'))
if (!row) {
  console.error('FAIL: docs/COMPATIBILITY-MATRIX.md has no UACP row')
  process.exit(1)
}
if (!row.includes(`| ${version} (`)) {
  console.error(`FAIL: UACP row in docs/COMPATIBILITY-MATRIX.md does not list package.json version ${version}`)
  process.exit(1)
}
if (!/^As of \d{4}-\d{2}-\d{2}\./m.test(doc)) {
  console.error('FAIL: docs/COMPATIBILITY-MATRIX.md has no "As of YYYY-MM-DD." line')
  process.exit(1)
}
console.log('compat-matrix OK')

#!/usr/bin/env node
// Ensures all schema files in schema/<version>/ and legacy schema/ use consistent canonical versions and bases in their $id.
// Run: node scripts/schema-lint.js
// CI: add as a step in .github/workflows/

const fs = require('node:fs')
const path = require('node:path')

const ROOT = path.join(__dirname, '..')
const SCHEMA_DIR = path.join(ROOT, 'schema')
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'))
const currentVersion = pkg.version
const VERSION_RE = /\/uacp\/schema\/(\d+\.\d+\.\d+)\//

let errors = 0

function checkDir(dir, expectedVersion, expectedBasePrefix, label) {
  const versions = new Set()
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.schema.json')).sort()
  for (const file of files) {
    const full = path.join(dir, file)
    const doc = JSON.parse(fs.readFileSync(full, 'utf8'))
    const id = doc['$id'] ?? ''
    const m = id.match(VERSION_RE)
    if (!m) {
      console.error(`ERROR ${label}/${file}: $id missing or no version segment — got: ${id}`)
      errors++
      continue
    }
    if (expectedBasePrefix && !id.startsWith(expectedBasePrefix)) {
      console.error(`ERROR ${label}/${file}: $id does not start with ${expectedBasePrefix} — got: ${id}`)
      errors++
      continue
    }
    versions.add(m[1])
    console.log(`  ${label}/${file}: ${m[1]}`)
  }
  if (versions.size > 1 || (versions.size === 1 && !versions.has(expectedVersion))) {
    console.error(`\nERROR: ${label} schema version mismatch — expected ${expectedVersion}, found ${[...versions].join(', ')}`)
    errors++
  }
}

const currentDir = path.join(SCHEMA_DIR, currentVersion)
if (!fs.existsSync(currentDir)) {
  console.error(`ERROR: missing current version schema directory: schema/${currentVersion}`)
  process.exit(1)
}

checkDir(currentDir, currentVersion, `https://fusionlayerapp.github.io/uacp/schema/${currentVersion}/`, `schema/${currentVersion}`)
checkDir(path.join(currentDir, 'extensions'), currentVersion, `https://fusionlayerapp.github.io/uacp/schema/${currentVersion}/extensions/`, `schema/${currentVersion}/extensions`)
checkDir(SCHEMA_DIR, '0.6.0', 'https://hn2.github.io/uacp/schema/0.6.0/', 'schema (0.6.0)')
checkDir(path.join(SCHEMA_DIR, 'extensions'), '0.6.0', 'https://hn2.github.io/uacp/schema/0.6.0/extensions/', 'schema/extensions (0.6.0)')

if (errors) {
  process.exit(1)
} else {
  console.log(`\nAll schemas consistent at ${currentVersion} (and published 0.6.0 preserved)`)
}

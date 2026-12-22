// Runs during the Docker build, before `next build`.
// Uploading a new version through GitHub's website adds and replaces files
// but never deletes old ones. Old pages left behind can break the build, so
// every file that is not listed in scripts/release-files.txt is removed from the build
// copy here (nothing is changed in the GitHub repository itself).
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const LIST = 'scripts/release-files.txt'
if (!fs.existsSync(LIST)) { console.log('prune: no ' + LIST + ', skipping'); process.exit(0) }
const keep = new Set(fs.readFileSync(LIST, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean))
const SKIP = new Set(['node_modules', '.git', '.next'])
let removed = 0

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const abs = path.join(dir, e.name)
    const rel = path.relative(root, abs).split(path.sep).join('/')
    if (e.isDirectory()) {
      if (SKIP.has(e.name) && dir === root) continue
      walk(abs)
      if (fs.readdirSync(abs).length === 0) fs.rmdirSync(abs)
    } else if (!keep.has(rel)) {
      fs.rmSync(abs, { force: true }); removed++
      console.log('prune: removed old file', rel)
    }
  }
}
walk(root)
console.log(`prune: ${removed} old file(s) removed`)

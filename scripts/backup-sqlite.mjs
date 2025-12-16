import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'

let src = path.join(process.cwd(), 'prisma', 'dev.db')
if (!fs.existsSync(src)) {
  src = path.join(process.cwd(), 'prisma', 'prisma', 'dev.db')
}
const backupsDir = path.join(process.cwd(), 'prisma', 'backups')
if (!fs.existsSync(backupsDir)) fs.mkdirSync(backupsDir, { recursive: true })
const stamp = new Date().toISOString().replace(/[:.]/g, '-')
const dest = path.join(backupsDir, `dev-${stamp}.db`)
fs.copyFileSync(src, dest)
const buf = fs.readFileSync(dest)
const hash = crypto.createHash('sha256').update(buf).digest('hex')
console.log(JSON.stringify({ ok: true, source: src, backup: dest, sha256: hash }))

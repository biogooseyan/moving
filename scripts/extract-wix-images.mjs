// Convert the largest AVIF variant of every unique Wix image into a PNG preview.
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const dir = process.argv[2]
const out = process.argv[3]
fs.mkdirSync(out, { recursive: true })

const best = new Map()
for (const f of fs.readdirSync(dir)) {
  if (!f.endsWith('.avif')) continue
  const key = f.replace(/_\d+_JpVY\.avif$/, '')
  const size = fs.statSync(path.join(dir, f)).size
  if (!best.has(key) || best.get(key).size < size) best.set(key, { f, size })
}

for (const [key, { f }] of best) {
  const base = key.split('~mv2')[0]
  await sharp(path.join(dir, f)).png().toFile(path.join(out, `${base}.png`))
}
console.log('converted', best.size)

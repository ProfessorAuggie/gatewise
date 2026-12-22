const fs = require('node:fs')
const path = require('node:path')
const output = path.resolve(__dirname, '../dist')
process.chdir(path.dirname(output))
let html = fs.readFileSync('index.html', 'utf8')
const manifest = JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'))
const files = new Set(['share.png', ...manifest.icons.map(icon => icon.src)])
for (const [,file] of html.matchAll(/(?:href|src)="([\w.-]+)"/g)) files.add(file)
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
const base = process.env.SITE_URL || (host && 'https://' + host)
if (base) {
  const url = new URL(base)
  if (!['https:', 'http:'].includes(url.protocol)) throw Error('Invalid SITE_URL')
  html = html.replaceAll('content="share.png"', 'content="' + url.origin + '/share.png"')
}
fs.mkdirSync(output,{recursive:true})
for (const file of files) fs.copyFileSync(file,path.join(output,file))
fs.writeFileSync(path.join(output,'index.html'),html)
console.log('GateGrid static site built in dist/')

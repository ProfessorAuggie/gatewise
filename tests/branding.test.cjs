const test = require('node:test')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {runInNewContext} = require('node:vm')
const read = file => readFileSync(file, 'utf8')

test('existing profiles migrate once without replacing new settings or drafts',()=>{
 const legacy = 'gatewise'
 const fields = ['', 'Schedule', 'Schedule-revision', 'Schedule-original', 'Layout', 'Theme']
 const values = new Map(fields.map(field=>[legacy+field,'saved-'+field]))
 values.set('working-0-1','scratch work')
 values.set('gategridTheme','dark')
 const localStorage = {
  get length(){return values.size},
  key:i=>[...values.keys()][i],
  getItem:k=>values.get(k)??null,
  setItem:(k,v)=>values.set(k,v)
 }
 const migrate=()=>runInNewContext(read('storage.js'),{localStorage})
 migrate()
 for(const field of fields.slice(0,-1))assert.equal(values.get('gategrid'+field),'saved-'+field)
 assert.equal(values.get('gategridTheme'),'dark')
 values.set('gategrid','more recent progress')
 migrate()
 assert.equal(values.get('gategrid'),'more recent progress')
 assert.equal(values.get('working-0-1'),'scratch work')
 assert.equal(values.get(legacy),'saved-')
})
test('metadata, icon files and homepage are evergreen',()=>{
 const manifest=JSON.parse(read('manifest.webmanifest'))
 const html=read('index.html')
 assert.equal(manifest.name,'GateGrid — GATE CSE Preparation Platform')
 assert.equal(manifest.description,require('../package.json').description)
 assert(html.includes('<title>'+manifest.name+'</title>'))
 assert(html.includes('Your preparation. Connected.'))
 assert.doesNotMatch(html, /20\d\d/)
 for(const icon of manifest.icons.filter(i=>i.type==='image/png')){
  const bytes=readFileSync(icon.src)
  assert.equal(icon.sizes,bytes.readUInt32BE(16)+'x'+bytes.readUInt32BE(20))
 }
})
test('source labels and downloads belong to the configured edition',()=>{
 const code=read('exam.js')+'\n;({syllabusSource,syllabusYear,paperArchive})'
 const {syllabusSource,syllabusYear,paperArchive}=runInNewContext(code)
 assert(syllabusSource.institute)
 for(const url of [syllabusSource.cs,syllabusSource.ga])assert(url.includes(syllabusYear))
 for(const [year,,paper,key] of paperArchive.papers){
  assert(paper.includes(year))
  assert(key.includes(year))
 }
 assert.equal(runInNewContext(code.replace('syllabusYear = '+syllabusYear,'syllabusYear = 9999')).syllabusSource,undefined)
})

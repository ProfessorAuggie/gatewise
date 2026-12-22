// Run with node tests/calendar.test.cjs from the project root.
const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const {runInNewContext} = require('node:vm')
const {makePlan,timeOf}=runInNewContext(
  ['data.js','schedules.js','timetable.js','calendar.js'].map(file=>readFileSync(file,'utf8')).join('\n') +
  '\n;({makePlan,timeOf})', {localStorage:{getItem:()=>null}, sessionStorage:{}})
const original=makePlan({start:'2025-02-07',week:[0,1,2,3,4,5,6]})
const on=date=>original.get(Date.parse(date))
assert.equal(original.size,328)
assert.equal(on('2025-03-08').length,0)
assert.equal(on('2025-08-29').length,0)
assert.equal(on('2025-10-01')[1].title,'Parsing')
assert.equal(on('2025-12-31').length,3)
assert.equal(on('2025-11-24')[0].title,'Test 7 · Round 9')
const compressed=makePlan({start:'2028-02-28',finish:'2028-12-30',week:[1,2,3,4,5]})
assert(compressed.has(Date.parse('2028-02-29')))
assert(!compressed.has(Date.parse('2028-03-04')))
const all=plan=>[...plan.values()].flat()
assert.equal(all(original).length,376)
assert.equal(timeOf(all(original)),35352)
assert.deepEqual(all(original),all(compressed))
const week=[0,1,2,3,4,5,6]
const exam='2027-02-07'
for(const [plan,start,count,mocks] of [
 ['original','2026-02-07',328,0],
 ['revision','2027-01-07',31,27],
 ['intensive','2026-11-07',92,32],
 ['structured','2026-08-07',184,35],
 ['annual','2026-02-07',365,37]
]){
 const back=makePlan({plan,mode:'exam',exam,week})
 assert.equal(back.size,count)
 assert.deepEqual(back,makePlan({plan,start,week}))
 assert.equal(all(back).filter(t=>t.title==='Full mock').length,mocks)
 assert.equal(new Set(all(back).map(t=>t.id)).size,all(back).length)
 const end=plan==='original'?'2026-12-31':'2027-02-06'
 assert.equal([...back.keys()].at(-1),Date.parse(end))
 const reduced=makePlan({plan,mode:'exam',exam,week:[1,3,5]})
 assert.equal(reduced.size,count)
 if(plan==='original')continue
 assert.equal([...reduced.keys()].at(-1),Date.parse(end))
 assert.equal(reduced.get(Date.parse(end)).length,3)
 const short=makePlan({plan,start,finish:exam,week:[1,2,3,4,5]})
 const withoutWeekly=map=>all(map).filter(t=>!t.id.startsWith('weekly')).map(t=>t.id)
 assert.deepEqual(withoutWeekly(back),withoutWeekly(short))
 assert.equal([...short.values()].at(-1).length,3)
 assert.equal(all(back).filter(t=>t.title==='Check admit card and ID').length,1)
 assert.equal(back.get(Date.parse('2027-02-01')).filter(t=>t.title==='Full mock').length,1)
 assert.equal(back.get(Date.parse('2027-02-03')).filter(t=>t.title==='Full mock').length,1)
}
assert.equal(makePlan({plan:'annual',start:'2026-02-07',week:[]}).size,0)
assert.equal(makePlan({plan:'revision',mode:'exam',exam:'2028-03-01',week}).has(Date.parse('2028-02-29')),true)
const examPlan=plan=>makePlan({plan,exam,mode:'exam',week})
const annual=examPlan('annual')
assert.equal(timeOf(annual.get(Date.parse('2026-02-07'))),360)
assert.equal(annual.get(Date.parse('2026-04-01'))[0].group,'Digital logic')
assert.equal(annual.get(Date.parse('2026-11-01'))[0].group,'Revision 1: all subjects')
const intensive=examPlan('intensive')
assert.equal(intensive.get(Date.parse('2027-01-01')).some(t=>t.title==='Sectional test'),true)
assert.equal(intensive.get(Date.parse('2027-01-02')).some(t=>t.title==='Full mock'),true)
const weekdayOnly=makePlan({plan:'revision',start:'2027-01-07',week:[1,2,3,4,5]})
assert(weekdayOnly.get(Date.parse('2027-01-08')).some(t=>t.id.startsWith('weekly')))
assert.equal(all(examPlan('revision')).filter(t=>t.id.endsWith('-apt')).length,13)

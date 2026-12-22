const test=require('node:test')
const assert=require('node:assert/strict')
const {readFileSync}=require('node:fs')
const {runInNewContext}=require('node:vm')
const {outline,subjects,flowRows,subjectGraph,ancestors}=runInNewContext(
 ['data.js','syllabus.js','flow.js'].map(f=>readFileSync(f,'utf8')).join('\n')+
 '\n;({outline,subjects,flowRows,subjectGraph,ancestors})'
)
assert.equal(flowRows.length,subjects.length)
subjects.forEach(([name],i)=>test(name+' flowchart covers its syllabus in dependency order',()=>{
 const graph=subjectGraph(i)
 assert.equal(graph.cards.length,outline[i].flat().length)
 assert.equal(graph.byId.size,graph.cards.length)
 for(const c of graph.cards){
  assert.equal(c.name,outline[i][c.j][c.k])
  assert(c.name && subjects[i][c.j+2].includes('|'))
  const path=ancestors(graph,c.id)
  assert(path.has(c.id))
  for(const id of c.parents){
   const parent=graph.byId.get(id)
   assert(parent.y<c.y)
   for(const earlier of ancestors(graph,id))assert(path.has(earlier))
  }
  for(const other of graph.cards){
   if(c!==other&&c.y===other.y)assert(Math.abs(c.x-other.x)>=220)
  }
 }
 for(const edge of graph.edges)assert(!/NaN|undefined/.test(edge.path))
}))

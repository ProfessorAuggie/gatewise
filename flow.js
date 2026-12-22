// Rows follow a suggested learning order. Each tuple is [topic, column, ...parents].
// Topic numbers index the subject's flattened syllabus, independent of layout order.
const flowRows = [
  [ // Engineering mathematics
    [[0,1],[10,3.6],[14,5.3],[7,7.5]],
    [[1,0,0],[2,1.6,0],[11,3.6,10],[15,5.3,14],[8,6.7,7],[25,8,7]],
    [[3,0,2],[4,1,2],[5,2,2],[12,3,11],[13,4,11],[16,5,15],[17,6,15],[9,7,8],[26,8,25]],
    [[6,2,5],[18,5.5,17],[19,8,25]],
    [[20,5.5,18,19],[21,6.5,19],[22,7.5,19],[23,8.5,19]],
    [[24,8.5,23]]
  ],
  [ // Digital logic
    [[0,1],[6,3]],
    [[1,0,0],[2,1,0],[3,2,0],[7,3,6]],
    [[4,1,1,2,3],[8,3,7]],
    [[5,1,4]]
  ],
  [ // Computer organization
    [[0,1.5]],
    [[1,0.5,0],[2,2.5,0]],
    [[7,0,1],[3,1.5,1,2],[4,2.5,1,2]],
    [[8,0,7],[10,1,7],[5,2.5,3,4]],
    [[9,0,8],[11,1,10],[6,2.5,5]],
    [[12,1,11]]
  ],
  [ // C and data structures
    [[0,1.5]],
    [[1,0,0],[2,1.5,0],[3,3,0]],
    [[4,0.5,1,2],[5,2.5,2,3]],
    [[6,1.5,4,5]],
    [[7,0.5,6],[8,1.5,6],[9,2.5,6]]
  ],
  [ // Algorithms
    [[0,1],[1,2]],
    [[2,0,0],[5,1,0,1],[8,2.5,1],[6,3.5,0]],
    [[4,0,2],[3,1,5],[7,2,5],[9,3,6,8],[10,4,6,8]]
  ],
  [ // Theory of computation
    [[0,0],[1,1]],
    [[2,0.5,0,1]],
    [[6,0,2],[3,1,2]],
    [[4,1,3]],
    [[5,1,4]],
    [[7,0.5,5,6],[8,1.5,4]],
    [[9,1.5,8]]
  ],
  [ // Compiler design
    [[0,1]],
    [[1,1,0]],
    [[2,0.5,1],[3,1.5,1]],
    [[4,1,2,3]],
    [[5,0,4],[6,1.5,4]],
    [[9,0,5,6],[7,1,6],[8,2,6]]
  ],
  [ // Operating system
    [[0,1.5]],
    [[1,1.5,0]],
    [[9,0,1],[5,1,1],[2,2,1],[3,3,1]],
    [[10,0,9],[6,2,2],[4,3,3]],
    [[7,1.5,5,6],[11,3,4]],
    [[8,1.5,7]]
  ],
  [ // Databases
    [[0,1.5]],
    [[1,1.5,0]],
    [[2,0,1],[3,1,1],[5,2,1],[7,3,1]],
    [[4,0.5,2,3],[6,2,5],[8,3,7]],
    [[10,0.5,4],[9,3,8]],
    [[11,0.5,10]]
  ],
  [ // Computer networks
    [[0,2]],
    [[1,0,0],[2,2,0],[5,4,0]],
    [[4,0,1,2],[3,1,2],[12,2,2],[6,3.5,5],[7,4.5,5]],
    [[9,0.5,12],[10,1.5,12],[11,2.5,12],[13,3.5,12],[8,4.5,7]],
    [[14,1,11],[16,3,13]],
    [[15,1,14],[17,3,16]],
    [[18,3,17]]
  ],
  [ // General aptitude
    [[0,0],[3,1],[8,3],[15,5.5],[18,7]],
    [[1,0,0],[2,1,0],[9,2,8],[10,3,8],[11,4,8],[16,5,15],[17,6,15],[19,7,18]],
    [[4,0.5,1,2,3],[6,2,9],[13,3,9],[14,4,11],[12,6,17],[20,7,19]],
    [[5,0.5,4],[7,2,6],[21,7,20]],
    [[22,7,21]]
  ]
]
function subjectGraph(i){
 const topics=outline[i].flatMap((group,j)=>group.map((name,k)=>({name,j,k})))
 const cards=flowRows[i].flatMap((row,r)=>row.map(([id,x,...parents])=>({
  ...topics[id],id,parents,x:36+252*x,y:42+r*145
 })))
 const width=Math.max(...cards.map(t=>t.x))+256
 const height=cards.at(-1).y+128
 const byId=new Map(cards.map(c=>[c.id,c]))
 const edges=cards.flatMap(to=>to.parents.map(id=>{
  const from=byId.get(id)
  const x=from.x+110,y=from.y+86,end=to.x+110
  // Route long links through a free vertical lane between the intervening cards.
  let path=`M${x} ${y} C${x} ${y+32} ${end} ${to.y-32} ${end} ${to.y}`
  if(to.y-y>145){
   const bypass={0:{25:8.65},5:{6:0,4:1.65},7:{5:1},10:{3:1.55}}
   const via=bypass[i][id]*252+146
   path=`M${x} ${y} C${x} ${y+32} ${via} ${y+32} ${via} ${y+59} V${to.y-59} C${via} ${to.y-32} ${end} ${to.y-32} ${end} ${to.y}`
  }
  return {from:id,to:to.id,path}
 }))
 return {cards,byId,width,height,edges}
}

function ancestors(graph,id){
 const path=new Set()
 function visit(current){
  if(path.has(current))return
  path.add(current)
  graph.byId.get(current).parents.forEach(visit)
 }
 if(id!=null)visit(id)
 return path
}
let disposeFlow=()=>{}
function flowPage(i){
 const graph=subjectGraph(i)
 const {cards,width,height,byId,edges}=graph
 const checked=c=>!!state[key(i,c.j,c.k)]
 const count=c=>outline[i][c.j].filter((_,k)=>state[key(i,c.j,k)]).length
 $('#learn').innerHTML=`
 <div class="crumb"><a href="#path">Study path</a> / Subject flowchart</div>
 <div class="flowHeading row"><h1>${subjects[i][0]}</h1>
 <select aria-label="Switch subject" id="switchFlow">${subjects.map(([name],index)=>`<option value="${index}" ${index===i?'selected':''}>${name}</option>`).join('')}</select></div>
 <section class="graph" aria-label="Topic flowchart">
 <div class="graphTools row"><h2 class="row">${icon('tree')} Topic flowchart</h2>
 <select id="chooseTopic" aria-label="Choose a topic"><option value="" disabled selected>Choose a topic</option>${cards.map(c=>`<option value="${c.id}">${c.name}</option>`).join('')}</select>
 <div class="zoomTools row"><button aria-label="Zoom out">−</button><button aria-label="Reset zoom"></button><button aria-label="Zoom in">+</button><button aria-label="Fit flowchart">Fit</button></div>
 <button id="shuffle" aria-label="Random practice" title="Random practice"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 5h3c6 0 8 14 14 14h3m-4-4 4 4-4 4M2 19h3q3 0 5-4M14 9q2-4 5-4h3m-4-4 4 4-4 4"/></svg></button>
 <span id="flowStat"></span></div>
 <div id="guide" aria-live="polite"></div>
 <div id="board" tabindex="0" role="region" aria-label="Topic diagram. Arrow keys to move, plus and minus to zoom, zero to fit.">
 <div id="sheet"><div id="drawing" style="width:${width}px;height:${height}px">
 <svg aria-hidden="true" fill="none" viewBox="0 0 ${width} ${height}">${edges.map(e=>`<path d="${e.path}"/>`).join('')}</svg>
 ${cards.map(c=>`<button class="topicBox ${c.parents.length?'':'origin'}" data-id="${c.id}" aria-haspopup="dialog" style="left:${c.x}px;top:${c.y}px">
 <span class="topicLabel"></span><span class="topicTitle">${c.name}</span><span class="topicMeter"><span></span></span><span class="topicCount"></span></button>`).join('')}
 </div></div></div>
 <div class="graphFoot row"><span>Bars show lesson progress. A check marks a completed topic.</span>
 <a href="${url(i,resumeAt(i))}" class="row" id="flowResume">Open lesson ${icon('arrow')}</a></div></section>`
 const board=$('#board'), sheet=$('#sheet'),drawing=$('#drawing'),guide=$('#guide')
 const tiles=Array.from(drawing.querySelectorAll('.topicBox'))
 const paths=Array.from(drawing.querySelectorAll('path'))
 const [minus,reset,plus,fit]=$('.zoomTools').querySelectorAll('button')
 function refresh(){
  $('#flowStat').textContent=done(i)+' / '+counts[i]+' topics · '+pct(i)+'%'
  $('#flowResume').href=url(i,resumeAt(i))
  tiles.forEach((tile,n)=>{
   const c=cards[n],value=count(c),size=outline[i][c.j].length
   tile.classList.toggle('completed',checked(c))
   tile.querySelector('.topicCount').textContent=(checked(c)?'✓  ':'')+value+' / '+size
   tile.querySelector('.topicMeter span').style.width=(100*value/size)+'%'
   tile.setAttribute('aria-label',c.name+(checked(c)?', completed':'')+', lesson progress '+value+' of '+size)
  })
 }
 function highlight(id=null){
  const target=byId.get(id),path=ancestors(graph,id)
  guide.scrollLeft=0
  guide.textContent=target?target.name+' · '+(target.parents.length?'Builds on '+target.parents.map(p=>byId.get(p).name).join(', '):'Start here'):matchMedia('(pointer: coarse)').matches?'Drag to move. Pinch to zoom. Hold to trace, tap to study.':'Drag to move. Hover or focus to trace a suggested path. Select a topic to study.'
  tiles.forEach((tile,n)=>{
   const c=cards[n],active=path.has(c.id)
   tile.classList.toggle('dim',!!target&&!active)
   tile.classList.toggle('upstream',active)
   tile.classList.toggle('target',id===c.id)
   tile.querySelector('.topicLabel').textContent=active?id===c.id?'Target':'Prerequisite':''
  })
  paths.forEach((p,n)=>p.classList.toggle('lit',path.has(edges[n].to)))
 }
 let scale=1
 const clamp=s=>Math.max(.12,Math.min(2,s))
 function zoom(s,x=board.clientWidth/2,y=board.clientHeight/2){
  const next=clamp(s)
  const left=(board.scrollLeft+x-drawing.offsetLeft)/scale
  const top=(board.scrollTop+y-drawing.offsetTop)/scale
  scale=next
  sheet.style.width=Math.ceil(width*scale)+'px'
  sheet.style.height=Math.ceil(height*scale)+'px'
  drawing.style.transform='scale('+scale+')'
  drawing.style.left=Math.max(0,(board.clientWidth-width*scale)/2)+'px'
  drawing.style.top=Math.max(0,(board.clientHeight-height*scale)/2)+'px'
  board.scrollTo(left*scale-x+drawing.offsetLeft,top*scale-y+drawing.offsetTop)
  reset.textContent=Math.round(scale*100)+'%'
  minus.disabled=scale<=.12
  plus.disabled=scale>=2
 }
 function fitAll(){zoom(Math.min(1,board.clientWidth/width,board.clientHeight/height))}
 function center(c){
  board.scrollTo((c.x+110)*scale+drawing.offsetLeft-board.clientWidth/2,(c.y+43)*scale+drawing.offsetTop-board.clientHeight/2)
 }
 minus.onclick=()=>zoom(scale-.15)
 plus.onclick=()=>zoom(scale+.15)
 reset.onclick=()=>zoom(1)
 fit.onclick=fitAll
 board.onkeydown=e=>{
  if(e.ctrlKey||e.metaKey)return
  const moves={ArrowUp:[0,-70],ArrowDown:[0,70],ArrowLeft:[-70,0],ArrowRight:[70,0]}
  if(moves[e.key])board.scrollBy(...moves[e.key])
  else if(e.key==='+'||e.key==='=')plus.click()
  else if(e.key==='-')minus.click()
  else if(e.key==='0')fitAll()
  else if(e.key==='Escape')highlight()
  else return
  e.preventDefault()
 }
 board.onwheel=e=>{
  if(!e.ctrlKey&&!e.metaKey)return
  e.preventDefault()
  const rect=board.getBoundingClientRect()
  zoom(scale*Math.exp(-e.deltaY*.003),e.clientX-rect.left,e.clientY-rect.top)
 }
 function openTopic(c,practice=false){
  highlight(c.id)
  const [lesson,idea]=note(i,c.j)
  const [question,answer]=recall[i][c.j].split('|')
  const links=ids=>ids.map(id=>`<button class="flowLink" data-go="${id}">${byId.get(id).name} ${icon('arrow')}</button>`).join('')
  const next=edges.filter(e=>e.from===c.id).map(e=>e.to)
  modal.classList.add('flowDrawer')
  show(lesson,c.name,`
   <label class="check"><input id="topicDone" type="checkbox" ${checked(c)?'checked':''}><span>Topic completed</span></label>
   ${c.parents.length?'<h3>Builds on</h3>'+links(c.parents):'<p>Suggested starting topic</p>'}
   <h3>Lesson review</h3><p>${idea}</p>
   <a class="lessonLink row" href="${url(i,c.j)}">Open guided lesson ${icon('arrow')}</a>
   <div class="recall"><strong>Lesson practice</strong><br>${question}<details><summary>Show solution</summary>${answer}</details></div>
   ${next.length?'<h3>Study next</h3>'+links(next):''}
   <button class="primary" id="flowQuiz">Subject quiz ${icon('arrow')}</button>`)
  if(practice)content.querySelector('.recall').scrollIntoView({block:'nearest'})
  $('#topicDone').onchange=e=>{
   state[key(i,c.j,c.k)]=e.target.checked
   state.last=i
   localStorage.gategrid=JSON.stringify(state)
   refresh()
  }
  content.querySelectorAll('[data-go]').forEach(btn=>btn.onclick=()=>{
   const next=byId.get(+btn.dataset.go)
   center(next)
   openTopic(next)
  })
  $('#flowQuiz').onclick=()=>{modal.classList.remove('flowDrawer');quiz(i)}
 }
 const closeDrawer=()=>{modal.classList.remove('flowDrawer');highlight()}
 modal.addEventListener('close',closeDrawer)
 $('#switchFlow').onchange=e=>location.hash='flow-'+e.target.value
 $('#chooseTopic').onchange=e=>{
  const c=byId.get(+e.target.value)
  e.target.value=''
  center(c)
  openTopic(c)
 }
 $('#shuffle').onclick=()=>{
  const pool=cards.filter(c=>!checked(c))
  const choices=pool.length?pool:cards
  const c=choices[Math.floor(Math.random()*choices.length)]
  center(c)
  openTopic(c,true)
 }
 const pointers=new Map()
 const distance=()=>{
  const [a,b]=pointers.values()
  return Math.hypot(a.x-b.x,a.y-b.y)
 }
 let drag,timer,skip=false
 board.onpointerdown=e=>{
  if(e.button!==0)return
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
  e.target.setPointerCapture(e.pointerId)
  if(pointers.size>1){
   clearTimeout(timer)
   skip=true
   drag=null
   return
  }
  skip=false
  const tile=e.target.closest('.topicBox')
  drag={x:e.clientX,y:e.clientY,left:board.scrollLeft,top:board.scrollTop,id:e.pointerId}
  if(tile&&e.pointerType!=='mouse')timer=setTimeout(()=>{highlight(+tile.dataset.id);skip=true},450)
  if(!tile)highlight()
 }
 board.onpointermove=e=>{
  if(!pointers.has(e.pointerId))return
  if(pointers.size===2){
   const before=distance()
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
   const [a,b]=pointers.values(),rect=board.getBoundingClientRect()
   if(before>0)zoom(scale*distance()/before,(a.x+b.x)/2-rect.left,(a.y+b.y)/2-rect.top)
   return
  }
  if(!drag||e.pointerId!==drag.id)return
  const dx=e.clientX-drag.x,dy=e.clientY-drag.y
  if(Math.hypot(dx,dy)>6){
   clearTimeout(timer)
   skip=true
   board.scrollTo(drag.left-dx,drag.top-dy)
  }
 }
 board.onpointerup=board.onpointercancel=board.onlostpointercapture=e=>{
  if(pointers.delete(e.pointerId)){clearTimeout(timer);drag=null}
 }
 board.oncontextmenu=e=>e.preventDefault()
 tiles.forEach((tile,n)=>{
  const c=cards[n]
  tile.onpointerenter=e=>{if(e.pointerType==='mouse'&&!e.buttons&&!modal.open)highlight(c.id)}
  tile.onpointerleave=e=>{if(e.pointerType==='mouse'&&!modal.open)highlight()}
  tile.onfocus=()=>{if(tile.matches(':focus-visible')){highlight(c.id);center(c)}}
  tile.onblur=()=>{if(!modal.open)highlight()}
  tile.onclick=e=>{if(!skip||!e.detail)openTopic(c)}
 })
 refresh()
 highlight()
 let lastWidth=0
 const resize=new ResizeObserver(()=>{
  if(lastWidth===board.clientWidth)return
  lastWidth=board.clientWidth
  zoom(Math.max(.78,Math.min(1,lastWidth/width,board.clientHeight/height)))
  board.scrollTo(0,0)
  if(width*scale>lastWidth)center(cards[0])
 })
 resize.observe(board)
 disposeFlow=()=>{
  resize.disconnect()
  clearTimeout(timer)
  modal.removeEventListener('close',closeDrawer)
  modal.classList.remove('flowDrawer')
  disposeFlow=()=>{}
 }
}

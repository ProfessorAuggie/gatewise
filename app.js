const $=s=>document.querySelector(s),modal=$('dialog'),content=$('#body'),search=$('input'),filter=$('select')
const site='https://gate2027.iitm.ac.in'
const pages=['Syllabus','Practice','Past papers','Saved','Study path','Calendar'],routes=['syllabus','practice','papers','saved','path','calendar']
const root=document.documentElement
function theme(){
 const dark=root.dataset.theme==='dark'
 $('#theme').innerHTML=icon(dark?'sun':'moon')
 $('#theme').title='Switch to '+(dark?'light':'dark')+' mode'
 $('#theme').setAttribute('aria-label',$('#theme').title)
}
$('#theme').onclick=()=>{
 localStorage.gatewiseTheme=root.dataset.theme=root.dataset.theme==='dark'?'light':'dark'
 theme()
}
theme()
function layout(name){
 localStorage.gatewiseLayout=name
 render()
}
const state=JSON.parse(localStorage.gatewise||'{}')
const counts=outline.map(rows=>rows.flat().length),total=counts.reduce((a,b)=>a+b)
const key=(i,j,k)=>'item-'+i+'-'+j+'-'+k
const label=i=>i===10?'General aptitude':'Section '+String(i+1).padStart(2,'0')
const note=(i,j)=>subjects[i][j+2].split('|')
const done=i=>outline[i].reduce((sum,row,j)=>sum+row.filter((_,k)=>state[key(i,j,k)]).length,0)
const pct=i=>Math.floor(100*done(i)/counts[i])
const bar=p=>'<div class="track"><div style="width:'+p+'%"></div></div>'
let page
outline.forEach((rows,i)=>rows.forEach((row,j)=>{
 if(state[i+'-'+j]) {
 row.forEach((_,k)=>state[key(i,j,k)]=true)
 delete state[i+'-'+j]
 }
}))
function save(){
 localStorage.gatewise=JSON.stringify(state)
 render()
}
function bookmark(i){
 state['b'+i]=!state['b'+i]
 save()
}
function route(){
 page=routes.indexOf(location.hash.slice(1))
 if(page<0)page=4
 search.value=filter.value=''
 render()
 window.scrollTo(0,0)
}
function matches(s){
 return s.toLowerCase().includes(search.value.trim().toLowerCase())
}
function groupMatches(i,j){
 return [note(i,j)[0],...outline[i][j]].some(matches)
}
function render(){
 $('nav').innerHTML=[4,5,0,1,2,3].map(n=>`<button ${page===n?'aria-current="page"':''} onclick="location.hash='${routes[n]}'">${icon(['book','Practice','layers','Bookmarks','tree','calendar'][n])}${pages[n]}</button>`).join('')
 const completed=subjects.reduce((sum,_,i)=>sum+done(i),0)
 const list=localStorage.gatewiseLayout==='list'
 $('#grid').classList.toggle('list',list&&page!==2)
 $('#views').innerHTML=['Grid','List'].map((view,i)=>`<button title="${view} view" aria-label="${view} view" aria-pressed="${list===Boolean(i)}" onclick="layout('${view.toLowerCase()}')">${icon(i?'list':'Subjects')}</button>`).join('')
 const percentage=completed===0?0:Math.max(1,Math.floor(100*completed/total))
 $('#progress').innerHTML=`<span class="ring" style="--done:${100*completed/total}%"><b>${percentage}%</b></span><span class="progress-copy">Your progress<small>${completed} of ${total} topics completed</small><span class="row">View breakdown ${icon('arrow')}</span></span>`
 $('#stats').textContent='Computer Science and Information Technology'
 $('#start').innerHTML=(completed===total?'Review subjects':completed?'Continue learning':'Start learning')+icon('arrow')
 const learning=page>=4
 const lesson=location.hash.match(/^#lesson-(\d+)-(\d+)$/)
 const inside=learning&&lesson&&!!examples[+lesson[1]]?.[+lesson[2]]
 $('#hero').hidden=page!==4||inside
 $('#learn').hidden=!learning
 $('.toolbar').hidden=$('#grid').hidden=learning
 if(page===5)return calendar()
 if(learning){
   if(inside)lessonPage(+lesson[1],+lesson[2])
   else roadmap()
   return
 }
 $('#learn').replaceChildren()
 $('.tools').hidden=page===2
 $('.filter').hidden=page===1
 $('#filterText').textContent=filter.value||'Filter'
 if(page===2)return papers()
 const ids=subjects.map((_,i)=>i).filter(i=>{
 if(page===3&&!state['b'+i])return false
 if(filter.value&&filter.value!==(pct(i)===100?'Completed':done(i)?'In progress':'Not started'))return false
 return matches(subjects[i][0])||matches(summaries[i])||outline[i].some((_,j)=>groupMatches(i,j))
 })
 $('h2').innerHTML=(page===0?(search.value||filter.value?'Subjects':'All subjects'):['','Practice quizzes','','Saved subjects'][page])+' <span class="count">'+ids.length+'</span>'
 $('#grid').innerHTML=ids.map(i=>{
 const [name,symbol]=subjects[i],saved=!!state['b'+i]
 return `<article class="subject">
 <div class="tile">${icon(({0:'sigma',6:'layers',10:'bulb'})[i]||symbol)}</div>

 <button class="save ${saved?'saved':''}" aria-pressed="${saved}" aria-label="Save ${name}" onclick="bookmark(${i})">${icon('Bookmarks')}</button>
 <button class="title" onclick="${page===1?'quiz':'study'}(${i})">${name}</button><p>${summaries[i]}</p><div class="completion">
 ${page===1?`<div class="row meta">${state['score'+i]?'Last score · '+state['score'+i]:'3 questions'}${icon('arrow')}</div>`:`<div class="row meta"><span>${done(i)} / ${counts[i]} topics</span>${pct(i)}%</div>${bar(pct(i))}`}
 </div></article>`
 }).join('')||'<p>'+(page===3&&!search.value&&!filter.value?'Save subjects using the bookmark on each card.':'No matching subjects. Try a different search or filter.')+'</p>'
}
function show(tag,title,html){
 $('#tag').textContent=tag
 content.innerHTML='<h2 id="dialogTitle">'+title+'</h2>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
 $('#close').focus()
}
function study(i,resume=false){
 const rows=outline[i]
 const first=rows.findIndex((row,j)=>resume?row.some((_,k)=>!state[key(i,j,k)]):groupMatches(i,j))
 const groups=rows.map((row,j)=>{
 const [title,text]=note(i,j)
 const [prompt,answer]=recall[i][j].split("|")
 return `<details ${j===Math.max(first,0)||(!resume&&search.value&&groupMatches(i,j))?'open':''}>
 <summary>${title}<span>${row.filter((_,k)=>state[key(i,j,k)]).length} / ${row.length}</span></summary>
 <a class="lessonLink row" href="#lesson-${i}-${j}">Open guided lesson ${icon("arrow")}</a>
 <p><strong>Revision note</strong><br>${text}</p>
 ${row.map((topic,k)=>`<label class="check"><input type="checkbox" onchange="mark(this,${i},${j},${k})" ${state[key(i,j,k)]?'checked':''}><span>${topic}</span></label>`).join('')}
 <div class="recall"><strong>Quick check</strong><br>${prompt}<details><summary>Show solution</summary>${answer}</details></div>
 </details>`
 }).join('')
 show(label(i),subjects[i][0],`<div id="status"></div>${groups}<button class="primary" onclick="quiz(${i})">Practice this subject ${icon('arrow')}</button>`)
 statusBar(i)
}
function statusBar(i){
 $('#status').innerHTML=done(i)+' of '+counts[i]+' topics completed'+bar(pct(i))
}
function mark(box,i,j,k){
 state[key(i,j,k)]=box.checked
 state.last=i
 const group=box.closest('details')
 group.querySelector('summary span').textContent=group.querySelectorAll(':checked').length+' / '+outline[i][j].length
 statusBar(i)
 save()
}
function overview(){
 show('Syllabus tracker','Your progress',subjects.map(([name],i)=>`<button class="link" onclick="study(${i},true)">${name}<span>${done(i)} / ${counts[i]}</span>${bar(pct(i))}</button>`).join(''))
}
const link=(url,name)=>`<a class="row" target="_blank" rel="noopener" href="${url}">${name} ${icon('external')}</a>`
function sources(){
 show('IIT Madras · GATE 2027','Official syllabus',`<p>Read the original syllabi from the organizing institute. Gatewise groups the listed material into ${total} checklist items. The revision notes and practice quizzes are independent study aids.</p>
 ${['CS','GA'].map((code,i)=>'<div class="link">'+link(site+'/static/doc/GATE2027_Syllabus/'+code+'_GATE2027_Syllabus.pdf',i?'General Aptitude (PDF)':'Computer Science and Information Technology (PDF)')+'</div>').join('')}
 <div class="link">${link(site+'/exam_papers_and_syllabus','All GATE 2027 test papers and syllabi')}</div>`)
}
function papers(){
 $('h2').textContent='Official past papers'
 const base=site+'/static/doc/download/'
 $('#grid').innerHTML=[2026,2025,2024].flatMap(y=>[1,2].map(n=>{
 const cs='CS'+n
 const [paper,answers]=y===2026?['2026/QPs/'+cs,'2026/Keys/'+cs+'_Keys']:y===2025?['2025/'+cs+'2025','2025_Key/'+cs+'_Keys']:['2024/'+cs+'24S'+(n+4),'2024/'+cs+'FinalAnswerKey']
 return `<article><div class="section">GATE · Session ${n}</div><h3>${y} Computer Science · ${cs}</h3><div class="link">${link(base+paper+'.pdf','Question paper')}</div><br>${link(base+answers+'.pdf','Answer key')}</article>`
 })).join('')+link(site+'/download','Full IIT Madras archive')
}
function quiz(i,n=0,score=0){
 if(n===3){
 state['score'+i]=score+' / 3';save()
 show(subjects[i][0],'You scored '+score+' / 3',`<button class="primary" onclick="study(${i})">Review subject</button><button class="link" onclick="quiz(${i})">Try again</button>`)
 return
 }
 const [question,correct,b,c,why]=[subjects[i].at(-1),...extra[i]][n].split('|')
 show('Practice · '+(n+1)+' of 3',question,'')
 const choices=[correct,b,c]
 for(let j=2;j>0;j--){
 const k=Math.floor(Math.random()*(j+1))
 ;[choices[j],choices[k]]=[choices[k],choices[j]]
 }
 choices.forEach(answer=>{
 const btn=document.createElement('button')
 btn.className='choice';btn.textContent=answer
 btn.onclick=()=>{
 const ok=answer===correct
 content.querySelectorAll('button').forEach(el=>{
 el.disabled=true
 if(el.textContent===correct)el.classList.add('correct')
 })
 if(!ok)btn.classList.add('wrong')
 content.insertAdjacentHTML('beforeend',`<p role="status"><strong>${ok?'Correct!':'Answer · '+correct}</strong><br>${why}</p><button class="primary" onclick="quiz(${i},${n+1},${score+Number(ok)})">${n===2?'See results':'Next question'} ${icon('arrow')}</button>`)
 }
 content.append(btn)
 })
}
$('.search').insertAdjacentHTML('afterbegin',icon('search'))
$('.filter').insertAdjacentHTML('beforeend',icon('filter')+'<span id="filterText"></span>')
$('#close').innerHTML=icon('close')
$('#source').insertAdjacentHTML('afterbegin',icon('book'))

search.oninput=filter.onchange=render
window.onhashchange=()=>{modal.close();route()}
window.onkeydown=e=>{
 if(e.key==='/'&&!modal.open&&page<4&&page!==2&&document.activeElement!==search){e.preventDefault();search.focus()}
}
route()

const paths={
Subjects:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
Practice:'M8 5H4v16h16V5h-4M8 3h8v4H8zM8 14l3 3 5-6',
Bookmarks:'M5 21V4q0-2 2-2h10q2 0 2 2v17l-7-5z',
gate:'M2 7h5M2 17h5M7 4h5a8 8 0 0 1 0 16H7ZM20 12h3',
cpu:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3',
code:'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
tree:'M9 2h6v6H9zM12 8v4M5 16v-4h14v4M2 16h6v6H2zM16 16h6v6h-6z',
nodes:'M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0M8 11l8-5M8 13l8 5M19 8v8',
screen:'M2 4h20v14H2zM12 18v3M7 21h10',
db:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
arrow:'M3 12h18m-7-7 7 7-7 7'}
const icon=k=>paths[k]?'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>':k
const $=s=>document.querySelector(s), modal=$('dialog'),content=$('#body'),search=$('input'),nav=$('nav')
const pages=['Subjects','Practice','Bookmarks'],state=JSON.parse(localStorage.gatewise||'{}')
const topics=i=>subjects[i].slice(2,-1),done=i=>topics(i).filter((_,j)=>state[i+'-'+j]).length
let page=0
function toggle(key){
 state[key]=!state[key]
 localStorage.gatewise=JSON.stringify(state)
 render()
}
function go(i){page=i;search.value='';render()}
function render(){
 nav.innerHTML=pages.map((p,i)=>`<button class="${i===page?'active':''}" onclick="go(${i})">${icon(p)}${p}</button>`).join('')
 const ids=subjects.map((_,i)=>i).filter(i=>(page!==2||state['b'+i])&&[subjects[i][0],...topics(i)].some(s=>s.split('|')[0].toLowerCase().includes(search.value.trim().toLowerCase())))
 const total=subjects.reduce((n,_,i)=>n+done(i),0)
 $('#intro').textContent=page===1?'Test your understanding with one question per subject.':total?total+' of '+subjects.reduce((n,_,i)=>n+topics(i).length,0)+' topics complete. Pick up where you left off.':'Explore the syllabus, track your progress, and practice for GATE.'
 $('#start').innerHTML=(page===1?'Start practice':total?'Continue learning':'Start learning')+icon('arrow')
 $('#start').onclick=()=>openCard(ids.find(i=>page===1?!state['q'+i]:done(i)<topics(i).length)??ids[0]??0,true)
 $('#heading').innerHTML=(page===0?'All subjects':pages[page])+' <b class="count">'+ids.length+'</b>'
 $('#grid').innerHTML=ids.map(i=>{
 const [name,k]=subjects[i],c=['3265ef','8b46de','039d82','ec7625','da4487','138ec8'][i%6],n=topics(i).length,p=Math.round(done(i)*100/n),saved=!!state['b'+i]
 return `<article><div class="row"><div class="icon" style="color:#${c};background:#${c}16">${icon(k)}</div><button aria-label="Bookmark ${name}" aria-pressed="${saved}" class="save ${saved?'saved':''}" onclick="toggle('b${i}')">${icon('Bookmarks')}</button></div><button class="title" onclick="openCard(${i})">${name}</button><div class="row meta">${page===1?(state['q'+i]?'Solved · Try again':'1 practice question')+icon('arrow'):'<span>'+n+' topics</span><span>'+p+'%</span>'}</div>${page===1?'':'<div class="track"><div style="width:'+p+'%"></div></div>'}</article>`
 }).join('')||'<p>'+(search.value?'No matching subjects or topics.': 'Bookmark a subject to find it here.')+'</p>'
}
function openCard(i,resume=false){
 if(page===1)return quiz(i)
 let first=topics(i).findIndex((s,j)=>resume?!state[i+'-'+j]:search.value&&s.split('|')[0].toLowerCase().includes(search.value.toLowerCase()))
 content.innerHTML='<h2>'+subjects[i][0]+'</h2>'+topics(i).map((s,j)=>{
 const [title,note]=s.split('|'),key=i+'-'+j
 return `<details ${j===first?'open':''}><summary>${title}</summary><p>${note}</p><p><label><input type="checkbox" onchange="toggle('${key}')" ${state[key]?'checked':''}> Completed</label></p></details>`
 }).join('')+`<button class="primary" onclick="quiz(${i})">Practice ${icon('arrow')}</button>`
 modal.showModal()
}
function quiz(i){
 const [question,...answers]=subjects[i].at(-1).split('|'),why=answers.pop()
 content.innerHTML='<h2>'+subjects[i][0]+'</h2>'+question
 const feedback=document.createElement('p')
 feedback.role='status'
 const offset=Math.floor(Math.random()*3)
 for(let j=0;j<3;j++){
 const a=(offset+j)%3,b=document.createElement('button')
 b.className='choice';b.textContent=answers[a]
 b.onclick=()=>{
 feedback.textContent=a?'Incorrect. Try again.':'Correct! '+why
 b.style.color=a?'#b32a39':'#00805b'
 if(!a){
 if(!state['q'+i])toggle('q'+i)
 content.querySelectorAll('button').forEach(btn=>btn.disabled=true)
 const next=document.createElement('button')
 next.className='primary';next.textContent=i===10?'Finish':'Next subject'
 next.onclick=()=>i===10?modal.close():quiz(i+1)
 content.append(next)
 }
 }
 content.append(b)
 }
 content.append(feedback)
 modal.showModal()
}
search.oninput=render
render()

// The sequence is an optional study plan, independent of official section numbering.
/** @type {Array<[string, number[]]>} */
const tracks=[
 ['Programming & data',[3,4,8]],
 ['Computer systems',[1,2,7,9]],
 ['Theory & languages',[5,6]]
]
const sequence=[0,...tracks.flatMap(t=>t[1]),10]
const url=(i,j)=>'#lesson-'+i+'-'+j
const finished=(i,j)=>outline[i][j].every((_,k)=>state[key(i,j,k)])
function resumeAt(i){
 const last=state.place?.[i]
 if(outline[i][last]&&!finished(i,last))return last
 return Math.max(0,outline[i].findIndex((_,j)=>!finished(i,j)))
}
function node(i){
 const name=subjects[i][0]
 const symbol=({0:'sigma',6:'layers',10:'bulb'})[i]||subjects[i][1]
 return `<a href="#flow-${i}" class="node ${pct(i)===100?'complete':''}">
 <span class="tile">${icon(symbol)}</span>
 <span>${name}<small>${outline[i].length} lessons · ${done(i)}/${counts[i]} topics</small></span>${icon('arrow')}</a>`
}
function roadmap(){
 $('#planLink').innerHTML=icon('calendar')+(config?'My timetable':'Plan my schedule')
 const current=state.read??state.last??0
 const next=pct(current)===100?sequence.find(i=>pct(i)<100)??0:current
 $('#start').onclick=()=>location.hash=url(next,resumeAt(next))
 $('#start').innerHTML=(state.read!=null?'Resume lesson':'Start learning')+icon('arrow')
 $('#stats').textContent='11 subjects · 57 guided lessons · 156 syllabus topics'
 $('#learn').innerHTML=`<div class="mapHeading"><h2>Study path</h2><a href="#syllabus" class="row">Browse syllabus ${icon('arrow')}</a></div>
 <p>Choose a subject to explore its topic flowchart. Study aptitude alongside any branch.</p>
 <div class="map">
 <div class="roots"><div><div class="stage">Foundation</div>${node(0)}</div>
 <div><div class="stage">Alongside your studies</div>${node(10)}</div></div>
 <div class="junction"></div>
 <div class="branches">${tracks.map(([title,items])=>`<section class="lane"><h3>${title}</h3>${items.map(node).join('')}</section>`).join('')}</div>
 <div class="junction reverse"></div>
 <a class="finalNode" href="#papers">${icon('layers')} Solve official past papers ${icon('arrow')}</a></div>`
}
function lessonPage(i,j){
 const rows=outline[i], [title,concept]=note(i,j)
 const [problem,answer]=recall[i][j].split('|')
 const next=sequence[sequence.indexOf(i)+1]
 const continuation=j+1<rows.length?url(i,j+1):next==null?'#papers':url(next,0)
 const changed=state.read!==i||state.place?.[i]!==j
 state.place??={}
 state.place[i]=j
 state.read=i
 if(changed)localStorage.gategrid=JSON.stringify(state)
 const list=rows.map((_,m)=>`<a href="${url(i,m)}" ${m===j?'aria-current="step"':''}><b>${finished(i,m)?'✓':m+1}</b>${note(i,m)[0]}</a>`).join('')
 $('#learn').innerHTML=`<div class="crumb"><a href="#path">Study path</a> / <a href="#flow-${i}" class="row">${icon('tree')} ${subjects[i][0]} flowchart</a></div>
 <div class="classroom"><aside>
 <div class="stage">${label(i)}</div><h3>${subjects[i][0]}</h3>
 <div id="courseProgress"></div><div class="course">${list}</div>
 <button class="ghost" onclick="quiz(${i})">${icon('Practice')} Subject quiz</button></aside>
 <div class="reading">
 <select aria-label="Choose a lesson" onchange="location.hash=this.value">${rows.map((_,m)=>`<option value="${url(i,m)}" ${m===j?'selected':''}>${m+1}. ${note(i,m)[0]}</option>`).join('')}</select>
 <div class="stage">Lesson ${j+1} of ${rows.length}</div><h1>${title}</h1>
 <p>${concept}</p>
 <article class="walk"><div class="stage">Worked example</div><h3>${examples[i][j].split('|')[0]}</h3>
 <div id="steps"></div><div id="reason" aria-live="polite"></div>
 <div class="row stepControls"><button class="ghost" id="prev">Back</button><span></span><button class="primary" id="forward"></button></div></article>
 <article class="try"><div class="stage">Try it yourself</div><h3>${problem}</h3>
 <textarea aria-label="Your working" placeholder="Work it out here…" rows="2"></textarea>
 <details><summary>Show solution</summary><p>${answer}</p></details></article>
 <article class="targets"><h3>Syllabus checklist</h3><p>Tick each topic when you can explain it on your own.</p>
 ${rows[j].map((topic,k)=>`<label class="check"><input type="checkbox" ${state[key(i,j,k)]?'checked':''} onchange="learned(this,${i},${j},${k})"><span>${topic}</span></label>`).join('')}</article>
 <div class="row next"><button class="ghost" onclick="quiz(${i})">Subject quiz</button>
 <a class="primary row" href="${continuation}">${j+1<rows.length?'Next lesson':next==null?'Past papers':'Next subject'} ${icon('arrow')}</a></div></div></div>`
 courseStatus(i)
 const draft='working-'+i+'-'+j
 const field=$('.try textarea')
 field.value=localStorage.getItem(draft)||''
 field.oninput=()=>localStorage.setItem(draft,field.value)
 trace(i,j,state.step?.[i+'-'+j]??0)
}
function courseStatus(i){
 $('#courseProgress').innerHTML=done(i)+' of '+counts[i]+' topics'+bar(pct(i))
}
function learned(box,i,j,k){
 state[key(i,j,k)]=box.checked
 state.last=i
 localStorage.gategrid=JSON.stringify(state)
 $('.course [aria-current] b').textContent=finished(i,j)?'✓':j+1
 courseStatus(i)
}
function trace(i,j,n){
 const data=examples[i][j].split('|')
 state.step??={}
 state.step[i+'-'+j]=n
 localStorage.gategrid=JSON.stringify(state)
 $('#steps').innerHTML=[0,1,2].map(m=>`<button class="${m===n?'now':m<n?'past':''}" onclick="trace(${i},${j},${m})" aria-label="Step ${m+1}" aria-current="${m===n?'step':'false'}"><small>Step ${m+1}</small>${m<=n?data[1+2*m]:'…'}</button>`).join('')
 $('#reason').textContent=data[2+2*n]
 $('#prev').disabled=n===0
 $('#prev').onclick=()=>trace(i,j,n-1)
 $('.stepControls span').textContent='Step '+(n+1)+' of 3'
 $('#forward').innerHTML=n===2?'Replay':'Next step '+icon('arrow')
 $('#forward').onclick=()=>trace(i,j,(n+1)%3)
}

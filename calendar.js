const plannerKey='gategridSchedule'
let config=JSON.parse(localStorage.getItem(plannerKey)||'null')
if(config&&!config.plan)config.plan='original'
function archive(current){
 localStorage.setItem(plannerKey+'-'+current.plan,JSON.stringify(current))
}
function savedPlan(id){
 return config?.plan===id?config:JSON.parse(localStorage.getItem(plannerKey+'-'+id)||'null')
}
let agenda,selected=sessionStorage.selectedPlanDay ? Number(sessionStorage.selectedPlanDay) : null,month
const weekdays=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
function todayUTC(){
 const now=new Date()
 return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())
}
const iso=d=>new Date(d).toISOString().slice(0,10)
/** @param {number} d @param {Intl.DateTimeFormatOptions} [options] */
const fmt=(d,options={day:'numeric',month:'short',year:'numeric'})=>new Date(d).toLocaleDateString('en-GB',{...options,timeZone:'UTC'})
const hours=m=>[m>=60?Math.floor(m/60)+'h':'',m%60?m%60+'m':''].filter(Boolean).join(' ')
const timeOf=tasks=>tasks.reduce((sum,t)=>sum+t.minutes,0)
const taskName=t=>t.title+(t.size>1?' · '+t.part+'/'+t.size:'')
function calendar(){
 if(!config)return choosePlan()
 agenda=makePlan(config)
 const dates=[...agenda.keys()]
 const first=dates[0],last=dates.at(-1)
 $('#learn').innerHTML=`<div class="planTop"><div><div class="stage">Preparation calendar</div><h2>${plans[config.plan].name}</h2><p>${fmt(first)} – ${fmt(last)} · ${dates.length} scheduled days${config.mode==='exam'?' · Exam '+fmt(Date.parse(config.exam)):''}</p></div>
 <div class="row"><button class="ghost" onclick="choosePlan()">Change plan</button><button class="ghost" onclick="setup()">Edit plan</button><button class="primary" onclick="exportPlan()">Export calendar</button></div></div>
 <div class="planner"><article class="month">
 <div class="row"><button class="tool" aria-label="Previous month" onclick="shiftMonth(-1)">‹</button><h3 id="month"></h3><button class="tool" aria-label="Next month" onclick="shiftMonth(1)">›</button><button class="ghost" onclick="pick(todayUTC())">Today</button></div>
 <div class="dates" id="dates"></div>
 <div class="legend row">${['Study','Revision','Test'].map(t=>'<span class="row"><i class="'+t+'"></i>'+t+'</span>').join('')}</div>
 </article><article id="agenda" aria-live="polite"></article></div>
 <div class="row jumps"><button onclick="pick(${first})">First day</button><button onclick="jumpOpen()">Next unfinished day</button><button onclick="pick(${last})">Last day</button></div>
 <details><summary>Daily routine</summary>${routine(config.plan)}</details>
 <p class="fine">Study times exclude untimed tasks. This independent plan and your progress are saved in this browser. <a href="#syllabus">Browse syllabus</a></p>`
 pick(selected??Math.min(last,Math.max(first,todayUTC())))
}
function choosePlan(year=false){
 const options=year?['original','annual']:['revision','intensive','structured','year']
 const optionsInfo={...plans,year:{name:'1 year · Preparation',load:'Two timetables',about:'Choose Vaibhav Kushwaha’s original timetable or the full year with final mock exams.'}}
 $('#learn').innerHTML=`<section class="chooser">
 <div class="stage">Preparation calendar</div>
 <h2>${year?'Which one-year timetable suits you?':'How much time do you have?'}</h2>
 <p>${year?'Compare the original topic-by-topic schedule with the new full-year plan.':'Choose your preparation window. You can change plans later and keep your progress.'}</p>
 <div class="planCards">${options.map((id,n)=>{
  const plan=optionsInfo[id]
  return `<button class="planCard" onclick="${id==='year'?'choosePlan(true)':"setup('"+id+"')"}">
  <span class="row"><span class="tile">${icon(year?['book','calendar'][n]:['Practice','tree','layers','calendar'][n])}</span>
  <span class="tag">${plan.days?plan.days+' days':'2 options'}</span>${config?.plan===id?'<span class="current">Active</span>':''}</span>
  <strong>${plan.name}</strong><span class="load">${plan.load}</span>
  <span class="explain">${plan.about}</span>
  <span class="row action">${id==='year'?'Compare plans':savedPlan(id)?'Resume saved plan':'Choose plan'} ${icon('arrow')}</span></button>`
 }).join('')}</div>
 <div class="row">${year?'<button class="ghost" onclick="choosePlan()">All durations</button>':''}
 ${config?'<button class="ghost" onclick="calendar()">Back to calendar</button>':''}</div>
 <p class="fine">Independent preparation plans · <a href="#syllabus">View official syllabus topics</a></p></section>`
 window.scrollTo(0,0)
}
function routine(plan){
 if(plan==='original')return '<p>Original February 7–December 31 timetable. Topic hours are split across their study days. Two catch-up days are included.</p>'
 return `<ul>${schedules[plan].routine.map(([time,task])=>`<li><b>${time}</b> · ${task}</li>`).join('')}</ul>
 <p>On full mock days, allow 3 hours for the paper and 2–3 hours for analysis. Log each error, its cause and the correct idea. If scores stall for a week, consider a mock every other day. Keep one page of notes per subject and sleep 7–8 hours.</p>`
}
function setup(plan=config.plan){
 const saved=savedPlan(plan)
 const info=plans[plan]
 const annual=plan==='annual'||plan==='original'
 $('#learn').innerHTML=`<form id="setup">
 <button class="backLink" type="button" onclick="choosePlan(${annual})">‹ Change plan</button>
 <h2>${info.name}</h2>
 <p>${info.days} days · ${info.load}</p>
 <div class="anchorMode"><label><input type="radio" name="mode" value="start" ${saved?.mode==='exam'?'':'checked'}>Start from a date</label>
 <label><input type="radio" name="mode" value="exam" ${saved?.mode==='exam'?'checked':''}>Count back from my exam</label></div>
 <div class="dateFields"><label>Start date<input type="date" name="start" value="${saved?.start||iso(todayUTC())}" min="1900-01-01" max="9990-12-31" required></label>
 <label>Finish by <span>(optional)</span><input name="finish" type="date" max="9998-12-31" value="${saved?.finish||''}"></label>
 <label>Exam date<input name="exam" type="date" min="1908-01-01" max="9998-12-31" value="${saved?.exam||''}" required></label></div>
 <fieldset><legend>Study days</legend><div class="week">${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" name="week" value="${d}" ${!saved||saved.week.includes(d)?'checked':''}><span>${weekdays[d]}</span></label>`).join('')}</div></fieldset>
 <p class="fine" id="modeHint"></p>
 <div id="estimate" aria-live="polite"></div>
 <details><summary>Daily routine</summary>${routine(plan)}</details>
 <div class="row"><button class="primary" type="submit">${saved?'Save and open':'Create timetable'} ${icon('arrow')}</button>${config?'<button type="button" class="ghost" onclick="calendar()">Cancel</button>':''}</div>
 </form>`
 window.scrollTo(0,0)
 const form=$('#setup')
 function estimate(){
  const back=form.elements.mode.value==='exam'
  for(const key of ['start','finish','exam']){
   const field=form.elements[key]
   field.parentElement.hidden=field.disabled=back!==(key==='exam')
  }
  $('#modeHint').textContent=back?(plan==='original'?'The last study day leaves at least 37 clear days before your exam.':'The last day is always exam eve, even on a rest day. Select fewer weekdays to start earlier.'):'Leave the finish date blank to keep the original pace. An earlier deadline combines days. A later deadline leaves extra time.'
  const data=new FormData(form)
  const draft={plan,mode:back?'exam':'start',start:data.get('start'),finish:data.get('finish'),exam:data.get('exam'),week:data.getAll('week').map(Number)}
  const days=makePlan(draft)
  const out=$('#estimate'),submit=form.querySelector('[type=submit]')
  submit.disabled=true
  if(!days.size){
   out.textContent=back?'Enter your exam date and choose at least one study day.':'Choose a start date and at least one study day within the date range.'
   return
  }
  const dates=[...days.keys()],loads=[...days.values()].map(timeOf)
  const peak=Math.max(...loads),avg=Math.round(loads.reduce((a,b)=>a+b)/days.size)
  const tests=dates.filter(d=>days.get(d).some(t=>t.title==='Full mock'))
  const firstReview=dates.find(d=>days.get(d).some(t=>t.group?.startsWith('Revision 1')))
  out.innerHTML=`<strong>${fmt(dates[0])} – ${fmt(dates.at(-1))}</strong>
  <p>${days.size} scheduled days · ${hours(avg)} daily average · ${hours(peak)} busiest day</p>
  <p>${plan==='original'?'Nine revision and test rounds. Excludes untimed work.':(firstReview?'Full revision from '+fmt(firstReview)+'. ':'')+tests.length+' mock days. '+(plan==='annual'?'Weekly mocks, then daily practice.':'Daily mocks in the final stretch.')}</p>
  ${back&&dates[0]<todayUTC()?'<strong>This plan starts in the past. Choose a shorter plan or adjust your study days.</strong>':''}
  ${days.size<info.days?'<strong>Compressed schedule · multiple sessions can share a day.</strong>':''}`
  if(plan!=='original'){
   const periods=[]
   let n=0
   for(const [size,focus,test] of schedules[plan].rows){
    const at=i=>fmt(dates[Math.floor(i*(dates.length-1)/(info.days-1))],{day:'numeric',month:'short'})
    const range=at(n)+(size>1?' – '+at(n+size-1):'')
    periods.push(`<li><b>${range}</b> · ${focus}${test&&test!=='None'?' · '+test:''}</li>`)
    n+=size
   }
   out.innerHTML+='<details><summary>Review dates and tests</summary><ul>'+periods.join('')+'</ul></details><p class="fine">Estimated timings exclude untimed tasks. Mock analysis uses 2½ hours.</p>'
  }
  if(peak>=1440||days.size===1){
   out.innerHTML+='<p>Too much work for these dates. Choose a later finish date or more study days.</p>'
   return
  }
  submit.disabled=false
  return draft
 }
 form.oninput=estimate
 form.onsubmit=e=>{
  e.preventDefault()
  const draft=estimate()
  if(!draft)return
  const previousPlan=config?.plan
  if(config)archive(config)
  config={...draft,checked:saved?.checked||{}}
  localStorage.setItem(plannerKey,JSON.stringify(config))
  const dates=[...makePlan(config).keys()]
  selected=saved&&dates.includes(selected)&&config.plan===previousPlan?selected:draft.mode==='exam'&&dates.includes(todayUTC())?todayUTC():dates[0]
  calendar()
  window.scrollTo(0,0)
 }
 estimate()
}
function shiftMonth(by){
 const d=new Date(month)
 pick(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+by,1))
}
function jumpOpen(){
 const open=[...agenda].filter(([,tasks])=>tasks.some(t=>!config.checked[t.id]))
 pick((open.find(([d])=>d>selected)||open[0])?.[0]??selected)
}
function groupName(t){
 if(!t.group)return courses[t.c][0]
 if(t.group==='Final day')return t.group
 if(t.id.endsWith('-apt'))return 'General Aptitude'
 if(t.id.endsWith('-mock'))return 'Timed paper'
 if(t.id.endsWith('-analysis'))return 'Mock analysis'
 if(t.group===t.title)return t.type==='Study'?'Topic study':'Revision'
 return t.group
}
function resources(t){
 const links=[]
 if(t.refs?.length){
  for(const [i,j] of t.refs)links.push(`<a href="${url(i,j)}">${subjects[i][j+2].split('|')[0]} →</a>`)
 }else if(t.j!==undefined)links.push(`<a href="${url(t.subject,t.j)}">Related lesson</a>`)
 else if(t.subject!==undefined&&t.type!=='Test')links.push(`<button onclick="study(${t.subject})">Review subject</button>`)
 const quizIds=[...new Set(t.refs?.map(([i])=>i) || (t.type==='Test'&&t.subject!==undefined?[t.subject]:[]))]
 for(const i of quizIds)links.push(`<button onclick="quiz(${i})">${quizIds.length>1?subjects[i][0]+' quiz':'Subject quiz'}</button>`)
 if(t.id.endsWith('-test')&&!quizIds.length)links.push('<a href="#practice">Subject quizzes</a>')
 if(t.papers||t.type==='Test')links.push('<a href="#papers">Past papers</a>')
 return '<div class="taskLinks">'+links.join('')+'</div>'
}
function pick(d){
 selected=d
 sessionStorage.selectedPlanDay=d
 const date=new Date(d),y=date.getUTCFullYear(),m=date.getUTCMonth()
 month=Date.UTC(y,m,1)
 $('#month').textContent=fmt(month,{month:'long',year:'numeric'})
 let cells=[1,2,3,4,5,6,0].map(n=>'<b>'+weekdays[n]+'</b>').join('')
 cells+='<span></span>'.repeat((new Date(month).getUTCDay()+6)%7)
 for(let day=month;day<Date.UTC(y,m+1,1);day+=dayMs){
  const tasks=agenda.get(day)||[]
  const complete=tasks.length&&tasks.every(t=>config.checked[t.id])
  const kinds=[...new Set(tasks.map(t=>t.type))]
  cells+=`<button class="${tasks.length?'busy':''}" aria-pressed="${d===day}" aria-label="${fmt(day)} · ${complete?'Completed':kinds.join(', ')||'Free'}" onclick="pick(${day})"><span>${new Date(day).getUTCDate()}</span><span class="dots">${complete?'✓':kinds.map(t=>'<i class="'+t+'"></i>').join('')}</span></button>`
 }
 $('#dates').innerHTML=cells
 const tasks=agenda.get(d),dates=[...agenda.keys()]
 const count=tasks?.filter(t=>config.checked[t.id]).length
 $('#agenda').innerHTML=`<div class="stage">${tasks?'Day '+(dates.indexOf(d)+1)+' of '+dates.length:'Calendar'}</div>
 <h3>${fmt(d,{weekday:'short',day:'numeric',month:'long',year:'numeric'})}</h3>
 ${tasks?.length?`<p>${count} of ${tasks.length} done ${timeOf(tasks)?' · '+hours(timeOf(tasks))+' timed study':''}</p>`+tasks.map(t=>`
 <div class="task"><label class="row"><input type="checkbox" ${config.checked[t.id]?'checked':''} onchange="toggleTask('${t.id}',this.checked)"><span>${taskName(t)}</span></label>
 <small><i class="${t.type}"></i> ${groupName(t)} ${t.minutes?' · '+hours(t.minutes):''}</small>
 ${resources(t)}</div>`).join(''):`<p>${tasks?'Catch-up day. Revisit a difficult topic or take a break.':d<dates[0]||d>dates.at(-1)?'Outside your preparation dates.':'Rest day. No tasks scheduled.'}</p>`}
 <div class="row nextDate"><button onclick="pick(${d-dayMs})">‹ Previous day</button><button onclick="pick(${d+dayMs})">Next day ›</button></div>`
}
function toggleTask(id,value){
 config.checked[id]=value
 localStorage.setItem(plannerKey,JSON.stringify(config))
 pick(selected)
}
function exportPlan(){
 const compact=d=>iso(d).replaceAll('-','')
 const stamp=new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//GateGrid//Study plan//EN']
 for(const [d,tasks] of agenda){
  if(!tasks.length)continue
  const escapeText=s=>s.replace(/[,;]/g,c=>'\\'+c)
  const detail=tasks.map(t=>escapeText(groupName(t))+' - '+escapeText(taskName(t))+(t.minutes?' ('+hours(t.minutes)+')':'')).join('\\n')
  lines.push('BEGIN:VEVENT','UID:'+compact(d)+'-'+config.plan+'-gategrid@study.local','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+compact(d),'DTEND;VALUE=DATE:'+compact(d+dayMs),'SUMMARY:GateGrid - '+escapeText(tasks[0].title)+(tasks.length>1?' + '+(tasks.length-1):''),'DESCRIPTION:'+detail,'END:VEVENT')
 }
 lines.push('END:VCALENDAR')
 const file=new Blob([lines.map(s=>s.match(/.{1,60}/gu).join('\r\n ')).join('\r\n')+'\r\n'],{type:'text/calendar'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(file)
 a.download='gategrid-'+config.plan+'-'+compact(agenda.keys().next().value)+'.ics'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}

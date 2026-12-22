const plannerKey='gatewiseSchedule'
let config=JSON.parse(localStorage.getItem(plannerKey)||'null')
let agenda,selected=sessionStorage.selectedPlanDay ? Number(sessionStorage.selectedPlanDay) : null,month
const weekdays=['Sun','Mon','Tue','Wed','Thu','Fri','Sat']
function todayUTC(){
 const now=new Date()
 return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())
}
const iso=d=>new Date(d).toISOString().slice(0,10)
const fmt=(d,options={day:'numeric',month:'short',year:'numeric'})=>new Date(d).toLocaleDateString('en-GB',{...options,timeZone:'UTC'})
const hours=m=>[m>=60?Math.floor(m/60)+'h':'',m%60?m%60+'m':''].filter(Boolean).join(' ')
const timeOf=tasks=>tasks.reduce((sum,t)=>sum+t.minutes,0)
const taskName=t=>t.title+(t.size>1?' · '+t.part+'/'+t.size:'')
function calendar(){
 if(!config)return setup()
 agenda=makePlan(config)
 const dates=[...agenda.keys()]
 const first=dates[0],last=dates.at(-1)
 $('#learn').innerHTML=`<div class="planTop"><div><div class="stage">Preparation calendar</div><h2>My timetable</h2><p>${fmt(first)} – ${fmt(last)} · ${dates.length} scheduled days</p></div>
 <div class="row"><button class="ghost" onclick="setup()">Edit plan</button><button class="primary" onclick="exportPlan()">Export calendar</button></div></div>
 <div class="planner"><article class="month">
 <div class="row"><button class="tool" aria-label="Previous month" onclick="shiftMonth(-1)">‹</button><h3 id="month"></h3><button class="tool" aria-label="Next month" onclick="shiftMonth(1)">›</button><button class="ghost" onclick="pick(todayUTC())">Today</button></div>
 <div class="dates" id="dates"></div>
 <div class="legend row">${['Study','Revision','Test'].map(t=>'<span class="row"><i class="'+t+'"></i>'+t+'</span>').join('')}</div>
 </article><article id="agenda" aria-live="polite"></article></div>
 <div class="row jumps"><button onclick="pick(${first})">First day</button><button onclick="jumpOpen()">Next unfinished day</button><button onclick="pick(${last})">Last day</button></div>
 <p class="fine">Based on the shared preparation timetable. Timings cover listed study hours only. Allow extra time for revision, tests and aptitude. Changes are saved in this browser.</p>`
 pick(selected??Math.min(last,Math.max(first,todayUTC())))
}
function setup(){
 const start=config?.start||iso(todayUTC())
 $('#learn').innerHTML=`<form id="setup">
 <div class="stage">Preparation calendar</div>
 <h2>When do you want to start preparing?</h2>
 <p>Build your timetable from a 328-day plan with nine revision and test rounds. Your dates and progress stay in this browser.</p>
 <div class="dateFields"><label>Start date<input type="date" name="start" value="${start}" min="1900-01-01" max="9990-12-31" required></label>
 <label>Finish by <span>(optional)</span><input name="finish" type="date" max="9998-12-31" value="${config?.finish||''}"></label></div>
 <fieldset><legend>Study days</legend><div class="week">${[1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" name="week" value="${d}" ${!config||config.week.includes(d)?'checked':''}><span>${weekdays[d]}</span></label>`).join('')}</div></fieldset>
 <p class="fine">Leave the finish date blank for the original pace. An earlier deadline combines days. A later deadline leaves extra time for practice.</p>
 <div id="estimate" aria-live="polite"></div>
 <div class="row"><button class="primary" type="submit">${config?'Save changes':'Create timetable'} ${icon('arrow')}</button>${config?'<button type="button" class="ghost" onclick="calendar()">Cancel</button>':''}</div>
 <details><summary>How the plan works</summary><p>We move the original February 7–December 31 schedule to your chosen days. We split each topic’s minutes evenly, keep simultaneous tasks and leave two gaps for catch-up. Parsing begins October 1 in the original plan because September has 30 days. This is an independent study plan. Check your exam date before choosing a deadline.</p></details></form>`
 const form=$('#setup')
 function estimate(){
  const data=new FormData(form)
  const draft={start:data.get('start'),finish:data.get('finish'),week:data.getAll('week').map(Number)}
  const days=draft.start&&draft.week.length?makePlan(draft):new Map()
  const out=$('#estimate')
  form.querySelector('[type=submit]').disabled=!days.size
  if(!days.size){
   out.textContent='Choose a start date and at least one study day within the selected date range.'
   return
  }
  const dates=[...days.keys()],loads=[...days.values()].map(timeOf)
  const peak=Math.max(...loads)
  out.innerHTML=`<strong>${fmt(dates[0])} – ${fmt(dates.at(-1))}</strong>
  <p>${days.size} scheduled days · ${hours(Math.round(loads.reduce((a,b)=>a+b)/days.size))} daily average · ${hours(peak)} busiest day</p>
  <p>Excludes untimed revision, tests and quantitative aptitude.</p>
  ${days.size<duration?'<strong>Compressed schedule · several tasks may share a day.</strong>':''}`
  if(peak>=1440){
   out.innerHTML+='<p>This would require at least 24 hours in one day. Choose a later finish date or more study days.</p>'
   form.querySelector('[type=submit]').disabled=true
   return
  }
  return draft
 }
 form.oninput=estimate
 form.onsubmit=e=>{
  e.preventDefault()
  const draft=estimate()
  if(!draft)return
  config={...draft,checked:config?.checked||{}}
  localStorage.setItem(plannerKey,JSON.stringify(config))
  selected=makePlan(config).keys().next().value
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
 <small><i class="${t.type}"></i> ${courses[t.c][0]} ${t.minutes?' · '+hours(t.minutes):''}</small>
 ${t.type==='Test'?'<a href="#papers">Past papers</a>':t.j===undefined?`<button onclick="study(${t.subject})">Review subject</button>`:`<a href="${url(t.subject,t.j)}">Related lesson</a>`}</div>`).join(''):`<p>${tasks?'Catch-up day. Revisit a difficult topic or take a break.':d<dates[0]||d>dates.at(-1)?'Outside your preparation dates.':'Rest day. No tasks scheduled.'}</p>`}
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
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Gatewise//Study plan//EN']
 for(const [d,tasks] of agenda){
  if(!tasks.length)continue
  const detail=tasks.map(t=>courses[t.c][0]+' - '+taskName(t)+(t.minutes?' ('+hours(t.minutes)+')':'')).join('\\n')
  lines.push('BEGIN:VEVENT','UID:'+compact(d)+'-gatewise@study.local','DTSTAMP:'+stamp,'DTSTART;VALUE=DATE:'+compact(d),'DTEND;VALUE=DATE:'+compact(d+dayMs),'SUMMARY:Gatewise - '+tasks[0].title+(tasks.length>1?' + '+(tasks.length-1):''),'DESCRIPTION:'+detail,'END:VEVENT')
 }
 lines.push('END:VCALENDAR')
 const file=new Blob([lines.map(s=>s.match(/.{1,60}/gu).join('\r\n ')).join('\r\n')+'\r\n'],{type:'text/calendar'})
 const a=document.createElement('a')
 a.href=URL.createObjectURL(file)
 a.download='gatewise-'+config.start+'.ics'
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),3000)
}

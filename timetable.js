// Dates use MMDD on a non-leap template. Topic durations are totals in minutes.
// Each group maps to an existing Gatewise subject and each row to a related lesson.
const courses=[
 ['Mathematics Level 1',0],['Discrete Mathematics',0],['Digital Logic',1],
 ['Computer Organization and Architecture',2],['Operating System',7],['Programming',3],
 ['Algorithms',4],['Data Structures',3],['Theory of Computation',5],['Compiler Design',6],
 ['Databases',8],['Quantitative Aptitude',10],['Computer Networks',9]
]
const blocks=[
 [
 [207,215,'Linear algebra',1260,1],[216,223,'Calculus',1020,2],[224,303,'Probability',990,3],[303]
 ],[
 [304,307,'Mathematical logic',480,0],[309,320,'Set theory',1680,0],[321],
 [322,326,'Combinatorics',1320,0],[327,331,'Graph theory',900,0],[401]
 ],[
 [404,407,'Introduction',19,0],[404,407,'Number systems',450,4],[408,409,'Boolean algebra',240,0],[410],
 [411,412,'Logic gates',270,2],[413,414,'Karnaugh maps',240,1],[415,418,'Combinational circuits',540,2],
 [419,423,'Sequential circuits',600,3],[424]
 ],[
 [427,501,'Introduction',15,0],[427,501,'Computer arithmetic',510,1],[502,514,'Memory organization',1680,3],[515],
 [516,519,'Secondary memory',420,3],[520,525,'Processor organization and design',810,1],[526],
 [527,530,'Pipelining',480,2],[531,531,'Control unit design',150,1],[601,602,'I/O organization',240,4],[602]
 ],[
 [606,606,'Introduction',16,0],[606,606,'Background',120,0],[607,611,'Process management',1200,0],[612],
 [613,617,'Memory management',690,4],[618,620,'File systems and device management',270,5],[618,620]
 ],[
 [625,628,'Introduction',20,0],[625,628,'Storage classes',300,0],[629,630,'Recursion',270,1],
 [701,705,'Pointers',750,0],[706],[707,707,'Parameter passing',120,0],[708,708,'Static and dynamic scope',150,0],
 [709,711,'Programming basics',300,0],[712]
 ],[
 [716,718,'Analysis',330,0],[719,721,'Divide and conquer',360,2],[722,724,'Greedy method',330,3],[725],
 [726,728,'Dynamic programming',270,4],[729,729,'Graph algorithms',120,5],[730,730,'Heap',120,4,3],
 [731,731,'Sorting',120,1],[801]
 ],[
 [806,806,'Introduction',120,2],[807,808,'Arrays',270,2],[809,813,'Stacks and queues',600,3],[814],
 [815,815,'Linked lists',150,2],[816,820,'Trees',1080,4],[821,822,'Hashing',270,1,4],[823,823,'Graphs',90,5],[824]
 ],[
 [830,830,'Introduction',15,0],[831,901,'Fundamentals',240,0],[902,907,'Finite automata',1290,0],[908],
 [909,910,'Finite automata with output',210,0],[911,915,'Regular grammars and sets',510,0],
 [916,920,'Context-free languages',540,1],[921,925,'Pushdown automata',720,1],[926,927,'Turing machines',270,3],
 [928,929,'Recursively enumerable languages',180,3],[930],[1001,1002,'Undecidable problems',300,3]
 ],[
 [928,928,'Introduction',90,0],[929,930,'Lexical analysis',210,0],
 // The source says September 31, immediately after September 30.
 [1001,1006,'Parsing',960,1],[1007,1013,'Syntax-directed translation',180,2],[1014],
 [1015,1015,'Intermediate code generation',150,4],[1016,1017,'Code optimization',180,4],[1015,1017]
 ],[
 [1023,1023,'Introduction',34,0],[1023,1023,'ER model',120,0],[1024,1025,'Relational model',180,0],
 [1026,1029,'Functional dependencies and normalization',390,3],[1030,1031,'Relational algebra and calculus',240,1],
 [1101,1104,'SQL',390,2],[1105,1108,'Transactions and concurrency control',330,5],[1109],
 [1110,1111,'Recovery management',240,5],[1112,1113,'File organization',210,4],[1114,1117,'Exercises',480,2],[1118]
 ],[
 [1125,1205,'Quantitative practice',0,1]
 ],[
 [1206,1207,'Introduction',25,0],[1206,1207,'OSI model',210,0],[1208,1211,'IP addressing',690,3],[1212],
 [1213,1224,'Data link layer',1680,1],[1224,1228,'Network layer',600,2],[1229,1231,'Transport layer',690,4],
 [1229,1231,'Application layer',48,5],[1231]
 ]
]
// Round entries are [date, course, revision number or negative test number, optional end].
const rounds=[
 [[402,0,1,403]],
 [[425,1,1],[426,0,2]],
 [[603,2,1],[604,1,2],[605,0,-1]],
 [[621,3,1],[622,2,2],[623,1,-1],[624,0,-2]],
 [[713,4,1],[714,3,2],[714,2,-1],[715,1,-2],[715,0,-3]],
 [[802,5,1],[803,4,2],[803,3,-1],[804,2,-2],[804,1,-3],[805,0,-4]],
 [[825,6,1],[826,5,2],[826,4,-1],[827,3,-2],[827,2,-3],[828,1,-4],[828,0,-5]],
 [[1018,8,1],[1019,7,1],[1019,6,2],[1020,5,-1],[1020,4,-2],[1021,3,-3],[1021,2,-4],[1022,1,-5],[1022,0,-6]],
 [[1119,9,1],[1120,8,2],[1120,7,2],[1121,6,-1],[1121,5,-2],[1122,4,-3],[1122,3,-4],[1123,2,-5],[1123,1,-6],[1124,0,-7]]
]
const dayMs=86400000
const offset=md=>(Date.UTC(2025,Math.floor(md/100)-1,md%100)-Date.UTC(2025,1,7))/dayMs
const duration=offset(1231)+1
const template=Array.from({length:duration},()=>[])
function schedule(from,to,task,minutes=0){
 const size=offset(to)-offset(from)+1
 for(let n=0;n<size;n++){
  const portion=Math.floor(minutes/size)+Number(n<minutes%size)
  template[offset(from)+n].push({...task,minutes:portion,part:n+1,size})
 }
}
blocks.forEach((rows,c)=>rows.forEach(([a,b=a,title,minutes,j,subject=courses[c][1]])=>{
 schedule(a,b,{c,title:title||'Review full notes',type:title?'Study':'Revision',subject,j},minutes)
}))
rounds.forEach((rows,r)=>rows.forEach(([date,c,n,end=date])=>{
 schedule(date,end,{c,title:(n<0?'Test ':'Revision ')+Math.abs(n)+' · Round '+(r+1),type:n<0?'Test':'Revision',subject:courses[c][1]})
}))
function makePlan({start,week,finish}){
 const dates=[]
 const limit=finish?Date.parse(finish):Infinity
 for(let d=Date.parse(start);d<=limit&&dates.length<duration;d+=dayMs){
  if(week.includes(new Date(d).getUTCDay()))dates.push(d)
 }
 const days=new Map(dates.map(d=>[d,[]]))
 template.forEach((tasks,n)=>{
  const date=dates[Math.floor(n*dates.length/duration)]
  tasks.forEach((task,k)=>days.get(date)?.push({...task,id:n+'-'+k}))
 })
 return days
}

// A projected wave surface drawn at device resolution.
function draw(){
 const el=document.querySelector('canvas'),ctx=el.getContext('2d')
 el.width=el.clientWidth*2;el.height=el.clientHeight*2
 ctx.scale(el.width/860,el.height/300)
 let seed=42
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 for(let i=0;i<540;i++){
 const x=rand()*860,y=rand()*300,r=rand()**4*1.6+.25
 ctx.fillStyle='rgba(205,205,255,'+rand()*.85+')'
 ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()
 }
 const grad=ctx.createLinearGradient(110,0,860,0)
 ;['#5440c9','#9082ff','#669bff','#bd8fff','#964fff'].forEach((c,i)=>grad.addColorStop(i/4,c))
 ctx.strokeStyle=grad
 const point=(i,j)=>{
 const x=i*10+j*2,y=158+2.65*j+50*Math.sin(x*.012-j*.047)+38*Math.sin(x*.006+.7+j*.043)-79*Math.exp(-(((x-626-j*3)/110)**2))
 return [x,y]
 }
 for(let j=0;j<76;j++){
 ctx.beginPath()
 for(let i=-16;i<90;i++)ctx.lineTo(...point(i,j))
 ctx.globalAlpha=.26;ctx.lineWidth=3;ctx.stroke()
 ctx.globalAlpha=.78;ctx.lineWidth=.8;ctx.stroke()
 ctx.lineTo(900,400);ctx.lineTo(-180,400);ctx.closePath()
 ctx.fillStyle='#211557';ctx.globalAlpha=.14;ctx.fill()
 for(let i=-16;i<90;i++){
 const [x,y]=point(i,j)
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...point(i,j+1))
 ctx.globalAlpha=.5;ctx.lineWidth=.65;ctx.stroke()
 ctx.globalAlpha=rand();ctx.fillStyle='#efeaff';ctx.fillRect(x-.8,y-.8,1.6,1.6)
 }
 }
}
new ResizeObserver(draw).observe(document.querySelector('canvas'))

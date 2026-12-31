const today=new Date(Date.now()+32400000).toISOString().slice(0,10),current=today.slice(0,7)
let month=current, expanded=false
const move=(v,n)=>{let d=new Date(v+'-01T00:00:00Z');d.setUTCMonth(d.getUTCMonth()+n);return d.toISOString().slice(0,7)}
const md=v=>v.slice(5).replace('-','.')
function drawCalendar(){
 const y=+month.slice(0,4),m=+month.slice(5),all=Object.values(snapshot.years).flatMap(a=>a.list).sort((a,b)=>a[0].localeCompare(b[0]))
 const pick=all.filter(([a,b],i)=>a.slice(0,7)<=month&&b.slice(0,7)>=month)
 const next=all.filter(([a])=>a>today&&a.slice(0,7)>month).slice(0,2)
 let items=month===current&&!expanded?[...pick.filter(x=>x[1]>=today),...next].slice(0,3):pick
 if(!items.length)items=pick
 $('month').textContent=y+'. '+month.slice(5)
 $('dates').innerHTML=items.map(([a,b,t])=>'<div><b>'+md(a)+(a===b?'':' – '+md(b))+'</b>'+(a<=today&&today<=b?'<em>진행 중</em>':'')+'<p>'+esc(t)+'</p></div>').join('')||'<p>'+'확인된 일정이 없습니다.'+'</p>'
 $('switch').hidden=month!==current
 $('switch').style.display=month===current?'flex':'none'
 $('switch').textContent=expanded?'다가오는 일정':'이달 전체 일정';$('dates').setAttribute('aria-label',month===current&&!expanded?'진행 중 및 다음 일정':'월별 학사일정')
 $('now').style.display=month===current?'none':'flex'
 const term=snapshot.years[m<3?y-1:y]
 $('calnote').textContent=stale(term)?'저장된 일정입니다. 변경 사항은 원문을 확인하세요.':''
}
function schedule(n){
 month=n===0?current:move(month,n);expanded=false;drawCalendar()
}
$('prev').onclick=()=>schedule(-1);$('next').onclick=()=>schedule(1);$('now').onclick=()=>schedule(0)
$('switch').onclick=()=>{expanded=!expanded;drawCalendar()}
$('jump').onclick=()=>{$('calendar').scrollIntoView({block:'start'});$('month').focus({preventScroll:true})}
schedule(0)

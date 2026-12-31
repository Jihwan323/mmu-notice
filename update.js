import fs from 'node:fs'
import {parse} from './parser.js'
const boards=[301,302,303,393,304,305]
const yr=new Date(Date.now()+9*3600000).getUTCFullYear()
const json=p=>JSON.parse(fs.readFileSync(p,'utf8'))
const file='cache/notices.json'
const seed=json('seed.json')
const data=fs.existsSync(file)?json(file):{
 boards:Object.fromEntries(boards.map(id=>[id,{rows:seed.filter(r=>r.id===id),time:Date.parse('2026-12-31T11:00:00+09:00'),backup:true}])),
 years:{2026:{list:json('events.json'),time:Date.parse('2026-12-31T11:00:00+09:00'),backup:true}}
}
const read=async path=>{
 const r=await fetch('https://www.mmu.ac.kr/main/'+path,{signal:AbortSignal.timeout(35000),headers:{'Accept-Language':'ko-KR,ko;q=0.9'}})
 if(!r.ok)throw Error('HTTP '+r.status)
 return r
}
let success=0
const jobs=boards.map(id=>[id,async()=>{
 const html=await (await read('board/'+id)).text()
 const rows=parse(html,id)
 if(!rows.length&&(!html.includes('등록된 게시물이 없습니다')||id!==305))throw Error('Cannot parse board')
 data.boards[id]={rows,time:Date.now()}
 console.log('board',id,rows.length)
}])
for(const year of [yr-1,yr,yr+1])jobs.push([year,async()=>{
 const r=await read('scheduleList?libType=D&searchDt=&hakgi=0&recordCnt=999&year='+year)
 const {list}=await r.json()
 const events=list.map(x=>[x.frdt,x.todt||x.frdt,x.title.trim()]).filter(([a,b,t])=>[a,b].every(v=>/^20\d\d-\d\d-\d\d$/.test(v))&&t)
 if(!events.length&&(year<yr||data.years[year]?.list.length))throw Error('Unexpected empty calendar')
 data.years[year]={list:events,time:Date.now()}
 console.log('calendar',year,events.length)
}])
async function run(){
 while(jobs.length){
  const [id,fn]=jobs.shift()
  for(let i=0;i<2;i++){
   try{await fn();success++;break}
   catch(e){
    if(i===0){await new Promise(r=>setTimeout(r,1800));continue}
    console.warn('::warning::'+id+' '+e.message)
    const old=(id>2000?data.years:data.boards)[id]
    if(old)old.backup=true
   }
  }
 }
}
await Promise.all([run(),run()])
fs.mkdirSync('cache',{recursive:true})
fs.writeFileSync(file,JSON.stringify(data))
if(!success)console.warn('::warning::School site unavailable. Using last known data.')

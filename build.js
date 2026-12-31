import fs from 'node:fs'
import {harbor} from './scene.js'
const read=f=>fs.readFileSync(f,'utf8')
const seed=JSON.parse(read('seed.json'))
const time=Date.parse('2026-12-31T11:00:00+09:00')
const snapshot=fs.existsSync('cache/notices.json')?JSON.parse(fs.readFileSync('cache/notices.json','utf8')):{
 boards:Object.fromEntries([301,302,303,393,304,305].map(id=>[id,{rows:seed.filter(x=>x.id===id),time,backup:true}])),
 years:{2026:{list:JSON.parse(read('events.json')),time,backup:true}}
}
const html=read('index.html').replace('PORTSVG',()=>harbor()+' '+harbor(true).replaceAll('id="','id="sm-').replaceAll('url(#','url(#sm-')).replace('/*THEME*/',()=>read('style.css')).replace('/*CALENDAR*/',()=>read('calendar.js')).replace('/*DATA*/',()=>('let snapshot='+JSON.stringify(snapshot)+';const icons='+read("icons.json")+', menu='+read('menu.json')+';').replaceAll('<','\\u003c'))
new Function(html.split('<script>')[1].split('</script>')[0])
fs.mkdirSync('dist',{recursive:true})
fs.writeFileSync('dist/index.html',html)
fs.writeFileSync('dist/notices.json',JSON.stringify(snapshot))
fs.copyFileSync('LICENSE-lucide','dist/LICENSE-lucide.txt')
fs.writeFileSync('dist/.nojekyll','')

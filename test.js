import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const html=fs.readFileSync('dist/index.html','utf8')
const feed=JSON.parse(fs.readFileSync('dist/notices.json','utf8'))
const posts=Object.values(feed.boards).flatMap(x=>x.rows)
assert.ok(posts.length>0)
assert.ok(feed.years[2026]?.list.length)
for (const r of posts){
 assert.match(r.url,/^https:\/\/www\.mmu\.ac\.kr\/main\/board\/\d+\/(?:\d+\/)?read\/\d+$/)
 assert.ok(r.title)
}
assert.ok(!html.includes("fetch('/"))
assert.ok(!html.includes('PORTSVG'))
const elem=()=>({value:'',classList:{toggle(){}},style:{},setAttribute(){},children:[],querySelector(){return {}},focus(){}})
const elements=Object.fromEntries(Array.from(html.matchAll(/ id="([^"]+)"/g),a=>[a[1],elem()]))
const ctx={location:{hash:'#301'},document:{querySelector:elem,querySelectorAll:()=>[],getElementById:id=>elements[id]},localStorage:{},history:{replaceState(){}},window:{},setInterval(){},fetch:async u=>{assert.equal(u,'./notices.json');return {ok:true,json:async()=>feed}}}
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],ctx)
assert.match(elements.list.innerHTML,/board\/301\//)
assert.match(elements.quick.innerHTML,/gps.mmu.ac.kr/)
elements.tabs.onclick({target:{dataset:{id:'303'}}})
assert.match(elements.list.innerHTML,/board\/303\//)
elements.search.value='NO_MATCH_123ABC'
elements.search.oninput()
assert.match(elements.list.innerHTML,/검색 결과/)
elements.home.onclick()
const before=elements.month.textContent
elements.next.onclick()
assert.notEqual(elements.month.textContent,before)
await elements.reload.onclick()
assert.ok(!elements.status.textContent.includes('실패'))
console.log('Passed: '+posts.length+' posts, board filter, links, search, month navigation and relative refresh.')
assert.equal(new Set(posts.map(x=>x.n)).size,posts.length,'Board overlap')

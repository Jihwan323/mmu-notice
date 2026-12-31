export function parse(s,id){
 const text=x=>x.replace(/<[^>]*>/g,' ').replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)).replace(/&quot;/g,'"').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim()
 const items=new Map()
 for(const [r] of s.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)){
 const a=r.match(/href="(\/main\/board\/(\d+)\/(?:\d+\/)?read\/(\d+))\??"[^>]*>([\s\S]*?)<\/a>/),d=r.match(/\d{4}-\d\d-\d\d/)
 if(!a||a[2]!=id||!d||items.has(a[3]))continue
 items.set(a[3],{id,n:+a[3],url:'https://www.mmu.ac.kr'+a[1],title:text(a[4]),date:d[0],author:text(r.match(/<td class="name[^"]*">([\s\S]*?)<\/td>/)?.[1]||''),file:r.includes('icon_File'),pin:r.includes('class="notice"')})
 }
 return [...items.values()].sort((a,b)=>b.date.localeCompare(a.date)||b.n-a.n)
}
function parseHome(s,id){
 const out=new Map()
 for(const [,url,board,num,body] of s.matchAll(/href="(\/main\/board\/(\d+)\/read\/(\d+))"[^>]*>([\s\S]*?)<\/a>/g)){
 if(+board!==id||out.has(num))continue
 const title=body.match(/<strong[^>]*>([\s\S]+?)<\/strong>/)?.[1]?.replace(/<[^>]*>/g,'').replace(/&#0?39;/g,"'").replace(/&amp;/g,'&').trim()
 const date=body.match(/<span>(20\d\d[-.]\d\d[-.]\d\d)<\/span>/)?.[1].replaceAll('.','-')
 if(title&&date)out.set(num,{id,n:+num,title,date,url:'https://www.mmu.ac.kr'+url,author:'학교 홈페이지'})
 }
 return [...out.values()]
}

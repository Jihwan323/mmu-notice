import fs from 'node:fs'
const original=fs.readFileSync('port.svg','utf8')
const ship=original.slice(original.indexOf('<g id="bridge-cables">'),original.lastIndexOf('</g>')).replace(/<g id="water">[\s\S]*?<\/g>/,'').replace(/<g id="(bridge-cables|bridge|ship-rigging|deck-railings)">[\s\S]*?<\/g>/g,g=>g.replaceAll(/stroke="#[0-9A-F]{6}"/gi,'stroke="#A8D6D9"')).replaceAll('#D94C35','#FA623D').replaceAll('#D85840','#F26243')
export function harbor(mobile=false){
 const w=mobile?390:1360,h=mobile?148:224,z=mobile?.475:1.07,x=mobile?162:594,y=h-162*z,sea=h-46*z
 const sun=x+z*399
 let seed=63
 const random=()=> (seed=seed*16807%2147483647)/2147483647
 const array=(n,fn)=>Array.from({length:n},fn).join('')
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
 <defs>
 <linearGradient id="dusk" x1="0" y1="0" x2="0.2" y2="1"><stop stop-color="#051834"/><stop offset=".6" stop-color="#103858"/><stop offset="1" stop-color="#227282"/></linearGradient>
 <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#115067"/><stop offset="1" stop-color="#0A2E49"/></linearGradient>
 <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FFCE8E"/><stop offset="1" stop-color="#F35838"/></linearGradient>
 <linearGradient id="shade"><stop stop-color="#061C35"/><stop offset=".65" stop-color="#061C35" stop-opacity="0"/></linearGradient>
 </defs>
 <path fill="url(#dusk)" d="M0 0H${w}V${h}H0Z"/>
 <g fill="#D0F3F7">${array(mobile?27:85,()=>`<circle cx="${~~(random()*w)}" cy="${~~(random()*sea*.81)}" r="${(random()*.85+.22).toFixed(2)}" opacity="${(random()*.62+.14).toFixed(2)}"/>`)}</g>
 <circle cx="${sun}" cy="${sea-35*z}" r="${57*z}" fill="url(#sun)"/>
 <g transform="translate(0 ${sea}) scale(${w/1360} ${z})"><path fill="#32667A" d="M0 0V-31L95 -44 156 -44 250 -17 297 -21 382 -7 490 -38 563 -22 625 -26 681 -10 750 -16 870 -12 985 -21 1030 -9 1102 -24 1167 -12 1235 -38 1280 -34 1345 -57 1360 -54V0Z"/>
 <path fill="#14445E" d="M0 0V-41L84 -31 120 -36 206 -15 345 -9 435 -24 479 -17 515 -22 556 -23 621 -9 709 -12 843 -20 933 -10 1042 -14 1086 -12 1149 -18 1198 -11 1228 -17 1265 -10 1317 -29 1360 -36V0Z"/>
 <path fill="#0B314A" d="M0 0V-19L115 -25 223 -4 398 -14 483 -10 530 -15 592 -11 663 -3 937 -5 1072 -8 1144 -5 1194 -11 1224 -6 1325 -16 1360 -14V0Z"/></g>
 <path fill="url(#sea)" d="M0 ${sea}H${w}V${h}H0Z"/>
 <g stroke="#74CDCF" stroke-linecap="round">${array(mobile?38:115,()=>`<path d="M${~~(random()*w)} ${~~(sea+random()*(h-sea))}h${~~(random()*59*z)+3}" opacity="${(random()*.4+.09).toFixed(2)}"/>`)}</g>
 <g stroke="#FFB285">${array(19,(_,i)=>`<path d="M${~~(sun+(random()-.7)*95*z)} ${~~(sea+i*2.3*z)}h${~~(random()*55*z)+6}" opacity="${(0.86-i*.037).toFixed(2)}"/>`)}</g>
 <path fill="url(#shade)" d="M0 0H${w}V${h}H0Z"/>
 <g fill="none" transform="translate(${x} ${y}) scale(${z})">${ship}</g>
 </svg>`
}

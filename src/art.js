const ink='#213734'
const svg=(v,body,cl='art',label='')=>`<svg class="${cl}" viewBox="0 0 ${v}" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" ${label?'role="img" aria-label="'+label+'"':'aria-hidden="true"'} xmlns="http://www.w3.org/2000/svg">${body}</svg>`
function icon(id){
const paths={
 explore:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M16.7 7.3L14 14l-6.7 2.7L10 10zM10 10l4 4',
 settings:'M4 7h5m4 0h7M4 17h9m4 0h3M9 5h4v4H9zM13 15h4v4h-4z',
 plus:'M12 5v14M5 12h14',edit:'M4 16L17 3l4 4-13 13-5 1zM14 6l4 4',down:'M6 9l6 6 6-6',
 home:'M3 4h7v7H3z M14 4h7v7h-7z M3 15h7v6H3z M14 15h7v6h-7z',
 stats:'M4 20V10m7 10V4m7 16v-7M2 20h20',
 help:'M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20M9 9a3 3 0 1 1 4 2.8q-1 .4-1 2M12 17h.01',
 calendar:'M4 5h16v16H4zM8 3v4m8-4v4M4 10h16M8 14h1m3 0h1m3 0h.01M8 17h1m3 0h1',
 arrow:'M4 12h16m-7-7 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
 clock:'M12 22a10 10 0 1 1 0-20 10 10 0 0 1 0 20M12 6v6l4 2',
 print:'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
 check:'M4 12l5 5L20 6',close:'M6 6l12 12M6 18 18 6',pause:'M8 5v14m8-14v14',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 repeat:'M4 10a8 8 0 1 1 1 7M4 4v6h6',flag:'M5 22V3q4-2 8 0t7 0v11q-3 2-7 0t-8 0'
}
return svg('24 24','<path stroke="currentColor" stroke-width="2" d="'+paths[id]+'"/>','icon')
}
const logo=svg('48 48','<g transform="rotate(-9 24 24)"><rect x="8" y="5" width="34" height="39" rx="5" fill="#54c6a0"/><path d="M12 36h30v6H12a3 3 0 0 1 0-6" fill="white"/><path d="M15 6v29M21 16h.1m12 0h.1" stroke-width="3.5"/><path d="M22 22q5 6 10 0"/><path fill="#ffb642" d="M30 38h6v9l-3-2-3 2z" stroke-width="1.5"/></g>','logo')
const star=(x,y,s=1,c='#fff')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-13Q1-2 10 0Q1 2 0 13Q-1 2-10 0Q-1-2 0-13Z" fill="${c}"/>`
const clubCatFace=`<path d="M161 81Q147 4 166 10Q187 12 216 41Q239 36 268 45Q300 13 318 16Q329 21 314 84Q352 167 236 167Q119 164 161 81Z" fill="#ffa84b"/>
<path d="M174 60l-5-33q9 1 29 20M281 50l26-18-6 34" fill="#fa8561" stroke="none"/>
<path d="M219 43q4 29 9 2m8-3q1 39 9 0m7 2q-2 27 8 2M156 93l20 8-21 3m168-6-17 8 18 3" stroke="none" fill="#d37430"/>
<path d="M177 141Q188 114 210 122Q234 92 258 122Q288 113 301 143Q281 164 235 165Q193 164 177 141" fill="#fff4d6" stroke="none"/>
<g stroke-width="4" fill="#fff" fill-opacity=".24"><circle cx="199" cy="98" r="26"/><circle cx="272" cy="98" r="26"/><path d="M225 96q10-8 21 0m-74-3-13-5m139 5 17-5"/></g>
<g fill="${ink}"><ellipse cx="204" cy="102" rx="4" ry="6"/><ellipse cx="267" cy="102" rx="4" ry="6"/><path d="M231 117q5-3 10 0l-5 5z"/></g>
<path d="M236 121q-6 12-13 4m13-4q6 12 13 4m-78-2-25-6m27 14-23 6m148-14 26-5m-28 13 25 7"/>
<g stroke="none" fill="#f67c58"><ellipse cx="190" cy="129" rx="10" ry="5"/><ellipse cx="281" cy="129" rx="10" ry="5"/></g>
`
const cat=svg('480 256',`
<ellipse cx="248" cy="227" rx="207" ry="13" fill="#eeb449" opacity=".46" stroke="none"/>
<path d="M68 108q35 33 44 2T47 86q-36 10-22-23" stroke-width="2" stroke-dasharray="5 7"/>
<g transform="translate(18 38) rotate(-13)"><path d="M0 6L67 0 21 41 18 19Z" fill="white"/><path d="M18 19L67 0 25 26 21 41" fill="#9ed7fc"/><path d="M25 26L67 0 38 46Z" fill="#fff"/></g>
${star(125,71,.8,'#fff')}${star(409,55,1.1,'#ffb024')}${star(448,100,.6)}${star(162,22,.62,'#ff9170')}
<path d="M153 211q-27-11-16-56 5-23-14-17-21 9-12 49 5 27 42 31" fill="#ed933a"/>
<path d="M110 158l25 5m-24 15 22 2" stroke-width="7" stroke="#bf6428"/>
<path d="M149 222Q131 132 232 128T314 219Z" fill="#49b79b"/>
<path d="M198 213q4-47 36-53 34 5 38 53" fill="#fff7de"/>
${clubCatFace}
<path d="M110 221l40-32 116 14 72-6 42 31-121 7Z" fill="#57bba1"/>
<path d="M117 213l6 8 133 12 116-8v-9" fill="#fff"/>
<path d="M256 225Q242 214 117 213l37-32q69-3 100 17 31-20 81-11l37 29q-70-8-116 9Z" fill="#fffef8"/>
<path d="M254 198l2 27m14-23q24-10 54-8m-49 16q26-9 66-8m-186 1 37 2" stroke-width="2" stroke="#a7bdb6"/>
<g transform="translate(221 208) rotate(-39)"><path d="M0 0l-9-21v-89H9v89Z" fill="#ffcf34"/><path d="M0 0l-9-21H9Z" fill="#ffe3b4"/><path d="M0 0l-3-8h6Z" fill="${ink}"/><rect x="-9" y="-122" width="18" height="20" rx="5" fill="#fa8276"/><path d="M-9-105H9v9H-9z" fill="#f4f4de"/><path d="M1-93v69" stroke="#dc8728" stroke-width="4"/></g>
<path d="M150 178q12-15 33-14 30-2 30 21t-33 20q-28 0-30-13" fill="#ffb557"/>
<path d="M193 204l1-8m-11 9 1-9"/>
<path d="M277 195q2-25 28-24 28 1 28 21 0 13-29 13-27 0-27-10Z" fill="#ffb557"/>
<path d="M293 204v-8m11 9v-8"/>
<g transform="translate(331 142)"><path d="M121 55H17Q6 55 6 69t11 14h104Z" fill="#78abf9"/><path d="M121 62H22q-9 8 0 14h99" fill="#fff"/><path d="M13 28h87q13 0 13 14t-13 13H13Z" fill="#fa8368"/><path d="M13 34h82q9 7 0 14H13" fill="#fff"/><path d="M42 40h12v22l-6-5-6 5Z" fill="#ffce34"/><g transform="rotate(5 60 27)"><rect x="0" y="0" width="113" height="27" rx="10" fill="#69ccad"/><path d="M111 6H17q-7 7 0 14h94" fill="#fff"/></g>
<path d="M58-4C28-37 69-60 81-44 99-57 115-31 101-9Q94 2 84-3T58-4Z" fill="#fa6850"/><path d="M81-40q-3-18 6-25M80-50Q58-48 60-68q21 0 20 18" fill="#58b088"/><path d="M61-35l-3 7" stroke="white" stroke-width="5"/></g>
<path d="M22 229h433" stroke-width="3"/>
<g transform="translate(42 185) rotate(-14)"><rect x="0" y="0" width="57" height="29" rx="6" fill="#fa978a"/><path d="M18 0h24v29H18z" fill="#fffefa"/></g>`,'heroArt')
const art={
 mat:`<g transform="rotate(-12 47 47)"><rect x="17" y="10" width="56" height="73" rx="9" fill="#84b4ff"/><rect x="25" y="18" width="40" height="17" rx="3" fill="#edfff8"/><path d="M44 24h4v6m6-6h5l-5 6" stroke-width="2"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${26+i%3*14}" y="${42+Math.floor(i/3)*12}" width="9" height="8" rx="2" fill="${i===8?'#f9826e':'white'}" stroke-width="1.6"/>`).join('')}</g><path d="M55 85L83 39l7 46Z" fill="#ffd14e"/><path d="M70 76l9-15 2 15Z" fill="white"/><path d="M80 85v-4m-8 4v-3"/>${star(81,17,.61,'#ffbb30')}`,
 din:`<path d="M61 10C38 27 55 52 81 42 61 73 22 48 34 25Q42 9 61 10Z" fill="#ffcb45"/>${star(73,23,.8,'#fff')}${star(16,42,.55,'#ffc951')}<path d="M10 55q20-3 38 9 15-12 38-9v26q-23-2-38 6-15-8-38-6Z" fill="#9c87da"/><path d="M15 48q22 1 33 14 14-12 33-14v25q-19-1-33 11-12-11-33-11Z" fill="#fffaf1"/><path d="M48 63v21m-25-26 14 5m-14 2 14 5m21-6 15-6m-15 13 15-6" stroke-width="2"/>`,
 fen:`<g transform="rotate(10 48 48)"><path d="M37 13v26L13 72q-7 12 9 12h52q13 0 7-12L58 39V13" fill="#effffd"/><path d="M27 53q12-8 22-1t20 1l14 22q3 9-10 9H21q-13 0-8-11Z" fill="#54d6ae"/><rect x="30" y="8" width="35" height="9" rx="4" fill="#91e5d1"/><path d="M38 26h8m-8 7h5m-7 9h8"/><g fill="white" stroke-width="2"><circle cx="39" cy="69" r="5"/><circle cx="55" cy="61" r="3"/><circle cx="61" cy="73" r="3"/></g></g><circle cx="17" cy="26" r="6" fill="#8fe5ea"/>${star(78,32,.9,'#ffcb45')}`,
 tur:`<g transform="rotate(-11 45 45)"><rect x="11" y="15" width="59" height="68" rx="7" fill="#fa8775"/><path d="M18 73h52v10H18q-8-5 0-10Z" fill="#fff"/><path d="M22 15v56M34 78h11v13l-6-4-5 4Z" fill="#73cfae"/><rect x="30" y="24" width="31" height="26" rx="3" fill="#fff5da"/><text x="34" y="43" fill="${ink}" stroke="none" font-weight="900" font-size="17">Aa</text></g><g transform="rotate(19 78 46)"><rect x="69" y="9" width="13" height="57" rx="3" fill="#ffce52"/><path d="M69 66l6 14 7-14zM69 19h13v6H69z" fill="white"/></g>`,
 eng:`<path d="M9 15Q5 21 7 46T23 63l-1 15 16-15h15Q66 63 66 48V24Q64 12 52 12H20Q12 12 9 15" fill="#ffb459"/><text x="19" y="45" fill="${ink}" stroke="none" font-weight="950" font-size="23">Hi!</text><path d="M54 42h21q14 0 14 13v10q0 11-10 12l1 11-14-11H54q-12 0-12-12V55q0-13 12-13Z" fill="white"/><path d="M55 57v3m21-3v3M61 65q5 5 10 0"/>${star(80,22,.65,'#ff9475')}`,
 sos:`<path d="M28 84h41m-20-2v-9M21 15a39 39 0 1 1-5 55" stroke-width="5"/><g transform="rotate(15 46 41)"><circle cx="46" cy="41" r="31" fill="#79c5fc"/><path d="M20 25l13 1 6 9-6 5 4 7-9 2-12-5M53 12l4 9 10 7-6 8 10 6 5-5M49 46l9 2 6 9-9 12-8-4-3-8-6-2 4-8Z" fill="#80d292"/></g><path d="M28 84q0-7 9-7h23q9 0 9 7Z" fill="#ffc758"/>${star(82,13,.55,'#f58979')}`
}
const figure=k=>svg('96 96',art[k])

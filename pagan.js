/* Compass tarot — the Pagan deck. Original artwork drawn in code. */
(function(){
const W=350,H=600;
const SUITN={Pentacles:'Stones',Swords:'Blades',Wands:'Staves',Cups:'Chalices'};
const COURTN=['Seeker','Hunter','Mother','Elder'];
const PIPN=['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];
const MAJ=[
 ['The Wanderer','A traveller with a staff steps out at sunrise, a hare at their heel'],
 ['The Cunning One','At a stone altar lie a stone, a blade, a stave and a chalice'],
 ['The Seer','A hooded figure waits between two standing stones under a crescent moon'],
 ['The Earth Mother','A mother stands in ripe wheat under a warm harvest sun'],
 ['The Oak King','A crowned king stands before a great oak in full leaf'],
 ['The Druid','A robed druid with a staff stands in a ring of stones'],
 ['The Handfasting','Two lovers, hands bound with a cord, beneath a flowering tree'],
 ['The Wild Hunt','Riders and hounds race across the face of the moon'],
 ['The Bear','A figure lays a calm hand on a great bear'],
 ['The Lantern Bearer','A lone figure carries a lantern through a snowy wood'],
 ['The Wheel of the Year','The eight festivals turn around the sun and moon'],
 ['The Balance','A feather and a stone weigh even, hung from an ancient yew'],
 ['The Offering','A figure hangs calmly from the World Tree, runes glowing'],
 ['Samhain','A raven waits by a stone doorway as the last leaves fall'],
 ['The Cauldron','A figure stirs a cauldron over a slow fire'],
 ['The Shadow','A figure caught in thorns, though the brambles are loose'],
 ['The Lightning Oak','Lightning splits an old oak in a storm'],
 ['The Star','A figure pours water into a starlit pool'],
 ['The Moon','Two wolves howl at the full moon over a misty path'],
 ['The Sun','A child greets the midsummer sun among sunflowers'],
 ['The Horn Call','A figure blows a horn at dawn and the birds rise'],
 ['The World Tree','A great tree joins the roots, the earth and the stars']
];
const RUNES=['ᚠ','ᚢ','ᚦ','ᚨ','ᚱ','ᚲ','ᚷ','ᚹ','ᚺ','ᚾ'];
const ROMAN=['0','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI'];

const PAL={
 Pentacles:{sky:['#1d2a33','#d6a865'],hills:['#6b7a4a','#4b5a34','#2c3820'],ink:'#1a2214',acc:'#e9d08f',item:'#d4dcc0'},
 Swords:{sky:['#5f87b8','#f3dcc6'],hills:['#94a2b5','#6d7d93','#46566c'],ink:'#26303e',acc:'#ffffff',item:'#dfe6ee'},
 Wands:{sky:['#2e1030','#f39a42'],hills:['#7a3326','#52211d','#2b1113'],ink:'#1c0a0c',acc:'#ffd27a',item:'#e0a868'},
 Cups:{sky:['#0b1430','#47639a'],hills:['#26376a','#1a2652','#0f1738'],ink:'#080d22',acc:'#d5e4ff',item:'#e2b955'},
 Night:{sky:['#120c26','#3d2b62'],hills:['#2a2148','#1d1736','#120e24'],ink:'#0b0818',acc:'#f1d48c',item:'#dcb65c'}
};

/* ---------- helpers ---------- */
let UID='';
const f=n=>Math.round(n*10)/10;
function rng(seed){let s=seed>>>0||7;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296}}
function hash(str){let h=2166136261;for(const ch of str){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
function grad(id,a,b,vertical=true){return `<linearGradient id="${UID}${id}" x1="0" y1="0" x2="${vertical?0:1}" y2="${vertical?1:0}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`}
function rgrad(id,a,b){return `<radialGradient id="${UID}${id}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}" stop-opacity="0"/></radialGradient>`}
const url=id=>`url(#${UID}${id})`;
function stars(R,n,y1,y2,col='#fff'){let s='';for(let i=0;i<n;i++){const x=R()*W,y=y1+R()*(y2-y1),r=R()*1.4+.4;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${col}" opacity="${f(.4+R()*.6)}"/>`}return s}
function hill(R,y,amp,col,bumps=3){
  let d=`M0 ${H} L0 ${f(y)}`;const n=bumps*2;let px=0,py=y;
  for(let i=1;i<=n;i++){const x=W*i/n,yy=y+(R()-.5)*amp*2;const cx=(px+x)/2;d+=` Q${f(cx)} ${f(i%2?yy-amp*.6:yy+amp*.3)} ${f(x)} ${f(yy)}`;px=x;py=yy}
  return `<path d="${d} L${W} ${H}Z" fill="${col}"/>`;
}
function moon(cx,cy,r,col='#f4ecd4',phase=0,bg='#000'){
  const glow=`<circle cx="${cx}" cy="${cy}" r="${r*2.2}" fill="${col}" opacity=".12"/><circle cx="${cx}" cy="${cy}" r="${r*1.5}" fill="${col}" opacity=".12"/>`;
  if(!phase) return glow+`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/><circle cx="${cx-r*.3}" cy="${cy-r*.2}" r="${r*.18}" fill="#000" opacity=".06"/><circle cx="${cx+r*.25}" cy="${cy+r*.3}" r="${r*.12}" fill="#000" opacity=".06"/>`;
  return glow+`<path d="M${cx} ${cy-r} A${r} ${r} 0 1 ${phase>0?1:0} ${cx} ${cy+r} A${r*.62} ${r} 0 1 ${phase>0?0:1} ${cx} ${cy-r}Z" fill="${col}"/>`;
}
function sun(cx,cy,r,col='#ffd66b',rays=true){
  let s=`<circle cx="${cx}" cy="${cy}" r="${r*2.4}" fill="${col}" opacity=".12"/><circle cx="${cx}" cy="${cy}" r="${r*1.6}" fill="${col}" opacity=".18"/>`;
  if(rays)for(let i=0;i<16;i++){const a=i*Math.PI/8,l=i%2?1.35:1.6;s+=`<path d="M${f(cx+Math.cos(a)*r*1.12)} ${f(cy+Math.sin(a)*r*1.12)} L${f(cx+Math.cos(a)*r*l)} ${f(cy+Math.sin(a)*r*l)}" stroke="${col}" stroke-width="${f(r*.12)}" stroke-linecap="round"/>`}
  return s+`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}"/>`;
}
function tree(x,b,h,col,R,kind='round'){
  const tw=h*.07;let s=`<path d="M${f(x-tw)} ${b} Q${f(x-tw*.6)} ${f(b-h*.4)} ${f(x-tw*.3)} ${f(b-h*.6)} L${f(x+tw*.3)} ${f(b-h*.6)} Q${f(x+tw*.6)} ${f(b-h*.4)} ${f(x+tw)} ${b}Z" fill="${col}"/>`;
  if(kind==='pine'){for(let i=0;i<4;i++){const y=b-h*(.25+i*.2),w=h*(.34-i*.07);s+=`<path d="M${f(x-w)} ${f(y)} L${x} ${f(y-h*.32)} L${f(x+w)} ${f(y)}Z" fill="${col}"/>`}return s}
  if(kind==='bare'){const br=(x1,y1,a,l,d)=>{if(d>4||l<3)return'';const x2=x1+Math.cos(a)*l,y2=y1-Math.sin(a)*l;return `<path d="M${f(x1)} ${f(y1)} L${f(x2)} ${f(y2)}" stroke="${col}" stroke-width="${f(Math.max(1,(5-d)*h*.012))}" stroke-linecap="round"/>`+br(x2,y2,a+.45+R()*.2,l*.7,d+1)+br(x2,y2,a-.45-R()*.2,l*.68,d+1)};return s+br(x,b-h*.55,Math.PI/2,h*.22,0)}
  const cr=h*.24;for(let i=0;i<7;i++){const a=i/7*Math.PI*2,dx=Math.cos(a)*cr*.75,dy=Math.sin(a)*cr*.5;s+=`<circle cx="${f(x+dx)}" cy="${f(b-h*.7+dy)}" r="${f(cr*(.55+R()*.25))}" fill="${col}"/>`}
  return s+`<circle cx="${x}" cy="${f(b-h*.78)}" r="${f(cr*.8)}" fill="${col}"/>`;
}
function stone(x,b,w,h,col,rune,runeCol){return `<path d="M${f(x-w/2)} ${b} L${f(x-w*.45)} ${f(b-h*.8)} Q${f(x-w*.3)} ${f(b-h)} ${x} ${f(b-h)} Q${f(x+w*.35)} ${f(b-h*.98)} ${f(x+w*.47)} ${f(b-h*.75)} L${f(x+w/2)} ${b}Z" fill="${col}"/>`+(rune?`<text x="${x}" y="${f(b-h*.45)}" font-size="${f(w*.55)}" text-anchor="middle" fill="${runeCol||'#e9d08f'}" font-family="serif">${rune}</text>`:'')}
function figure(x,b,h,col,o={}){
  const hw=h*.22;let s='';
  if(o.staff)s+=`<path d="M${f(x+hw*1.1)} ${b} L${f(x+hw*1.25)} ${f(b-h*1.08)}" stroke="${col}" stroke-width="${f(h*.035)}" stroke-linecap="round"/>`;
  s+=`<path d="M${f(x-hw)} ${b} Q${f(x-hw*.8)} ${f(b-h*.5)} ${f(x-hw*.45)} ${f(b-h*.78)} Q${x} ${f(b-h*.86)} ${f(x+hw*.45)} ${f(b-h*.78)} Q${f(x+hw*.8)} ${f(b-h*.5)} ${f(x+hw)} ${b}Z" fill="${col}"/>`;
  if(o.hood)s+=`<path d="M${f(x-h*.12)} ${f(b-h*.76)} Q${f(x-h*.13)} ${f(b-h*1.02)} ${x} ${f(b-h*1.04)} Q${f(x+h*.13)} ${f(b-h*1.02)} ${f(x+h*.12)} ${f(b-h*.76)}Z" fill="${col}"/>`;
  else s+=`<circle cx="${x}" cy="${f(b-h*.9)}" r="${f(h*.1)}" fill="${col}"/>`;
  if(o.antlers){const y=b-h*.98;s+=`<path d="M${f(x-4)} ${f(y)} l-10 -14 m4 6 l-9 -2 M${f(x+4)} ${f(y)} l10 -14 m-4 6 l9 -2" stroke="${col}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}
  if(o.crown){const y=b-h*.99;s+=`<path d="M${f(x-h*.1)} ${f(y)} l3 -9 l4 6 l3 -9 l3 9 l4 -6 l3 9Z" fill="${o.crown}"/>`}
  if(o.flowers){const y=b-h*.99;for(let i=-2;i<=2;i++)s+=`<circle cx="${f(x+i*h*.045)}" cy="${f(y-Math.abs(i)*-1.2)}" r="${f(h*.024)}" fill="${o.flowers}"/>`}
  if(o.arms==='up')s+=`<path d="M${f(x-hw*.4)} ${f(b-h*.7)} l${f(-h*.16)} ${f(-h*.28)} M${f(x+hw*.4)} ${f(b-h*.7)} l${f(h*.16)} ${f(-h*.28)}" stroke="${col}" stroke-width="${f(h*.05)}" stroke-linecap="round"/>`;
  if(o.arm==='out')s+=`<path d="M${f(x+hw*.4)} ${f(b-h*.68)} l${f(h*.26)} ${f(-h*.04)}" stroke="${col}" stroke-width="${f(h*.05)}" stroke-linecap="round"/>`;
  return s;
}
function stag(x,b,s,col,flip){const g=`<g transform="translate(${x} ${b}) scale(${flip?-s:s} ${s})" fill="${col}" stroke="${col}">
<ellipse cx="0" cy="-34" rx="22" ry="11"/><path d="M14 -40 L26 -64 L33 -62 L24 -36Z"/><ellipse cx="32" cy="-66" rx="8" ry="5" transform="rotate(20 32 -66)"/>
<path d="M-17 -28 l-3 28 M-11 -28 l1 28 M10 -28 l-2 28 M17 -28 l4 28" stroke-width="4" stroke-linecap="round"/>
<path d="M28 -70 q-6 -16 -2 -28 m-1 10 l-9 -6 m6 -4 l-4 -9 M33 -71 q4 -16 14 -24 m-7 9 l10 0 m-7 -6 l3 -9" fill="none" stroke-width="2.6" stroke-linecap="round"/><path d="M-21 -38 l-6 -4" stroke-width="3"/></g>`;return g}
function horse(x,b,s,col,flip,rider){return `<g transform="translate(${x} ${b}) scale(${flip?-s:s} ${s})" fill="${col}" stroke="${col}">
<ellipse cx="0" cy="-36" rx="25" ry="12"/><path d="M16 -42 L30 -66 L38 -62 L26 -36Z"/><path d="M30 -68 L46 -58 L42 -52 L30 -58Z"/>
<path d="M-18 -30 l-10 28 M-12 -30 l2 30 M12 -30 l10 26 M18 -30 l-2 30" stroke-width="4.5" stroke-linecap="round"/><path d="M-24 -40 q-14 4 -16 20" fill="none" stroke-width="5" stroke-linecap="round"/>
${rider?`<path d="M-8 -46 L-2 -78 L8 -78 L10 -46Z"/><circle cx="3" cy="-86" r="7"/><path d="M8 -70 l22 -16" stroke-width="3.5" stroke-linecap="round"/>`:''}</g>`}
function bear(x,b,s,col){return `<g transform="translate(${x} ${b}) scale(${s})" fill="${col}"><path d="M-48 0 Q-52 -30 -40 -50 Q-20 -70 10 -66 Q34 -64 44 -46 L58 -48 Q70 -46 70 -36 Q66 -28 56 -28 L46 -26 Q48 -12 44 0 L30 0 L30 -14 Q10 -10 -16 -14 L-18 0 L-32 0 L-34 -14 Q-40 -8 -38 0Z"/><circle cx="50" cy="-52" r="5"/></g>`}
function wolf(x,b,s,col,flip){return `<g transform="translate(${x} ${b}) scale(${flip?-s:s} ${s})" fill="${col}"><path d="M-30 0 L-26 -26 Q-20 -40 0 -40 L10 -44 L14 -70 L20 -64 L24 -78 L30 -60 Q32 -50 24 -40 Q26 -20 22 0 L16 0 L16 -20 L-8 -22 L-14 0 L-20 0 L-22 -18 Q-30 -10 -24 0Z"/><path d="M-26 -24 Q-44 -20 -46 -6" stroke="${col}" stroke-width="6" fill="none" stroke-linecap="round"/></g>`}
function hare(x,b,s,col){return `<g transform="translate(${x} ${b}) scale(${s})" fill="${col}"><ellipse cx="0" cy="-10" rx="14" ry="10"/><circle cx="12" cy="-20" r="6"/><ellipse cx="12" cy="-36" rx="2.5" ry="11" transform="rotate(10 12 -36)"/><ellipse cx="16" cy="-34" rx="2.5" ry="10" transform="rotate(25 16 -34)"/><path d="M-6 -2 l-6 2 M8 -2 l6 2" stroke="${col}" stroke-width="3"/></g>`}
function bird(x,y,s,col){return `<path d="M${f(x-s)} ${y} Q${f(x-s/2)} ${f(y-s*.6)} ${x} ${y} Q${f(x+s/2)} ${f(y-s*.6)} ${f(x+s)} ${y}" stroke="${col}" stroke-width="${f(Math.max(1.4,s*.16))}" fill="none" stroke-linecap="round"/>`}
function raven(x,b,s,col){return `<g transform="translate(${x} ${b}) scale(${s})" fill="${col}"><path d="M-20 -6 Q-8 -24 8 -22 L16 -30 Q24 -32 26 -26 L34 -24 L26 -20 Q22 -8 8 -4 L-4 -2 L-26 4Z"/><path d="M2 -4 l-2 8 M8 -4 l2 8" stroke="${col}" stroke-width="2"/></g>`}
function fire(x,b,s){return `<g transform="translate(${x} ${b}) scale(${s})"><ellipse cx="0" cy="-2" rx="26" ry="6" fill="#ff9a3c" opacity=".25"/><path d="M-16 0 Q-22 -22 -6 -34 Q-8 -20 2 -16 Q0 -34 12 -46 Q10 -26 20 -14 Q22 -4 16 0Z" fill="#f0662a"/><path d="M-8 0 Q-12 -14 -2 -22 Q0 -12 6 -10 Q6 -22 12 -28 Q14 -12 12 0Z" fill="#ffd24d"/><path d="M-20 2 L20 -4 M-18 -4 L22 2" stroke="#3a1a10" stroke-width="5" stroke-linecap="round"/></g>`}
function cauldron(x,b,s,col){return `<g transform="translate(${x} ${b}) scale(${s})" fill="${col}"><path d="M-34 -40 L34 -40 Q38 -4 18 2 L-18 2 Q-38 -4 -34 -40Z"/><rect x="-38" y="-46" width="76" height="8" rx="4"/><path d="M-20 2 l-6 10 M20 2 l6 10 M0 2 l0 10" stroke="${col}" stroke-width="5" stroke-linecap="round"/></g>`}
function chalice(x,y,s,col,ink){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-14 -22 L14 -22 Q14 -4 3 0 L3 10 L10 16 L-10 16 L-3 10 L-3 0 Q-14 -4 -14 -22Z" fill="${col}" stroke="${ink}" stroke-width="1.4"/><path d="M-10 -17 L10 -17" stroke="#fff8" stroke-width="2"/></g>`}
function blade(x,y,s,col,ink){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -30 L5 -18 L5 8 L-5 8 L-5 -18Z" fill="${col}" stroke="${ink}" stroke-width="1.2"/><path d="M0 -26 L0 6" stroke="${ink}" stroke-width=".8" opacity=".5"/><rect x="-11" y="8" width="22" height="4" rx="2" fill="${ink}"/><rect x="-2.5" y="12" width="5" height="12" fill="${ink}"/><circle cx="0" cy="27" r="3.5" fill="${ink}"/></g>`}
function stave(x,y,s,col,ink){return `<g transform="translate(${x} ${y}) scale(${s}) rotate(14)"><path d="M0 -32 L0 30" stroke="${ink}" stroke-width="9" stroke-linecap="round"/><path d="M0 -32 L0 30" stroke="${col}" stroke-width="6" stroke-linecap="round"/><path d="M-2 -20 L-2 24" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/><path d="M0 -20 q8 -6 12 -2 q-6 6 -12 2Z M0 -6 q-9 -5 -13 0 q7 5 13 0Z" fill="#7fae5a"/></g>`}
function runestone(x,y,s,col,ink,i){return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="1.5" cy="2" rx="15" ry="19" fill="#000" opacity=".3"/><ellipse cx="0" cy="0" rx="15" ry="19" fill="${col}" stroke="${ink}" stroke-width="1.8"/><text x="0" y="7" font-size="20" text-anchor="middle" fill="${ink}" font-family="serif">${RUNES[i%RUNES.length]}</text></g>`}
function item(suit,x,y,s,i){const P=PAL[suit];return {Pentacles:runestone,Swords:blade,Wands:stave,Cups:chalice}[suit](x,y,s,P.item,P.ink,i)}
function water(y,col,R){let s=`<rect x="0" y="${y}" width="${W}" height="${H-y}" fill="${col}"/>`;for(let i=0;i<14;i++){const yy=y+6+R()*(H-y-10),x=R()*W;s+=`<path d="M${f(x)} ${f(yy)} h${f(20+R()*50)}" stroke="#fff" stroke-opacity=".18" stroke-width="1.5" stroke-linecap="round"/>`}return s}
function mist(y,op=.25){return `<rect x="0" y="${y}" width="${W}" height="40" fill="#fff" opacity="${op}" filter="url(#${UID}blur)"/>`}
function wheat(x,b,h,col){let s=`<path d="M${x} ${b} Q${x+3} ${b-h*.6} ${x+2} ${b-h}" stroke="${col}" stroke-width="1.6" fill="none"/>`;for(let i=0;i<5;i++){const y=b-h*(.62+i*.08);s+=`<ellipse cx="${x+2-2.5}" cy="${f(y)}" rx="2" ry="4" fill="${col}" transform="rotate(-25 ${x-.5} ${f(y)})"/><ellipse cx="${x+2+2.5}" cy="${f(y)}" rx="2" ry="4" fill="${col}" transform="rotate(25 ${x+4.5} ${f(y)})"/>`}return s}
function flower(x,b,h,col,stem='#4a6b34'){return `<path d="M${x} ${b} L${x} ${b-h}" stroke="${stem}" stroke-width="2"/>`+[0,1,2,3,4].map(i=>{const a=i*1.256;return `<circle cx="${f(x+Math.cos(a)*h*.12)}" cy="${f(b-h+Math.sin(a)*h*.12)}" r="${f(h*.09)}" fill="${col}"/>`}).join('')+`<circle cx="${x}" cy="${b-h}" r="${f(h*.07)}" fill="#5a3a12"/>`}
function sunflower(x,b,h){let s=`<path d="M${x} ${b} L${x} ${b-h}" stroke="#3f6a2a" stroke-width="4"/><path d="M${x} ${b-h*.5} q14 -8 22 -2 q-12 10 -22 2Z" fill="#4f7d34"/>`;for(let i=0;i<14;i++){const a=i/14*Math.PI*2;s+=`<ellipse cx="${f(x+Math.cos(a)*h*.15)}" cy="${f(b-h+Math.sin(a)*h*.15)}" rx="${f(h*.07)}" ry="${f(h*.03)}" transform="rotate(${f(a*57.3)} ${f(x+Math.cos(a)*h*.15)} ${f(b-h+Math.sin(a)*h*.15)})" fill="#f5c02c"/>`}return s+`<circle cx="${x}" cy="${b-h}" r="${f(h*.1)}" fill="#5a3410"/>`}
function knot(cx,cy,r,col){let s='';for(let i=0;i<3;i++){const a=i*2.094-1.57;s+=`<circle cx="${f(cx+Math.cos(a)*r*.45)}" cy="${f(cy+Math.sin(a)*r*.45)}" r="${f(r*.55)}" fill="none" stroke="${col}" stroke-width="${f(r*.09)}"/>`}return s+`<circle cx="${cx}" cy="${cy}" r="${f(r*1.08)}" fill="none" stroke="${col}" stroke-width="${f(r*.06)}"/>`}

/* ---------- pip vignettes: the number's story in the landscape ---------- */
function vignette(n,P,R){
  const ink=P.hills[2],b=470;
  switch(n){
   case 0:return `<path d="M175 ${b} q-2 -26 0 -40" stroke="#6f9a46" stroke-width="3" fill="none"/><path d="M175 ${b-30} q-16 -12 -24 -4 q10 10 24 4Z M175 ${b-38} q16 -14 26 -6 q-12 12 -26 6Z" fill="#7fb24e"/>`;
   case 1:return tree(110,b,90,ink,R)+tree(240,b,90,ink,R);
   case 2:return tree(110,b,60,ink,R)+tree(175,b+4,80,ink,R)+tree(240,b,60,ink,R);
   case 3:return `<path d="M140 ${b} L140 ${b-34} L175 ${b-60} L210 ${b-34} L210 ${b}Z" fill="${ink}"/><rect x="168" y="${b-22}" width="14" height="22" fill="${P.acc}" opacity=".8"/>`;
   case 4:return tree(150,b,100,ink,R,'bare')+`<path d="M90 ${b-10} L135 ${b-20} M205 ${b-14} L260 ${b-6}" stroke="${ink}" stroke-width="5" stroke-linecap="round"/><path d="M60 140 q30 -30 70 -10 q30 -26 70 0 q40 -10 50 20Z" fill="#000" opacity=".25"/>`;
   case 5:return `<path d="M60 ${b} Q110 ${b-40} 175 ${b-36} Q240 ${b-32} 290 ${b}" stroke="${ink}" stroke-width="10" fill="none"/><path d="M0 ${b+20} Q175 ${b} 350 ${b+20}" stroke="${P.acc}" stroke-opacity=".5" stroke-width="6" fill="none"/>`;
   case 6:return `<path d="M160 ${b} L170 ${b-40} L185 ${b-46} L195 ${b} Z" fill="${ink}"/>`+figure(230,b,56,ink,{staff:1});
   case 7:return `<path d="M175 ${b+30} Q110 ${b} 200 ${b-30} Q260 ${b-60} 175 ${b-100}" stroke="${P.acc}" stroke-opacity=".45" stroke-width="10" fill="none" stroke-linecap="round"/>`+figure(196,b-22,40,ink,{staff:1});
   case 8:return '';
   case 9:return [70,120,175,230,280].map((x,i)=>wheat(x,b+6,60+(i%2)*10,P.acc)).join('')+[95,150,200,255].map(x=>wheat(x,b+10,50,P.acc)).join('');
  }return '';
}
const PIPPOS={1:[[175,215]],2:[[120,200],[230,200]],3:[[175,150],[115,250],[235,250]],4:[[120,150],[230,150],[120,260],[230,260]],5:[[110,140],[240,140],[175,205],[110,270],[240,270]],
6:[[115,130],[235,130],[115,205],[235,205],[115,280],[235,280]],7:[[115,120],[235,120],[175,170],[115,220],[235,220],[115,300],[235,300]],8:[[115,110],[235,110],[175,160],[115,210],[235,210],[175,260],[115,310],[235,310]],
9:[[115,105],[175,105],[235,105],[115,190],[175,190],[235,190],[115,275],[175,275],[235,275]],10:[[115,95],[235,95],[175,135],[115,180],[235,180],[115,240],[235,240],[175,285],[115,325],[235,325]]};

function landscape(P,R,opt={}){
  let s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+(opt.stars!==false?stars(R,opt.nStars||40,10,300):'');
  if(opt.sun)s+=sun(...opt.sun);
  if(opt.moon)s+=moon(...opt.moon);
  s+=hill(R,330,22,P.hills[0],2)+hill(R,385,18,P.hills[1],3);
  if(opt.trees!==false){for(let i=0;i<5;i++){const x=R()*W;s+=tree(f(x),f(395+R()*10),30+R()*30,P.hills[1],R,R()<.5?'pine':'round')}}
  s+=hill(R,440,14,P.hills[2],2);
  return s;
}

/* ---------- majors ---------- */
function major(i,R){
  const N=PAL.Night,ink=N.ink,g=N.acc;let sky=['#120c26','#3d2b62'],s='';
  const L=(o)=>landscape(N,R,o);
  switch(i){
  case 0:sky=['#2a3a6a','#f6b26b'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+sun(175,330,46,'#ffe08a')+hill(R,360,16,'#7a5a6a',2)+`<path d="M0 ${H} L0 420 Q120 400 210 430 L250 470 L250 ${H}Z" fill="#2a1d36"/>`+figure(185,432,110,'#1a1226',{staff:1})+`<circle cx="214" cy="335" r="14" fill="#1a1226"/>`+hare(120,420,1.1,'#1a1226')+bird(80,120,10,'#2a1d36')+bird(110,100,7,'#2a1d36');break;
  case 1:s=L({nStars:60,moon:[260,110,22]})+`<rect x="85" y="402" width="180" height="16" fill="#2a2140"/><rect x="100" y="418" width="150" height="60" fill="#1d1736"/>`+figure(175,402,150,ink,{hood:1,arms:'up'})+`<path d="M110 120 l0 -26 M100 108 l20 0" stroke="${g}" stroke-width="3"/>`+runestone(110,392,.6,PAL.Pentacles.item,'#222',0)+blade(150,384,.55,'#e6ecf2','#222')+stave(200,384,.55,'#b07a40','#222')+chalice(240,392,.7,'#e2b955','#222')+`<path d="M175 160 C150 140 150 120 175 130 C200 120 200 140 175 160Z" fill="none" stroke="${g}" stroke-width="2"/>`;break;
  case 2:s=L({nStars:70,moon:[175,120,30,'#f4ecd4',1],trees:false})+stone(80,470,60,240,'#2b2442','ᛉ',g)+stone(270,470,60,240,'#2b2442','ᛒ',g)+figure(175,470,140,'#0e0a1c',{hood:1})+mist(420,.18)+mist(450,.15);break;
  case 3:sky=['#4a6aa8','#f2c27a'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+sun(175,170,40,'#ffdf7a')+hill(R,330,18,'#7c8a4a',2)+tree(60,360,110,'#3d5a2c',R)+tree(300,360,100,'#3d5a2c',R)+`<rect x="0" y="380" width="${W}" height="${H}" fill="#c9a24a"/>`+Array.from({length:22},(_,k)=>wheat(10+k*16,500+(k%3)*12,80,'#e3c065')).join('')+figure(175,450,150,'#3a2a1c',{flowers:'#f07ab0'})+Array.from({length:8},(_,k)=>flower(20+k*45,540,28,['#e94f6a','#f5d04a','#ffffff'][k%3])).join('');break;
  case 4:sky=['#1a3a2a','#a3c27a'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+stars(R,15,10,150)+tree(175,470,420,'#1f3a20',R)+hill(R,440,12,'#2a4a22',2)+figure(175,480,160,'#0f1c0f',{crown:'#e9c45a',staff:1})+`<rect x="0" y="470" width="${W}" height="${H}" fill="#152915"/>`;break;
  case 5:s=L({nStars:60,moon:[175,110,24]})+[60,105,150,200,245,290].map((x,k)=>stone(x,430+Math.abs(k-2.5)*8,26,90-Math.abs(k-2.5)*10,'#2e2650')).join('')+figure(175,470,150,'#e8e2f2',{hood:1,staff:1})+`<path d="M175 330 m-14 0 a14 14 0 1 0 28 0 a14 14 0 1 0 -28 0" fill="none" stroke="${g}" stroke-width="2"/>`;break;
  case 6:sky=['#3a2a5a','#f2a6b6'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+sun(175,200,30,'#ffe2a6',false)+tree(175,420,330,'#3a2a3a',R)+Array.from({length:30},()=>`<circle cx="${f(60+R()*230)}" cy="${f(80+R()*200)}" r="${f(3+R()*4)}" fill="#f7c6d6"/>`).join('')+hill(R,430,10,'#3a2a3a',2)+figure(130,480,150,'#1e1426',{flowers:'#f7c6d6'})+figure(220,480,150,'#1e1426',{})+`<path d="M150 395 Q175 380 200 395 Q175 410 150 395Z" fill="none" stroke="#e33a5a" stroke-width="4"/>`;break;
  case 7:s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+stars(R,60,10,350)+moon(175,200,96,'#e9e0c6')+horse(100,250,1.05,'#140e24',false,true)+horse(200,230,1.1,'#140e24',false,true)+wolf(280,262,.8,'#140e24')+wolf(60,268,.7,'#140e24')+hill(R,430,18,'#1d1736',3)+hill(R,470,10,'#0e0a1c',2);break;
  case 8:sky=['#3a2a1a','#c98a4a'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+sun(270,150,26,'#ffd27a',false)+hill(R,360,16,'#5a3a24',2)+tree(40,380,140,'#2a1a10',R,'pine')+tree(320,380,160,'#2a1a10',R,'pine')+hill(R,430,8,'#3a2416',2)+bear(185,480,1.7,'#160c08')+figure(95,480,130,'#160c08',{flowers:'#e9c45a',arm:'out'});break;
  case 9:sky=['#0e1426','#35486a'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+stars(R,40,10,200)+Array.from({length:7},(_,k)=>tree(20+k*52,470,160+R()*120,'#0a0f1c',R,k%2?'pine':'bare')).join('')+`<rect x="0" y="460" width="${W}" height="${H}" fill="#e6edf6"/>`+Array.from({length:60},()=>`<circle cx="${f(R()*W)}" cy="${f(R()*460)}" r="${f(1+R()*2)}" fill="#fff" opacity=".8"/>`).join('')+figure(175,500,160,'#0a0f1c',{hood:1,staff:1})+`<circle cx="226" cy="410" r="40" fill="${url('glow')}"/><rect x="218" y="398" width="16" height="22" rx="3" fill="#ffd27a" stroke="#0a0f1c" stroke-width="2"/>`;break;
  case 10:{s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+stars(R,80,10,560);const cx=175,cy=270,r=120;s+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${g}" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${r-18}" fill="none" stroke="${g}" stroke-width="1.5"/>`;const sym=['ᛃ','❄','✦','☘','✿','☀','❦','☾'];for(let k=0;k<8;k++){const a=k*Math.PI/4-Math.PI/2;s+=`<path d="M${cx} ${cy} L${f(cx+Math.cos(a)*r)} ${f(cy+Math.sin(a)*r)}" stroke="${g}" stroke-width="2"/><circle cx="${f(cx+Math.cos(a)*(r+2))}" cy="${f(cy+Math.sin(a)*(r+2))}" r="15" fill="#241a40" stroke="${g}" stroke-width="2"/><text x="${f(cx+Math.cos(a)*(r+2))}" y="${f(cy+Math.sin(a)*(r+2)+6)}" text-anchor="middle" font-size="16" fill="${g}">${sym[k]}</text>`}s+=sun(cx-22,cy,22,'#ffd66b',false)+moon(cx+22,cy,20,'#eee6d0',1)+hill(R,470,10,'#1d1736',2);break}
  case 11:sky=['#1a2a2a','#5a7a6a'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+stars(R,30,10,200)+tree(175,520,520,'#0e1a16',R,'pine')+`<path d="M85 180 L265 180" stroke="#0e1a16" stroke-width="10" stroke-linecap="round"/><path d="M95 180 L95 260 M255 180 L255 260" stroke="${g}" stroke-width="1.5"/><path d="M70 260 Q95 280 120 260Z M230 260 Q255 280 280 260Z" fill="${g}"/><path d="M95 252 q-6 -26 4 -40 q4 22 -4 40Z" fill="#fff"/>`+stone(255,258,30,26,'#8a8a8a')+hill(R,520,8,'#0e1a16',2);break;
  case 12:{const c='#d9cdee';s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+stars(R,70,10,560)
   +`<path d="M14 ${H} L14 60 Q30 40 60 40 L60 ${H}Z" fill="#2a2244"/><path d="M40 96 Q175 80 336 104 L336 122 Q175 100 40 116Z" fill="#2a2244"/>`
   +Array.from({length:9},(_,k)=>`<ellipse cx="${f(80+k*30)}" cy="${f(86+(k%2)*8)}" rx="12" ry="6" fill="#3d5a3a"/>`).join('')
   +`<path d="M175 108 L175 150" stroke="#cbb27a" stroke-width="3"/>`
   +`<g fill="${c}" stroke="${c}" stroke-linecap="round" stroke-linejoin="round"><path d="M175 150 L175 236" stroke-width="16"/><path d="M175 162 L208 198 L177 214" fill="none" stroke-width="14"/>`
   +`<path d="M156 232 L194 232 L200 330 L150 330Z"/><path d="M155 300 L128 270 L150 248 M195 300 L222 270 L200 248" fill="none" stroke-width="11"/><circle cx="175" cy="352" r="20"/></g>`
   +`<circle cx="175" cy="352" r="52" fill="${url('glow')}"/><circle cx="175" cy="352" r="30" fill="none" stroke="${g}" stroke-width="2.5"/>`
   +['ᚨ','ᛟ','ᚱ','ᛉ','ᛞ'].map((r,k)=>`<text x="${90+k*42}" y="${470+(k%2)*22}" font-size="28" text-anchor="middle" fill="${g}" font-family="serif">${r}</text>`).join('')
   +hill(R,520,8,'#1d1736',2);break;}
  case 13:sky=['#2a1424','#e07a3a'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+sun(175,360,50,'#ff9a4a',false)+hill(R,400,10,'#3a1a22',2)+`<path d="M120 470 L120 340 L230 340 L230 470 L210 470 L210 360 L140 360 L140 470Z" fill="#1a0c14"/><rect x="108" y="326" width="134" height="18" rx="3" fill="#1a0c14"/>`+tree(60,480,220,'#1a0c14',R,'bare')+raven(240,326,1.1,'#0a0408')+Array.from({length:14},()=>`<ellipse cx="${f(R()*W)}" cy="${f(100+R()*380)}" rx="5" ry="3" fill="#c2552a" transform="rotate(${f(R()*180)})"/>`).join('')+`<rect x="0" y="470" width="${W}" height="${H}" fill="#1a0c14"/>`;break;
  case 14:s=L({nStars:50,moon:[270,100,20,'#f4ecd4',-1]})+fire(175,470,1.6)+cauldron(175,440,1.4,'#0b0818')+Array.from({length:5},(_,k)=>`<path d="M${150+k*12} 370 q-12 -30 6 -60 q14 -30 -4 -60" stroke="#e8e2f2" stroke-opacity=".35" stroke-width="5" fill="none"/>`).join('')+figure(270,470,140,'#0b0818',{hood:1,staff:1});break;
  case 15:sky=['#0a0808','#3a1420'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+`<circle cx="140" cy="150" r="4" fill="#ff5a3a"/><circle cx="160" cy="150" r="4" fill="#ff5a3a"/><circle cx="230" cy="210" r="3" fill="#ff5a3a"/><circle cx="244" cy="210" r="3" fill="#ff5a3a"/>`+figure(175,470,170,'#1a0a10',{})+Array.from({length:9},(_,k)=>`<path d="M${20+k*38} 560 C${f(60+R()*240)} ${f(420+R()*60)} ${f(40+R()*270)} ${f(330+R()*80)} ${f(80+R()*190)} ${f(300+R()*60)}" stroke="#7a2a2a" stroke-width="5" fill="none"/>`).join('')+Array.from({length:40},()=>{const x=40+R()*270,y=300+R()*240;return `<path d="M${f(x)} ${f(y)} l4 -6 l2 7Z" fill="#8a3030"/>`}).join('');break;
  case 16:sky=['#0b0a14','#3a3550'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+`<path d="M40 60 q50 -30 100 -10 q40 -40 100 -10 q60 0 70 40Z" fill="#1a1828"/><path d="M200 20 L160 140 L200 140 L150 270" stroke="#fff6c2" stroke-width="6" fill="none" stroke-linejoin="bevel"/><path d="M200 20 L160 140 L200 140 L150 270" stroke="#ffe36a" stroke-width="2" fill="none"/>`+tree(170,480,300,'#120e18',R,'bare')+fire(150,300,1.2)+fire(200,320,.9)+`<path d="M150 480 L162 280 L180 300 L192 480Z" fill="#120e18"/>`+Array.from({length:40},()=>`<path d="M${f(R()*W)} ${f(R()*470)} l-6 14" stroke="#9ab" stroke-opacity=".5" stroke-width="1.4"/>`).join('')+hill(R,470,10,'#0a0810',2);break;
  case 17:sky=['#0a1028','#2a3a6a'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+stars(R,90,10,330)+`<path d="${starPath(175,120,46,14,8)}" fill="#fff3c4"/><circle cx="175" cy="120" r="70" fill="${url('glow')}"/>`+[[70,70],[280,80],[60,220],[290,230],[120,190],[230,180],[175,260]].map(([x,y])=>`<path d="${starPath(x,y,9,3,8)}" fill="#fff3c4"/>`).join('')+hill(R,380,10,'#1a2448',2)+water(420,'#16234a',R)+figure(175,430,120,'#0a0f22',{})+`<path d="M200 360 q24 10 30 70" stroke="#bcd4ff" stroke-width="3" fill="none"/>`;break;
  case 18:s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+stars(R,60,10,300)+moon(175,140,60)+hill(R,340,14,'#2a2148',2)+stone(50,440,40,130,'#1d1736')+stone(300,440,40,130,'#1d1736')+`<path d="M175 600 Q140 520 190 470 Q230 420 175 360" stroke="#e8e0f0" stroke-opacity=".35" stroke-width="16" fill="none"/>`+wolf(110,470,1.2,'#0b0818')+wolf(240,470,1.2,'#0b0818',true)+mist(380,.2)+mist(470,.18)+water(520,'#140f2a',R);break;
  case 19:sky=['#6ab0e6','#ffe6a0'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+sun(175,170,70,'#ffcf3a')+hill(R,400,12,'#8ab44a',2)+[30,90,260,320].map((x,k)=>sunflower(x,520,150+(k%2)*30)).join('')+horse(175,500,1.1,'#ffffff')+figure(175,452,90,'#e86a2a',{arms:'up'})+`<rect x="0" y="500" width="${W}" height="${H}" fill="#6a9a3a"/>`;break;
  case 20:sky=['#2a3a6a','#f6c08a'];s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+sun(175,420,60,'#ffe0a0',false)+hill(R,420,14,'#4a3a5a',2)+`<path d="M60 600 Q175 380 290 600Z" fill="#241a30"/>`+figure(175,470,130,'#120c1c',{})+`<path d="M190 370 Q230 340 250 300 L262 306 Q246 352 196 384Z" fill="#e9c45a"/>`+Array.from({length:12},()=>bird(f(60+R()*240),f(80+R()*200),f(6+R()*8),'#241a30')).join('');break;
  case 21:s=`<rect width="${W}" height="${H}" fill="${url('sky')}"/>`+stars(R,90,10,560)+`<circle cx="175" cy="270" r="150" fill="none" stroke="${g}" stroke-width="3" stroke-dasharray="2 8"/>`+tree(175,430,360,'#2e4a2a',R)+`<path d="M175 430 Q120 470 60 470 M175 430 Q140 490 110 520 M175 430 Q210 490 240 520 M175 430 Q230 470 290 470" stroke="#2e4a2a" stroke-width="8" fill="none" stroke-linecap="round"/>`+runestone(60,80,1,PAL.Pentacles.item,'#222',3)+blade(290,84,.9,'#e6ecf2','#222')+stave(60,470,.9,'#e0a868','#222')+chalice(290,470,1.1,'#e2b955','#222');break;
  }
  return {s,sky};
}
function starPath(cx,cy,r,ri,n){let d='';for(let i=0;i<n*2;i++){const a=Math.PI/2+i*Math.PI/n,rr=i%2?ri:r;d+=(i?'L':'M')+f(cx+rr*Math.cos(a))+' '+f(cy-rr*Math.sin(a))}return d+'Z'}

/* ---------- courts ---------- */
function court(suit,k,R){
  const P=PAL[suit];let s=landscape(P,R,{moon:suit==='Cups'?[270,110,24]:null,sun:suit==='Wands'?[260,300,40,'#ffb24a',false]:suit==='Swords'?[260,150,30,'#fff2d0',false]:null,stars:suit==='Cups'||suit==='Pentacles'});
  const ink=P.ink;
  if(k===0){s+=figure(175,500,140,ink,{})+item(suit,175,300,2.2,2)+`<circle cx="175" cy="300" r="52" fill="${P.acc}" opacity=".12"/>`;}
  if(k===1){s+=horse(160,500,1.9,ink,false,true)+item(suit,270,250,1.9,4);}
  if(k===2){s+=`<path d="M100 500 L120 420 L230 420 L250 500Z" fill="${ink}" opacity=".6"/>`+figure(175,500,190,ink,{flowers:P.acc})+item(suit,250,330,1.8,6);}
  if(k===3){s+=stag(255,500,1.1,ink,true)+figure(150,500,200,ink,{antlers:1,staff:1})+item(suit,150,230,1.7,8);}
  return s;
}
/* ---------- pips ---------- */
function pip(suit,r,R){
  const P=PAL[suit],n=r+1;
  let s=landscape(P,R,{moon:r===8?[175,350,60]:suit==='Cups'?[270,90,20]:null,sun:suit==='Wands'?[60,330,34,'#ffb24a',false]:suit==='Swords'?[290,120,24,'#fff2d0',false]:suit==='Pentacles'?[60,290,26,'#ffd27a',false]:null,stars:suit!=='Swords',trees:r!==8});
  s+=vignette(r,P,R);
  const sc=r===0?3:n<=3?2:n<=6?1.6:1.32;
  s+=`<circle cx="175" cy="${r===0?215:210}" r="${r===0?110:0}" fill="${P.acc}" opacity=".12"/>`;
  PIPPOS[n].forEach(([x,y],k)=>{s+=item(suit,x,y,sc,k+r)});
  return s;
}

/* ---------- card frame ---------- */
function art(c){
  UID='p'+(c.major?'M'+c.n:c.suit[0]+c.r)+'_';
  const R=rng(hash(UID+'seed'));
  let inner,sky,title,num;
  if(c.major){const m=major(c.n,R);inner=m.s;sky=m.sky;title=MAJ[c.n][0];num=ROMAN[c.n]}
  else{const P=PAL[c.suit];sky=P.sky;inner=c.court?court(c.suit,c.r-10,R):pip(c.suit,c.r,R);title=name(c);num=c.court?'':(c.r===0?'A':String(c.r+1))}
  const fs=title.length>18?20:title.length>14?23:26;
  return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}">
<defs>${grad('sky',sky[0],sky[1])}${rgrad('glow','#ffe7a8','#ffe7a8')}<filter id="${UID}blur"><feGaussianBlur stdDeviation="10"/></filter><clipPath id="${UID}clip"><rect x="16" y="16" width="${W-32}" height="${H-98}" rx="10"/></clipPath></defs>
<rect width="${W}" height="${H}" fill="#efe4c8"/><rect x="5" y="5" width="${W-10}" height="${H-10}" rx="14" fill="none" stroke="#8a6a2a" stroke-width="2"/>
<g clip-path="url(#${UID}clip)">${inner}</g>
<rect x="16" y="16" width="${W-32}" height="${H-98}" rx="10" fill="none" stroke="#3a2a14" stroke-width="2.5"/>
${num?`<circle cx="175" cy="38" r="21" fill="#efe4c8" stroke="#3a2a14" stroke-width="2"/><text x="175" y="46" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-weight="700" font-size="${num.length>3?13:num.length>2?16:20}" fill="#3a2a14">${num}</text>`:''}
<text x="175" y="${H-44}" text-anchor="middle" font-family="Cinzel,Georgia,serif" font-weight="700" font-size="${fs}" fill="#2a1e10">${title}</text>
<path d="M95 ${H-28} H255" stroke="#8a6a2a" stroke-width="1.5"/><circle cx="175" cy="${H-28}" r="3" fill="#8a6a2a"/></svg>`;
}
function name(c){
  if(c.major) return MAJ[c.n][0];
  const sn=SUITN[c.suit];
  return c.court?`${COURTN[c.r-10]} of ${sn}`:`${PIPN[c.r]} of ${sn}`;
}
window.PAGAN={art,name,SUITN,COURTN,MAJ,suitName:s=>SUITN[s],hook:n=>MAJ[n][1]};
})();

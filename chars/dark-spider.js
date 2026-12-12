/* 黑怪蛛 Dark Spider（Charlie 原画：character-design/dark-spider/）坐标用原画像素写（300dpi 裁图，1805 宽），统一换算。
 * 比例按原画量过：中间是一个灰黑色的圆脑袋（两只红眼睛，龇着一口方格牙），头顶是一个尖尖的黑色兜帽；
 *   兜帽外面披着一件人字形的大斗篷：两条青绿色的宽带从顶上分开，一直斜到两边地面，带子外面是紫色的斗篷，边缘一整排紫色尖刺；
 *   斗篷尖顶上是一个紫色的托，托着一个黄色的大脑（上面有深色的沟回），两边各有一片橙色带纹路的叶状翼；
 *   脑袋下面伸出八条细细的黑腿，每条腿末端是一个小圆球；
 *   斗篷两端各接着一条很长的红色手臂，弯弯曲曲往上举，上面长着紫色的刺，顶端是一只带锯齿的大钳子。
 *   （原画里旁边那把白色的剑只是用来比大小的，不是它的武器。）
 * Charlie 的回答：腿下面的剑和魔杖符号是「魔法攻击力」，写的是 ∞；每只黑怪蛛只有一张网：它从一个士兵身边走过去，把网丢在这个士兵身上，
 *   这个士兵 5 到 8 秒不能动（游戏里取 6 秒）。
 * 质感：斗篷是蜡笔涂的布，手臂像带刺的藤，脑袋是炭笔的灰黑，腿是细硬的黑线。
 */
(function(){
const { f1, rng, kf, organic, ring, texFilter, ao, scratches } = window.CharSprites;
const OUT='#2a2030';
const T=([x,y])=>[f1((x-880)*0.2), f1((y-1110)*0.2+150)];
const TP=pts=>pts.map(T);
const box=pts=>{ const q=TP(pts), xs=q.map(p=>p[0]), ys=q.map(p=>p[1]); return [Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)]; };
// 沿一条折线取点和法线
function along(pts,n){ const seg=[], out=[]; let L=0; for(let i=0;i<pts.length-1;i++){ const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]); seg.push(l); L+=l; }
  for(let k=0;k<n;k++){ let d=(k+0.5)/n*L, i=0; while(i<seg.length-1 && d>seg[i]){ d-=seg[i]; i++; }
    const a=pts[i], b=pts[i+1], t=d/seg[i], dx=(b[0]-a[0])/seg[i], dy=(b[1]-a[1])/seg[i]; out.push([a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, -dy, dx, dx, dy]); }
  return out; }
// 一条带刺的红手臂：中心线 + 粗细，两边长紫刺；末端一只锯齿钳子
function arm(P,id,line,wid,seed,claw,side){ const R=rng(seed), L=[], Rr=[]; const n=line.length;
  for(let i=0;i<n;i++){ const a=line[Math.max(0,i-1)], b=line[Math.min(n-1,i+1)], dx=b[0]-a[0], dy=b[1]-a[1], l=Math.hypot(dx,dy)||1, w=wid*(0.75+0.25*Math.sin(i*1.7+seed));
    L.push([line[i][0]-dy/l*w, line[i][1]+dx/l*w]); Rr.push([line[i][0]+dy/l*w, line[i][1]-dx/l*w]); }
  const poly=[...L,...Rr.reverse()], d=organic(TP(poly),0.8,seed,{sub:2}), [x,y,w,h]=box(poly);
  let th=''; along(line,9).forEach(([px,py,nx,ny,tx,ty],k)=>{ const s=(k%2?1:-1), len=50+R()*24, bx=px+nx*s*wid*0.8, by=py+ny*s*wid*0.8;
    th+=`<path d="M${T([bx-tx*15,by-ty*15])}Q${T([bx+nx*s*len*0.5-tx*4,by+ny*s*len*0.5-ty*4])} ${T([bx+nx*s*len+tx*16,by+ny*s*len+ty*16])}Q${T([bx+nx*s*len*0.4+tx*12,by+ny*s*len*0.4+ty*12])} ${T([bx+tx*15,by+ty*15])}Z" fill="#9a3fc8" stroke="#5a1f80" stroke-width=".7" stroke-linejoin="round"/>`; });
  // 钳子：两片弯弯的颚，内侧一排锯齿
  const jaw=(pts,seed2,teeth)=>{ let t=''; teeth.forEach(([x0,y0,x1,y1])=>{ t+=`M${T([x0-10,y0])}L${T([x1,y1])}L${T([x0+10,y0])}Z`; });
    return `<path d="${organic(TP(pts),0.7,seed2,{sub:2})}" fill="url(#${P}-red)" stroke="#8a1a24" stroke-width="1.2"/><path d="${t}" fill="#fbeeee" stroke="#8a1a24" stroke-width=".6" stroke-linejoin="round"/>`; };
  return `<g id="${P}-${id}"><clipPath id="${P}-${id}c"><path d="${d}"/></clipPath>${th}
    <path d="${d}" fill="url(#${P}-red)" stroke="#8a1a24" stroke-width="1.4"/>
    <g clip-path="url(#${P}-${id}c)">${scratches(seed+3,x,y,w,h,Math.round(w*h/18),8,'#ff9a9a',1,0.45,-1.2)}${scratches(seed+4,x,y,w,h,Math.round(w*h/30),7,'#a81824',0.9,0.4,-1.2)}</g>
    <g id="${P}-${id}claw">${jaw(claw.up,seed+5,claw.upT)}${jaw(claw.lo,seed+6,claw.loT)}</g></g>`; }
function markup(P){
  // 斗篷：左右两片，从尖顶 (836,300) 斜到两边
  const CL=[[836,300],[760,420],[680,560],[590,700],[480,830],[360,930],[262,986],[300,940],[380,860],[470,760],[560,640],[640,520],[720,400],[790,320]];
  const CR=[[836,300],[900,400],[980,520],[1080,640],[1200,740],[1340,820],[1480,862],[1580,876],[1560,900],[1440,890],[1300,850],[1160,780],[1040,690],[950,590],[880,480],[850,390]];
  // 紫色斗篷在青绿带子的外侧（上面），外缘再长一排尖刺
  const outL=[[790,372],[730,420],[650,560],[560,700],[450,830],[340,926],[262,986]], outR=[[880,372],[930,400],[1010,520],[1100,636],[1210,736],[1344,816],[1480,860],[1580,876]];
  const off=(line,dx,dy)=>line.map(([x,y],i)=>{ const k=Math.min(1,0.25+i/(line.length-1)*1.6); return [x+dx*k,y+dy*k]; });
  const edgeL=off(outL,-44,-34), edgeR=off(outR,38,-42);
  const purL=[...outL,...edgeL.slice().reverse()], purR=[...outR,...edgeR.slice().reverse()];
  // 紫色尖刺：沿斗篷外缘
  const fringe=(line,side,seed)=>{ const R=rng(seed); let d=''; along(line,17).forEach(([px,py,nx,ny,tx,ty])=>{ const h=44+R()*26; d+=`M${T([px-tx*26,py-ty*26])}L${T([px+nx*side*h-tx*6,py+ny*side*h-ty*6])}L${T([px+tx*26,py+ty*26])}Z`; });
    return `<path d="${d}" fill="#9a3fc8" stroke="#5a1f80" stroke-width=".8" stroke-linejoin="round"/>`; };
  const band=(pts,seed)=>{ const d=organic(TP(pts),0.8,seed,{sub:2}), [x,y,w,h]=box(pts);
    return `<clipPath id="${P}-b${seed}"><path d="${d}"/></clipPath><path d="${d}" fill="url(#${P}-teal)" stroke="#156a70" stroke-width="1.2"/>
      <g clip-path="url(#${P}-b${seed})">${scratches(seed+1,x,y,w,h,150,9,'#9af0ee',1,0.45,seed%2?0.9:-0.9)}${scratches(seed+2,x,y,w,h,80,8,'#0f6a70',0.9,0.35,seed%2?0.9:-0.9)}</g>`; };
  const pur=(pts,seed)=>{ const d=organic(TP(pts),0.8,seed,{sub:2}), [x,y,w,h]=box(pts);
    return `<clipPath id="${P}-p${seed}"><path d="${d}"/></clipPath><path d="${d}" fill="#9a3fc8" stroke="#5a1f80" stroke-width="1"/>
      <g clip-path="url(#${P}-p${seed})">${scratches(seed+1,x,y,w,h,120,8,'#d08af0',1,0.4,0.8)}</g>`; };
  // 八条腿：从脑袋下面出来，末端一个小圆球
  const LEGS=[[[790,770],[650,880],[552,1046]],[[810,780],[700,920],[612,1088]],[[830,786],[750,940],[682,1100]],[[856,790],[800,950],[742,1104]],
              [[900,790],[960,950],[1022,1102]],[[930,786],[1040,930],[1130,1082]],[[950,778],[1100,900],[1196,1022]],[[966,766],[1140,840],[1226,916]]];
  const legs=LEGS.map((l,i)=>`<g id="${P}-leg${i}"><path d="M${T(l[0])}Q${T(l[1])} ${T(l[2])}" stroke="#1c1c20" stroke-width="${i%2?2.4:2.9}" fill="none" stroke-linecap="round"/>
    <circle cx="${T(l[2])[0]}" cy="${T(l[2])[1]}" r="3" fill="#77777c" stroke="#1c1c20" stroke-width="1.1"/></g>`).join('');
  const hood=organic(TP([[836,330],[870,420],[930,520],[1000,600],[1010,700],[960,772],[870,790],[780,772],[736,700],[744,600],[790,500],[820,410]]),0.8,2301,{sub:2});
  const face=organic(TP([[760,600],[800,560],[870,548],[950,566],[996,620],[1004,690],[970,750],[900,774],[820,768],[764,726],[744,660]]),0.8,2302,{sub:2});
  const fb=box([[744,548],[1004,774]]);
  const mouth=organic(TP([[822,668],[850,648],[900,640],[940,656],[944,690],[920,712],[870,720],[830,706]]),0.5,2303);
  const eye=(c,seed)=>{ const [u,v]=T(c); return `<path d="${organic(ring(u,v,3.6,3,8),0.4,seed)}" fill="#e8283a" stroke="#5a0c14" stroke-width=".9"/><circle cx="${f1(u-0.8)}" cy="${f1(v-0.8)}" r=".9" fill="#ffc0c0"/>`; };
  // 头顶：紫色的托 + 黄色大脑 + 两片橙色叶状翼
  const cup=organic(TP([[712,196],[760,180],[790,250],[830,272],[872,262],[900,196],[950,190],[962,250],[930,300],[870,326],[800,326],[740,300],[710,250]]),0.7,2304,{sub:2});
  const brain=organic(TP([[826,92],[870,120],[892,180],[880,240],[832,270],[786,244],[770,180],[790,124]]),0.7,2305,{sub:2});
  const wingL=organic(TP([[712,220],[660,152],[600,140],[568,176],[590,232],[650,268],[700,272]]),0.7,2306,{sub:2});
  const wingR=organic(TP([[946,216],[980,150],[1030,132],[1052,166],[1040,222],[1000,256],[956,262]]),0.7,2307,{sub:2});
  const armLine=[[272,972],[236,880],[226,760],[262,650],[330,540],[338,430],[290,330],[282,240]];
  const armLineR=[[1566,872],[1640,760],[1620,640],[1520,540],[1400,470],[1290,400],[1256,300],[1290,200]];
  const clawL={ up:[[262,250],[250,160],[300,70],[330,62],[322,120],[330,180],[312,250]], upT:[[322,110,356,128],[326,160,360,176]],
                lo:[[290,262],[330,200],[400,120],[440,90],[430,150],[396,210],[340,262]], loT:[[380,150,352,128],[352,196,330,168]] };
  const clawR={ up:[[1272,210],[1290,120],[1360,56],[1460,44],[1520,70],[1450,84],[1380,120],[1330,200]], upT:[[1400,108,1416,146],[1460,82,1474,120]],
                lo:[[1300,214],[1380,176],[1470,150],[1520,170],[1524,110],[1500,196],[1420,226],[1340,236]], loT:[[1420,160,1408,128],[1476,156,1468,124]] };
  return `
<defs>
  ${texFilter(P+'-tex',{rough:1.8,warpF:0.045,grain:0.16,grainF:0.36,rim:0.42,seed:231})}
  <linearGradient id="${P}-red" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ff6a6a"/><stop offset=".5" stop-color="#f0404c"/><stop offset="1" stop-color="#c8202e"/></linearGradient>
  <linearGradient id="${P}-teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fd6d4"/><stop offset="1" stop-color="#1c9ea4"/></linearGradient>
  <radialGradient id="${P}-face" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#c9c9cc"/><stop offset=".7" stop-color="#8e8e92"/><stop offset="1" stop-color="#56565a"/></radialGradient>
  <radialGradient id="${P}-brain" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fff27a"/><stop offset="1" stop-color="#e0c41a"/></radialGradient>
  <radialGradient id="${P}-org" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#ffb070"/><stop offset="1" stop-color="#e2702a"/></radialGradient>
  <clipPath id="${P}-fc"><path d="${face}"/></clipPath><clipPath id="${P}-mc"><path d="${mouth}"/></clipPath>
</defs>
<g id="${P}-flip">
<ellipse id="${P}-shadow" cx="0" cy="152" rx="120" ry="7" fill="rgba(0,0,0,.22)"/>
<g id="${P}-root" filter="url(#${P}-tex)"><g id="${P}-bob">
  ${arm(P,'armL',armLine,34,2310,clawL)}
  ${arm(P,'armR',armLineR,36,2320,clawR)}
  <g id="${P}-legs">${legs}<path d="${organic(ring(...T([880,790]),22,9,10),0.8,2308)}" fill="#1a1a1e"/></g>
  <g id="${P}-cloak">
    ${fringe(edgeL,1,2330)}${fringe(edgeR,-1,2331)}
    ${pur(purL,2332)}${pur(purR,2334)}
    <path d="${hood}" fill="#1a1a1e" stroke="#000" stroke-width="1.2"/>
    ${scratches(2336,T([744,0])[0],T([0,330])[1],52,90,50,7,'#55555c',0.8,0.5,1.5)}
    <g id="${P}-face"><path d="${face}" fill="url(#${P}-face)" stroke="#2a2a2e" stroke-width="1.4"/>
      <g clip-path="url(#${P}-fc)">${scratches(2337,fb[0],fb[1],fb[2],fb[3],90,6,'#3a3a3e',0.8,0.45)}${ao(P+'-tex',`M${T([760,600])}Q${T([870,540])} ${T([996,610])}`,9,0.45)}</g>
      ${eye([832,592],2340)}${eye([892,588],2341)}
      <path d="M${T([812,574])}L${T([846,584])} M${T([912,572])}L${T([880,580])}" stroke="#1c1c20" stroke-width="1.3" stroke-linecap="round"/>
      <g id="${P}-mouth"><path d="${mouth}" fill="#fbfbf6" stroke="#2a2a2e" stroke-width="1.2"/>
        <g clip-path="url(#${P}-mc)"><path d="M${T([824,682])}Q${T([880,672])} ${T([944,676])} M${T([850,646])}L${T([852,716])} M${T([876,640])}L${T([878,720])} M${T([902,640])}L${T([904,718])} M${T([926,648])}L${T([926,712])}" stroke="#2a2a2e" stroke-width="1" fill="none"/></g></g>
    </g>
    ${band(CL,2350)}${band(CR,2353)}
    <g id="${P}-top">
      <path d="${wingL}" fill="url(#${P}-org)" stroke="#8a4416" stroke-width="1.1"/><path d="${wingR}" fill="url(#${P}-org)" stroke="#8a4416" stroke-width="1.1"/>
      <path d="M${T([700,256])}Q${T([640,220])} ${T([590,170])} M${T([650,222])}l-6,-9 M${T([632,208])}l4,9 M${T([616,192])}l-8,-3 M${T([956,250])}Q${T([1000,214])} ${T([1034,160])} M${T([992,218])}l8,-7 M${T([1010,196])}l-9,-4 M${T([1022,178])}l7,5" stroke="#7a3410" stroke-width=".9" fill="none" stroke-linecap="round"/>
      <path d="${cup}" fill="#9a3fc8" stroke="#5a1f80" stroke-width="1.2"/>
      ${scratches(2356,T([712,0])[0],T([0,186])[1],50,28,60,6,'#d08af0',0.9,0.4,0.6)}
      <path d="${brain}" fill="url(#${P}-brain)" stroke="#7a6a10" stroke-width="1.2"/>
      <path d="M${T([826,100])}Q${T([816,150])} ${T([832,190])}T${T([826,262])} M${T([800,140])}q4,3 2,7 q5,2 2,7 M${T([860,138])}q-5,3 -1,7 q-4,3 0,7 M${T([790,200])}q6,-2 8,3 q5,-1 6,4 M${T([872,196])}q-6,0 -7,5 q-5,0 -5,5 M${T([808,236])}q5,-4 9,0 M${T([850,232])}q5,-3 9,1"
        stroke="#4a4010" stroke-width="1" fill="none" stroke-linecap="round"/>
    </g>
  </g>
</g></g>
<g id="${P}-web" opacity="0"><g transform="translate(${T([520,1040])})">
  <path d="M0,-16 L0,16 M-16,0 L16,0 M-11,-11 L11,11 M-11,11 L11,-11" stroke="#f4f4f8" stroke-width="1"/>
  <path d="M0,-6 L4.2,-4.2 L6,0 L4.2,4.2 L0,6 L-4.2,4.2 L-6,0 L-4.2,-4.2Z M0,-12 L8.5,-8.5 L12,0 L8.5,8.5 L0,12 L-8.5,8.5 L-12,0 L-8.5,-8.5Z" stroke="#f4f4f8" stroke-width=".9" fill="rgba(255,255,255,.18)"/></g></g>
</g>`;
}
function bind(svg,P){ const q=id=>svg.querySelector('#'+P+'-'+id), el={};
  for(const k of ['root','bob','flip','armL','armR','armLclaw','armRclaw','cloak','face','mouth','top','legs','web','shadow']) el[k]=q(k);
  el.leg=[...Array(8)].map((_,i)=>q('leg'+i)); return el; }
const BASE={bobY:0,rot:0,aL:0,aR:0,cL:0,cR:0,legs:-1,top:0,mouth:1,web:0,webS:0.3,sy:1,dY:0,alpha:1,flash:0};
// 攻击：两只钳子从上面砸下来（魔法攻击 ∞，但是慢）
const ATTACK=[[0,{}],[0.35,{aL:-14,aR:14,bobY:-6,mouth:1.5,cL:16,cR:16}],[0.5,{aL:34,aR:-34,bobY:5,mouth:0.6,cL:-8,cR:-8,rot:0}],[0.7,{aL:18,aR:-18}],[1,{}]];
// 吐网：往前丢一张网
const WEB=[[0,{}],[0.3,{bobY:-5,mouth:1.7}],[0.45,{bobY:3,mouth:1.2,web:1,webS:0.3}],[0.8,{web:1,webS:1.25}],[1,{web:0,webS:1.4}]];
const DIE=[[0,{}],[0.15,{flash:1,bobY:-5}],[0.5,{sy:0.6,aL:-40,aR:40,top:20,alpha:0.95}],[0.8,{sy:0.3,aL:-70,aR:70,top:60,alpha:0.6}],[1,{sy:0.15,aL:-80,aR:80,top:80,alpha:0}]];
function pose(anim,p){ const o={...BASE}, w=p*Math.PI*2;
  if(anim==='idle'){ o.bobY=Math.sin(w)*1.6; o.aL=Math.sin(w)*3; o.aR=-Math.sin(w)*3; o.cL=Math.sin(w*2)*5; o.cR=-Math.sin(w*2)*5; o.top=Math.sin(w)*1; }
  else if(anim==='walk'){ o.legs=p; o.bobY=-Math.abs(Math.sin(w*2))*2; o.rot=Math.sin(w)*1.5; o.aL=Math.sin(w)*6; o.aR=Math.sin(w)*6; o.cL=Math.sin(w*2)*6; o.cR=Math.sin(w*2+1)*6; }
  else if(anim==='attack') return kf(BASE,ATTACK,p);
  else if(anim==='web') return kf(BASE,WEB,p);
  else if(anim==='die') return kf(BASE,DIE,p);
  return o; }
function hit(o,k){ o.flash=k; o.bobY+=2*k; o.aL-=6*k; o.aR+=6*k; }
function apply(el,o){ const S=(e,v)=>e.setAttribute('transform',v);
  S(el.root,`translate(0,${f1(o.dY)}) translate(0,150) scale(1,${o.sy.toFixed(3)}) translate(0,-150)`); el.root.setAttribute('opacity',o.alpha.toFixed(3));
  S(el.bob,`translate(0,${f1(o.bobY)}) rotate(${f1(o.rot)} 0 150)`);
  S(el.armL,`rotate(${f1(o.aL)} ${T([272,972])})`); S(el.armR,`rotate(${f1(o.aR)} ${T([1566,872])})`);
  S(el.armLclaw,`rotate(${f1(o.cL)} ${T([290,250])})`); S(el.armRclaw,`rotate(${f1(o.cR)} ${T([1290,210])})`);
  S(el.top,`translate(0,${f1(-o.top)})`);
  const m=T([884,680]); S(el.mouth,`translate(${m}) scale(1,${o.mouth.toFixed(2)}) translate(${-m[0]},${-m[1]})`);
  el.leg.forEach((l,i)=>{ const ph = o.legs<0 ? 0 : Math.sin((o.legs+(i%2?0.5:0)+i*0.06)*Math.PI*2); S(l,`rotate(${f1(ph*9)} ${T([880,780])}) translate(0,${f1(-Math.max(0,ph)*2.4)})`); });
  el.web.setAttribute('opacity',o.web.toFixed(2)); const wc=T([520,1040]); S(el.web,`translate(${wc}) scale(${o.webS.toFixed(2)}) translate(${-wc[0]},${-wc[1]})`);
  el.shadow.setAttribute('opacity',o.alpha.toFixed(2)); }
window.CHARS.darkSpider={ name:'黑怪蛛', nameEn:'Dark Spider', source:'dark-spider/concept-source/page05c.jpg',
  viewBox:[-150,-70,310,235], foot:[0,152], center:[0,40], top:-60, flipX:0, gameH:54,
  anims:{ idle:{dur:2.6,frames:16}, walk:{dur:0.7,frames:12}, attack:{dur:1.6,frames:16}, web:{dur:0.9,frames:12}, die:{dur:1.4,frames:18,loop:false,hold:0.4}, hit:{dur:0.3,overlay:true} },
  markup, bind, pose, hit, apply };
})();

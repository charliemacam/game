/* 混沌小丑 Clown of Darkness（Charlie 原画：character-design/clown-of-darkness/）坐标用原画像素写（300dpi 裁图，1792 宽），统一换算。
 * 比例按原画量过：身体是一个巨大的红色圆球，占了整个角色的大半。球的左半边是红色，上面有几道更深的暗红色弯条纹；
 *   中间偏右是一块竖着的黄色；最右边是一条暗红色的弧形宽带，上面钉着一排灰色铆钉；球的正下方是一块蓝色的扇形（有几道褶）。
 *   球的正中间是第二张脸：黄色的小脸，头顶一排黑色尖刺，戴着一副眼镜（左镜片绿、右镜片蓝），红鼻头，嘴是黑白格子；
 *   左耳是红色的弯角，右耳是绿色的尖角，下巴两边还有黄色和蓝色的小尖。
 *   头在球的顶上：黑色的头发像两只尖耳朵，中间插一根红色羽毛；一只很大的绿色独眼；眼睛下面是黄色的脸和黑色的小鼻子；
 *   下半张脸是蓝色的，一张红嘴；两边是绿色的大耳罩。头后面伸出四个大尖角：左上蓝色、右上黄色、左边绿色、右边红色。
 *   左手：黑色的肩关节 + 蓝色的小臂，握着一把巨大的锤：前面是黄色的椭圆（上面有紫红色的裂纹），后面是橙色的椭圆，边上一圈黑刺。
 *   右手：黑色的肩关节 + 黄色的一节 + 蓝色的小臂，末端是一只灰色的大钩子。
 *   两条腿往两边叉开：左腿红色大腿（带蓝色的爪刺），黑色的箍，黄绿色的圆脚，蓝色的脚趾；
 *   右腿蓝色大腿（带红色的羽刺和红色的爪），黄色的圆球上有一道黑箍，绿色的圆脚，蓝色的脚趾。
 * Charlie 的回答：写着 very high 的是魔法攻击；它不是 Boss；和小丑怪有关系，但玩法上不一样。
 * 质感：全身都是蜡笔涂的色块（斜向笔触），色块之间留着铅笔线，球体有一点立体的明暗。
 */
(function(){
const { f1, rng, kf, organic, ring, texFilter, ao, scratches } = window.CharSprites;
const OUT='#3a3238';
const RED='#ee3340', DRED='#a81c2c', BLUE='#2ea8e0', YEL='#f6dc1e', GRN='#7ed02c', BLK='#222226', ORG='#f29a2e';
const HI={[RED]:'#ff8a8a',[DRED]:'#d85a66',[BLUE]:'#9adcf6',[YEL]:'#fff6a0',[GRN]:'#c6f48a',[BLK]:'#66666c',[ORG]:'#ffd08a','#b9b9bc':'#f0f0f0'};
const LO={[RED]:'#b81826',[DRED]:'#6a0c18',[BLUE]:'#1670a4',[YEL]:'#c8a40e',[GRN]:'#3f8f10',[BLK]:'#000',[ORG]:'#b8601a','#b9b9bc':'#77777a'};
const T=([x,y])=>[f1((x-930)*0.2), f1((y-1150)*0.2+150)];
const TP=pts=>pts.map(T);
const R0=(cx,cy,rx,ry,n,rot)=>ring(cx,cy,rx,ry,n||10,rot||0);
let UID=0;
// 一块蜡笔色块：手绘轮廓 + 同色系的亮暗笔触
function blob(P,pts,fill,seed,o){ o=o||{}; const q=TP(pts), d=organic(q,o.amp??0.8,seed,{sub:o.sub||2}), id=`${P}-q${UID++}`;
  const xs=q.map(p=>p[0]), ys=q.map(p=>p[1]), x=Math.min(...xs), y=Math.min(...ys), w=Math.max(...xs)-x, h=Math.max(...ys)-y, n=Math.max(6,Math.round(w*h/16));
  return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${fill}" stroke="${o.stroke||OUT}" stroke-width="${o.sw??1.3}" stroke-linejoin="round"/>
    <g clip-path="url(#${id})">${scratches(seed+1,x,y,w,h,n,8,HI[fill]||'#fff',1,0.42,o.ang??-1.1)}${scratches(seed+2,x,y,w,h,Math.round(n*0.6),7,LO[fill]||'#000',0.9,0.3,o.ang??-1.1)}${o.inner||''}</g>`; }
const tri=(a,b,c,fill,sw)=>`<path d="M${T(a)}L${T(b)}L${T(c)}Z" fill="${fill}" stroke="${OUT}" stroke-width="${sw||1}" stroke-linejoin="round"/>`;
function markup(P){ UID=0;
  /* ---------- 头后面的四个大尖角 ---------- */
  const collar=blob(P,[[578,108],[690,220],[772,318],[760,380],[700,400],[640,290]],BLUE,2401)
    +blob(P,[[1240,96],[1304,196],[1250,290],[1180,340],[1094,330],[1130,240]],YEL,2404)
    +blob(P,[[432,372],[520,352],[624,388],[640,430],[520,412]],GRN,2407)
    +blob(P,[[1214,312],[1300,282],[1432,292],[1384,332],[1310,398],[1224,384]],RED,2410);
  /* ---------- 左手：大锤 ---------- */
  let spk=''; [[62,420,48,352],[100,402,96,340],[136,396,140,336],[170,404,186,350],[36,520,-6,500],[26,600,-14,598],[34,690,-4,708],[70,792,56,850],[108,800,104,858],[146,796,156,850]]
    .forEach(([x,y,tx,ty])=>{ const dx=tx-x, dy=ty-y, l=Math.hypot(dx,dy), nx=-dy/l*17, ny=dx/l*17; spk+=tri([x-nx,y-ny],[tx,ty],[x+nx,y+ny],BLK,0.8); });
  const veins=`<path d="M${T([240,420])}l8,10 l-5,12 l11,9 l-3,14 l10,8 l-6,13 l9,10 M${T([262,470])}l14,-3 l8,9 l12,-2 M${T([268,520])}l-12,6 l-3,13 l-10,6 M${T([300,560])}l13,5 l5,12 l12,3 l4,13 M${T([290,640])}l-10,9 l3,13 l-9,10 l4,12 M${T([318,600])}l12,-6 l10,6 M${T([250,700])}l12,4 l6,12 l12,2 M${T([330,480])}l8,10 l-3,12 l9,9"
    stroke="#c832b4" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const mace=`<g id="${P}-mace">${spk}${blob(P,R0(118,600,98,205,12),ORG,2413)}${blob(P,R0(290,596,116,228,12),YEL,2416,{inner:veins})}</g>`;
  const armL=`<g id="${P}-armL">${mace}${blob(P,[[366,506],[430,468],[474,520],[470,640],[432,692],[382,664],[358,584]],BLUE,2419)}${blob(P,R0(482,492,82,54,10),BLK,2422,{ang:0.2})}</g>`;
  /* ---------- 右手：钩子 ---------- */
  const hook=`<path d="${organic(TP([[1636,470],[1650,400],[1700,346],[1766,340],[1792,400],[1786,500],[1756,520],[1760,440],[1730,400],[1694,424],[1676,490]]),0.6,2425,{sub:2})}" fill="url(#${P}-steel)" stroke="${OUT}" stroke-width="1.3"/>`;
  const armR=`<g id="${P}-armR">${hook}${blob(P,R0(1574,486,78,88,10),BLUE,2428)}${blob(P,R0(1462,606,66,58,10),YEL,2431)}${blob(P,R0(1424,524,78,56,10),BLK,2434,{ang:0.2})}</g>`;
  /* ---------- 腿 ---------- */
  const legL=`<g id="${P}-legL">
    ${tri([352,1096],[330,1180],[392,1130],BLUE)}${tri([380,1120],[372,1188],[430,1146],BLUE)}${tri([420,1136],[430,1186],[470,1150],BLUE)}
    ${blob(P,R0(456,1094,78,56,10),YEL,2437)}${blob(P,[[400,1060],[450,1040],[510,1050],[500,1082],[430,1090]],GRN,2440)}
    ${blob(P,R0(486,1030,44,30,9),BLK,2443,{ang:0.2})}
    ${tri([500,900],[440,880],[478,950],BLUE)}${tri([486,950],[436,950],[476,996],BLUE)}
    ${blob(P,[[520,850],[606,900],[570,1004],[494,1012],[468,940]],RED,2446)}</g>`;
  const legR=`<g id="${P}-legR">
    ${tri([1600,1052],[1690,1070],[1620,1100],BLUE)}${tri([1570,1090],[1672,1112],[1580,1124],BLUE)}
    ${blob(P,R0(1552,1032,92,72,10),GRN,2449)}
    ${blob(P,R0(1482,956,82,56,10),YEL,2452,{inner:`<path d="M${T([1440,930])}L${T([1540,1000])}" stroke="${BLK}" stroke-width="7"/>`})}
    ${tri([1296,880],[1322,1050],[1392,896],RED)}
    ${tri([1420,806],[1524,800],[1440,832],RED)}${tri([1430,830],[1520,838],[1440,856],RED)}
    ${blob(P,R0(1336,842,92,62,10),BLUE,2455)}</g>`;
  /* ---------- 身体：大红球 ---------- */
  const BALL=R0(945,650,422,356,16);
  const rivets=[[1190,360],[1246,410],[1292,470],[1318,540],[1320,610],[1298,680],[1256,740],[1204,790]].map(c=>`<circle cx="${T(c)[0]}" cy="${T(c)[1]}" r="1.6" fill="#b4b4b8" stroke="#44444a" stroke-width=".6"/>`).join('');
  const inner=`
    <path d="${organic(TP([[1006,320],[1150,322],[1176,560],[1170,800],[1010,770],[1000,540]]),0.8,2460,{sub:2})}" fill="${YEL}" stroke="${OUT}" stroke-width="1"/>
    <path d="${organic(TP([[1180,800],[1300,820],[1380,760],[1340,900],[1250,960],[1150,940]]),0.8,2461,{sub:2})}" fill="${YEL}" stroke="${OUT}" stroke-width="1"/>
    <path d="M${T([640,380])}Q${T([600,560])} ${T([720,660])}T${T([850,900])}" stroke="${DRED}" stroke-width="13" fill="none" stroke-linecap="round"/>
    <path d="M${T([560,520])}Q${T([560,720])} ${T([660,820])}T${T([800,990])}" stroke="${DRED}" stroke-width="10" fill="none" stroke-linecap="round"/>
    <path d="M${T([760,330])}Q${T([700,440])} ${T([760,540])}" stroke="${DRED}" stroke-width="9" fill="none" stroke-linecap="round"/>
    <path d="M${T([640,380])}Q${T([600,560])} ${T([720,660])}T${T([850,900])} M${T([560,520])}Q${T([560,720])} ${T([660,820])}T${T([800,990])}" stroke="#5a0c16" stroke-width=".8" fill="none" opacity=".5" stroke-dasharray="5 4"/>
    <path d="M${T([1140,300])}Q${T([1380,440])} ${T([1340,620])}T${T([1130,840])}" stroke="${DRED}" stroke-width="15" fill="none" stroke-linecap="round"/>
    <path d="M${T([1140,300])}Q${T([1380,440])} ${T([1340,620])}T${T([1130,840])}" stroke="${OUT}" stroke-width="17" fill="none" stroke-linecap="round" opacity=".18"/>
    <path d="M${T([1140,300])}Q${T([1380,440])} ${T([1340,620])}T${T([1130,840])}" stroke="${DRED}" stroke-width="14" fill="none" stroke-linecap="round"/>
    ${rivets}
    <path d="${organic(TP([[926,734],[1250,872],[1160,958],[1004,1004],[850,990]]),0.7,2462,{sub:2})}" fill="${BLUE}" stroke="${OUT}" stroke-width="1.2"/>
    <path d="M${T([926,734])}L${T([900,992])} M${T([926,734])}L${T([1004,1004])} M${T([926,734])}L${T([1100,984])} M${T([926,734])}L${T([1190,930])}" stroke="${OUT}" stroke-width="1" fill="none"/>
    ${scratches(2463,T([850,0])[0],T([0,734])[1],80,54,110,8,'#9adcf6',1,0.45,-1.1)}
    ${scratches(2464,T([1006,0])[0],T([0,320])[1],36,96,90,8,'#fff6a0',1,0.45,-1.1)}
    <path d="${organic(TP(R0(945,650,422,356,16)),0.9,2400,{sub:2})}" fill="url(#${P}-ballSh)"/>`;
  const ball=blob(P,BALL,RED,2400,{amp:0.9,sw:1.6,inner});
  /* ---------- 球中间的第二张脸 ---------- */
  let crown=''; [[850,530,838,430],[876,522,880,452],[902,518,912,420],[930,520,946,444],[956,526,980,430],[982,536,1000,470]].forEach(([x,y,tx,ty])=>{ crown+=tri([x-16,y+4],[tx,ty],[x+16,y+4],BLK,0.8); });
  const face2=`<g id="${P}-face2">
    ${blob(P,[[772,604],[800,580],[850,600],[846,640],[806,624],[780,640]],RED,2465)}
    ${tri([1000,596],[1066,572],[1010,636],GRN)}${tri([1006,676],[1056,760],[984,720],BLUE)}${tri([846,700],[816,792],[880,730],YEL)}
    ${crown}
    ${blob(P,R0(916,628,86,100,12),YEL,2468)}
    <path d="M${T([836,548])}Q${T([916,522])} ${T([996,548])}L${T([992,576])}Q${T([916,552])} ${T([840,578])}Z" fill="${BLK}" stroke="#000" stroke-width=".8"/>
    <path d="${organic(TP(R0(882,568,25,21,9)),0.4,2471)}" fill="${GRN}" stroke="${BLK}" stroke-width="1.6"/>
    <path d="${organic(TP(R0(946,568,27,23,9)),0.4,2472)}" fill="${BLUE}" stroke="${BLK}" stroke-width="1.6"/>
    <circle cx="${T([880,568])[0]}" cy="${T([880,568])[1]}" r="1.1" fill="${BLK}"/><circle cx="${T([946,568])[0]}" cy="${T([946,568])[1]}" r="1.1" fill="${BLK}"/>
    <circle cx="${T([926,626])[0]}" cy="${T([926,626])[1]}" r="2.3" fill="${RED}" stroke="${OUT}" stroke-width=".8"/>
    <g id="${P}-mouth2"><path d="${organic(TP([[874,668],[900,660],[950,668],[962,690],[940,712],[896,712],[876,696]]),0.4,2473)}" fill="#fbfbf6" stroke="${BLK}" stroke-width="1"/>
      <path d="M${T([880,672])}h5v4.4h-5Z M${T([904,690])}h5.4v4.4h-5.4Z M${T([930,670])}h5v4.4h-5Z M${T([930,694])}h4.4v3.6h-4.4Z M${T([880,694])}h4v3h-4Z" fill="${BLK}"/></g>
  </g>`;
  /* ---------- 头 ---------- */
  const head=`<g id="${P}-head">
    ${blob(P,R0(776,322,52,86,10),GRN,2474,{inner:`<path d="M${T([770,270])}q-6,8 0,15 q5,5 0,11" stroke="#2f7a10" stroke-width="1.1" fill="none"/>`})}
    ${blob(P,R0(1046,326,46,82,10),GRN,2477,{inner:`<path d="M${T([1050,276])}q6,8 0,15 q-5,5 0,11" stroke="#2f7a10" stroke-width="1.1" fill="none"/>`})}
    ${blob(P,R0(902,392,108,78,12),BLUE,2480)}
    <path id="${P}-mouth" d="${organic(TP([[890,380],[930,366],[980,378],[966,402],[924,408]]),0.4,2483)}" fill="#d81e30" stroke="#6a0c16" stroke-width="1"/>
    ${blob(P,[[836,250],[900,230],[970,250],[980,320],[940,350],[870,350],[832,316]],YEL,2484)}
    <path d="M${T([892,300])}L${T([918,300])}L${T([905,324])}Z" fill="${BLK}"/>
    <path d="${organic(TP(R0(906,236,60,54,12)),0.5,2487)}" fill="url(#${P}-eye)" stroke="${OUT}" stroke-width="1.4"/>
    <path d="${organic(TP(R0(906,238,34,31,10)),0.4,2488)}" fill="none" stroke="#3f8f10" stroke-width="1.1"/>
    <g id="${P}-pupil"><circle cx="${T([906,238])[0]}" cy="${T([906,238])[1]}" r="3.4" fill="#2a2a2e"/><circle cx="${f1(T([906,238])[0]-1)}" cy="${f1(T([906,238])[1]-1.1)}" r="1" fill="#fff"/></g>
    <path d="M${T([886,112])}Q${T([880,60])} ${T([896,38])}Q${T([914,60])} ${T([908,112])}Z" fill="${RED}" stroke="#8a1420" stroke-width="1"/>
    <path d="${organic(TP([[800,250],[812,170],[822,124],[858,160],[900,150],[940,156],[966,116],[990,176],[1008,250],[970,236],[950,190],[906,178],[862,192],[856,250],[872,300],[850,318],[826,290]]),0.7,2489,{sub:2})}" fill="${BLK}" stroke="#000" stroke-width="1.1"/>
    ${scratches(2490,T([800,0])[0],T([0,120])[1],42,40,60,6,'#5a5a60',0.8,0.5)}
  </g>`;
  return `
<defs>
  ${texFilter(P+'-tex',{rough:1.9,warpF:0.045,grain:0.16,grainF:0.36,rim:0.4,seed:241})}
  <radialGradient id="${P}-ballSh" cx=".4" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#2a0810" stop-opacity=".32"/></radialGradient>
  <radialGradient id="${P}-eye" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#b8f06a"/><stop offset="1" stop-color="#5cb81c"/></radialGradient>
  <linearGradient id="${P}-steel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e6e6ea"/><stop offset=".5" stop-color="#a8a8ae"/><stop offset="1" stop-color="#6e6e74"/></linearGradient>
</defs>
<g id="${P}-flip">
<ellipse id="${P}-shadow" cx="0" cy="153" rx="120" ry="8" fill="rgba(0,0,0,.24)"/>
<g id="${P}-root" filter="url(#${P}-tex)"><g id="${P}-bob">
  ${legL}${legR}
  <g id="${P}-upper">
    <g id="${P}-collar">${collar}</g>
    ${armL}${armR}
    <g id="${P}-body">${ball}${face2}</g>
    ${ao(P+'-tex',`M${T([760,420])}Q${T([900,470])} ${T([1050,420])}`,10,0.35)}
    ${head}
  </g>
</g></g></g>`;
}
function bind(svg,P){ const q=id=>svg.querySelector('#'+P+'-'+id), el={};
  for(const k of ['root','bob','flip','legL','legR','upper','armL','armR','mace','body','face2','mouth2','head','mouth','pupil','shadow']) el[k]=q(k); return el; }
const BASE={bobY:0,rot:0,aL:0,aR:0,mace:0,lL:0,lR:0,head:0,sx:1,sy:1,m:1,m2:1,eye:0,dY:0,alpha:1,flash:0,spin:0};
// 攻击：把大锤高高抡起来，再砸下去（魔法攻击很高）
const ATTACK=[[0,{}],[0.3,{aL:34,mace:20,rot:5,bobY:-5,head:-6,m:1.6,m2:1.5}],[0.45,{aL:-46,mace:-14,rot:-7,bobY:5,head:8,m:0.7,sy:0.96,sx:1.03}],[0.6,{aL:-40,mace:-10,rot:-5,bobY:3}],[1,{}]];
const DIE=[[0,{}],[0.15,{flash:1,bobY:-6}],[0.45,{spin:40,sy:0.9,aL:-30,aR:30,lL:20,lR:-20,head:20,alpha:0.95}],[0.8,{spin:130,sy:0.55,sx:0.8,aL:-70,aR:70,lL:40,lR:-40,alpha:0.6}],[1,{spin:180,sy:0.3,sx:0.6,alpha:0}]];
function pose(anim,p){ const o={...BASE}, w=p*Math.PI*2;
  if(anim==='idle'){ o.bobY=Math.sin(w)*1.6; o.sy=1+Math.sin(w)*0.012; o.aL=Math.sin(w)*3; o.aR=-Math.sin(w)*3; o.head=Math.sin(w)*2.5; o.eye=Math.sin(w)*1.2; o.m2=1+Math.sin(w*2)*0.15; }
  else if(anim==='walk'){ const s=Math.sin(w); o.lL=s*12; o.lR=s*12; o.rot=s*3; o.bobY=-Math.abs(s)*4; o.aL=-s*6; o.aR=-s*6; o.head=-s*3; o.eye=s*1.2; o.m2=1+Math.sin(w*2)*0.2; }
  else if(anim==='attack') return kf(BASE,ATTACK,p);
  else if(anim==='die') return kf(BASE,DIE,p);
  return o; }
function hit(o,k){ o.flash=k; o.rot+=3*k; o.head+=7*k; o.sy-=0.03*k; }
function apply(el,o){ const S=(e,v)=>e.setAttribute('transform',v);
  S(el.root,`translate(0,${f1(o.dY)}) translate(0,150) scale(${o.sx.toFixed(3)},${o.sy.toFixed(3)}) translate(0,-150)`); el.root.setAttribute('opacity',o.alpha.toFixed(3));
  S(el.bob,`translate(0,${f1(o.bobY)})`);
  S(el.upper,`rotate(${f1(o.rot+o.spin)} ${T([945,650+ (o.spin?0:350)])})`);
  S(el.armL,`rotate(${f1(o.aL)} ${T([520,500])})`); S(el.mace,`rotate(${f1(o.mace)} ${T([400,590])})`);
  S(el.armR,`rotate(${f1(o.aR)} ${T([1380,524])})`);
  S(el.legL,`rotate(${f1(o.lL)} ${T([560,880])})`); S(el.legR,`rotate(${f1(o.lR)} ${T([1300,830])})`);
  S(el.head,`rotate(${f1(o.head)} ${T([902,430])})`);
  const m=T([930,386]); S(el.mouth,`translate(${m}) scale(1,${o.m.toFixed(2)}) translate(${-m[0]},${-m[1]})`);
  const m2=T([918,688]); S(el.mouth2,`translate(${m2}) scale(1,${o.m2.toFixed(2)}) translate(${-m2[0]},${-m2[1]})`);
  S(el.pupil,`translate(${f1(o.eye)},0)`);
  el.shadow.setAttribute('opacity',o.alpha.toFixed(2)); }
window.CHARS.clownOfDarkness={ name:'混沌小丑', nameEn:'Clown of Darkness', source:'clown-of-darkness/concept-source/page05a.jpg',
  viewBox:[-200,-90,385,255], foot:[0,153], center:[0,40], top:-76, flipX:0, gameH:52,
  anims:{ idle:{dur:2.8,frames:16}, walk:{dur:1.2,frames:14}, attack:{dur:1.4,frames:16}, die:{dur:1.6,frames:20,loop:false,hold:0.4}, hit:{dur:0.3,overlay:true} },
  markup, bind, pose, hit, apply };
})();

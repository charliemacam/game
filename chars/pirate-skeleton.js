/* 海盗骷髅僵尸鬼 Pirate Skeleton Zombie Ghost（Charlie 原画：character-design/pirate-skeleton/）坐标用原画像素写（300dpi 裁图，1786 宽），统一换算。
 * 比例按原画量过：白色的骷髅头（两个灰色的大眼窝，中间一个钟形的灰色鼻洞），戴一顶黑色的海盗帽，帽子正中是白色的骷髅交叉骨徽章；
 *   帽子本身就是一条船：上面立着一根黑色的桅杆（带横杆）和两面白色的方帆，右边还有一根黑色细杆，顶着一个灰色的圆筒；
 *   帽檐左边蹲着一个灰色的小东西；一只鹦鹉站在帽子上（蓝色的身体，黑色的弯嘴和头，黄色带一点绿的尾巴）。
 *   身上是一件破烂的亮绿色长外套，到处是黑色的缝线（长线上打着一排短横）；领口敞开，露出白色的胸骨和肋骨；
 *   两条袖子垂在两边，末端是破破烂烂的僵尸手指；没有腿，外套下面是一缕灰黑色的鬼影，往身后拖得很长。
 * Charlie 的回答：鹦鹉也会打架，但攻击力很低，每隔几秒要回到帽子上；士兵能挡住它（上半身不是鬼）；帽子上的船只是好看。
 * 质感：外套是蜡笔涂的布（斜向笔触 + 布纹），帽子是炭笔的黑（灰色乱线），骨头有细裂纹，鬼影边缘是散开的烟。
 * 原画里鬼影往右拖，所以它默认面朝左（faceLeft）。
 */
(function(){
const { f1, rng, kf, organic, ring, texFilter, ao, scratches } = window.CharSprites;
const OUT='#23281c', BONE='#f6f3ea';
const T=([x,y])=>[f1((x-730)*0.2), f1((y-1215)*0.2+150)];
const TP=pts=>pts.map(T);
const box=pts=>{ const q=TP(pts), xs=q.map(p=>p[0]), ys=q.map(p=>p[1]); return [Math.min(...xs),Math.min(...ys),Math.max(...xs)-Math.min(...xs),Math.max(...ys)-Math.min(...ys)]; };
// 缝线：一条线上打一排短横
function stitch(a,b,n){ const dx=b[0]-a[0], dy=b[1]-a[1], L=Math.hypot(dx,dy), nx=-dy/L*13, ny=dx/L*13; let d=`M${T(a)}L${T(b)}`;
  for(let i=1;i<n;i++){ const t=i/n, x=a[0]+dx*t, y=a[1]+dy*t; d+=`M${T([x-nx,y-ny])}L${T([x+nx,y+ny])}`; } return d; }
function cloth(P,id,pts,seed,inner){ const d=organic(TP(pts),0.9,seed,{sub:2}), [x,y,w,h]=box(pts);
  return `<clipPath id="${P}-${id}c"><path d="${d}"/></clipPath><path d="${d}" fill="url(#${P}-coat)" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/>
    <g clip-path="url(#${P}-${id}c)">${scratches(seed+1,x,y,w,h,Math.round(w*h/14),9,'#c9f07a',1.1,0.5,-1.2)}${scratches(seed+2,x,y,w,h,Math.round(w*h/22),8,'#3f8f10',1,0.4,-1.2)}${inner||''}</g>`; }
function markup(P){
  const HAT=[[446,392],[498,386],[522,400],[590,372],[640,342],[690,322],[742,328],[790,358],[832,386],[886,396],[890,418],[840,432],[760,450],[660,470],[572,488],[502,496],[470,474]];
  const hat=organic(TP(HAT),0.8,2201,{sub:2}), hb=box(HAT);
  const SKULL=[[604,462],[594,540],[610,606],[656,648],[704,664],[762,656],[810,622],[834,560],[830,480],[806,440],[700,430]];
  const skull=organic(TP(SKULL),0.6,2202,{sub:2});
  const TORSO=[[646,652],[700,640],[790,640],[852,662],[884,724],[880,820],[854,900],[832,1000],[818,1132],[692,1138],[682,1000],[674,900],[644,830],[610,760],[604,700]];
  const ARML=[[606,700],[650,730],[668,820],[660,900],[650,960],[638,1010],[642,1092],[618,1040],[602,1096],[582,1040],[562,1088],[552,1020],[540,962],[560,900],[584,820],[594,760]];
  const ARMR=[[850,692],[890,722],[906,800],[930,900],[952,980],[962,1052],[942,1030],[926,1092],[906,1036],[886,1090],[868,1032],[850,1082],[846,990],[850,930],[840,860],[836,780]];
  const TAIL=[[676,1104],[684,1170],[720,1206],[800,1216],[920,1210],[1060,1200],[1190,1192],[1290,1166],[1206,1164],[1246,1148],[1110,1150],[980,1140],[880,1128],[818,1112]];
  const tail=organic(TP(TAIL),1.6,2203,{sub:2}), tb=box(TAIL);
  const E=(c,rx,ry,rot,seed)=>{ const [u,v]=T(c); return `<path d="${organic(ring(u,v,rx,ry,9),0.5,seed)}" transform="rotate(${rot} ${u} ${v})" fill="url(#${P}-socket)" stroke="#55555a" stroke-width="1"/>`; };
  const st=[stitch([612,716],[700,772],5),stitch([602,802],[690,790],5),stitch([700,776],[800,880],7),stitch([676,906],[800,880],6),stitch([772,662],[888,790],8),
            stitch([690,1012],[800,986],6),stitch([700,1086],[806,1110],5)].join('');
  const stL=stitch([560,932],[640,884],4)+stitch([650,960],[690,1000],2), stR=stitch([850,932],[930,920],4)+stitch([842,800],[900,790],3);
  // 胸口露出来的骨头：颈椎、两个肩关节、胸骨、肋骨、最下面一排
  const ribs=`<path d="${organic(TP([[668,650],[772,646],[778,770],[672,774]]),0.5,2204)}" fill="${BONE}" stroke="#55555a" stroke-width="1"/>
    <path d="${organic(TP([[700,640],[732,640],[734,684],[700,684]]),0.4,2205)}" fill="#e9e5d8" stroke="#55555a" stroke-width=".9"/>
    <circle cx="${T([676,694])[0]}" cy="${T([676,694])[1]}" r="2.6" fill="${BONE}" stroke="#55555a" stroke-width=".9"/><circle cx="${T([764,686])[0]}" cy="${T([764,686])[1]}" r="2.6" fill="${BONE}" stroke="#55555a" stroke-width=".9"/>
    <path d="${organic(TP([[702,692],[736,690],[740,738],[700,740]]),0.4,2206)}" fill="#8fd43a" stroke="#55555a" stroke-width=".9"/>
    <path d="M${T([680,706])}Q${T([692,700])} ${T([702,706])} M${T([680,722])}Q${T([692,716])} ${T([702,722])} M${T([738,704])}Q${T([752,698])} ${T([766,706])} M${T([738,720])}Q${T([752,714])} ${T([766,722])} M${T([712,700])}v6 M${T([726,700])}v6"
      stroke="#55555a" stroke-width=".9" fill="none" stroke-linecap="round"/>
    <path d="M${T([680,742])}L${T([766,740])}L${T([770,768])}L${T([676,770])}Z" fill="${BONE}" stroke="#55555a" stroke-width=".9"/>
    <path d="${[0,1,2,3,4,5,6].map(i=>`M${T([690+i*11.5,744])}v4.6`).join('')}" stroke="#55555a" stroke-width=".8"/>`;
  // 帽子上的船：桅杆、横杆、两面帆、右边的细杆和灰色圆筒
  const ship=`
    <path d="${organic(TP([[606,112],[676,104],[680,250],[610,256]]),0.5,2207)}" fill="#fbfaf6" stroke="#6a6a6e" stroke-width="1.1"/>
    <path d="${organic(TP([[700,40],[766,40],[764,230],[702,236]]),0.5,2208)}" fill="#fbfaf6" stroke="#6a6a6e" stroke-width="1.1"/>
    <path d="M${T([702,230])}L${T([764,128])} M${T([612,250])}L${T([676,170])}" stroke="#9a9a9e" stroke-width=".8" fill="none"/>
    <path d="M${T([690,332])}L${T([686,216])}L${T([680,96])}" stroke="#1d1d20" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    <path d="M${T([656,264])}L${T([716,262])} M${T([716,250])}L${T([716,276])}" stroke="#1d1d20" stroke-width="2" stroke-linecap="round"/>
    <path d="M${T([828,392])}L${T([812,206])}" stroke="#1d1d20" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${organic(TP([[792,150],[802,138],[822,138],[832,150],[832,206],[820,214],[802,214],[792,206]]),0.4,2209)}" fill="url(#${P}-tin)" stroke="#55555a" stroke-width="1"/>
    <ellipse cx="${T([812,146])[0]}" cy="${T([812,146])[1]}" rx="3.4" ry="1.4" fill="#e9e9ea" opacity=".9"/>`;
  // 帽檐左边蹲着的灰色小东西
  const crit=`<g stroke="#5a5a5e" stroke-width=".9" fill="#b9b9bc" stroke-linejoin="round"><path d="${organic(ring(...T([512,372]),4.4,3.4,8),0.5,2210)}"/>
    <circle cx="${T([500,356])[0]}" cy="${T([500,356])[1]}" r="1.7"/><circle cx="${T([524,354])[0]}" cy="${T([524,354])[1]}" r="1.7"/>
    <path d="M${T([494,380])}l-3,2 M${T([530,380])}l3,2 M${T([502,386])}l-1,3 M${T([522,386])}l1,3" fill="none"/></g>`;
  // 鹦鹉（原点在它的脚，方便飞出去）
  const pf=T([618,334]);
  const parrot=`<g id="${P}-parrot"><g transform="translate(${pf})">
    <path d="M-1,0 l-1.6,-4 M2,0 l-0.6,-4" stroke="#333" stroke-width=".9"/>
    <path d="${organic([[-2,-4],[5,-3.6],[7,-1.2],[2,-0.4],[-3,-1.8]],0.4,2211)}" fill="#f2d21e" stroke="#6a5a10" stroke-width=".7"/>
    <path d="M2,-3 l3,1" stroke="#4cae2a" stroke-width="1.4" stroke-linecap="round"/>
    <path d="${organic([[-17,-17],[-11,-20.5],[-3,-14],[3,-6],[1,-2.4],[-6,-5],[-14,-11]],0.5,2212)}" fill="url(#${P}-bird)" stroke="#1f5a8a" stroke-width=".8"/>
    <path id="${P}-wing" d="${organic([[-12,-15],[-4,-13],[1,-6],[-5,-7.5],[-11,-11]],0.4,2213)}" fill="#2f8fd0" stroke="#1f5a8a" stroke-width=".7"/>
    <path d="${organic([[-17,-17],[-20,-20.5],[-25.5,-19.5],[-28,-15],[-26.5,-11],[-25,-14.5],[-21,-15.5],[-17.5,-13]],0.4,2214)}" fill="#1c1c20" stroke="#000" stroke-width=".6"/>
    <circle cx="-21.4" cy="-17.6" r=".9" fill="#fff"/>
  </g></g>`;
  const emb=T([694,386]);
  return `
<defs>
  ${texFilter(P+'-tex',{rough:1.8,warpF:0.045,grain:0.16,grainF:0.36,rim:0.42,seed:221})}
  <linearGradient id="${P}-coat" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#a5e53e"/><stop offset=".55" stop-color="#84d024"/><stop offset="1" stop-color="#5aa814"/></linearGradient>
  <radialGradient id="${P}-socket" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#8a8a8e"/><stop offset="1" stop-color="#b4b4b6"/></radialGradient>
  <linearGradient id="${P}-tin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a8a8e"/><stop offset=".45" stop-color="#d4d4d6"/><stop offset="1" stop-color="#7a7a7e"/></linearGradient>
  <linearGradient id="${P}-bird" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7fd0f2"/><stop offset="1" stop-color="#2f8fd0"/></linearGradient>
  <linearGradient id="${P}-smoke" gradientUnits="userSpaceOnUse" x1="${T([680,0])[0]}" y1="0" x2="${T([1290,0])[0]}" y2="0"><stop offset="0" stop-color="#2a2a2e"/><stop offset=".6" stop-color="#4a4a4e" stop-opacity=".9"/><stop offset="1" stop-color="#77777a" stop-opacity=".35"/></linearGradient>
  <clipPath id="${P}-hatc"><path d="${hat}"/></clipPath><clipPath id="${P}-tailc"><path d="${tail}"/></clipPath><clipPath id="${P}-skc"><path d="${skull}"/></clipPath>
</defs>
<g id="${P}-flip">
<ellipse id="${P}-shadow" cx="0" cy="152" rx="46" ry="5" fill="rgba(0,0,0,.22)"/>
<g id="${P}-root" filter="url(#${P}-tex)"><g id="${P}-bob">
  <g id="${P}-tail"><path d="${tail}" fill="url(#${P}-smoke)"/>
    <g clip-path="url(#${P}-tailc)">${scratches(2220,tb[0],tb[1],tb[2],tb[3],150,12,'#0c0c0e',1.2,0.5,0.06)}${scratches(2221,tb[0],tb[1],tb[2],tb[3],70,10,'#9a9a9e',0.9,0.4,0.06)}</g></g>
  <g id="${P}-body">
    ${cloth(P,'to',TORSO,2230,`<path d="M${T([824,650])}Q${T([816,880])} ${T([810,1132])}" stroke="${OUT}" stroke-width="1.2" fill="none"/>
      <path d="M${T([772,646])}L${T([826,640])} M${T([668,650])}L${T([640,664])}" stroke="${OUT}" stroke-width="1.1" fill="none"/>
      ${ao(P+'-tex',`M${T([824,660])}Q${T([816,880])} ${T([810,1132])}`,7,0.3)}${ao(P+'-tex',`M${T([640,700])}Q${T([680,900])} ${T([690,1130])}`,8,0.25)}`)}
    <path d="M${T([692,1136])}l2,5 l4,-4 l4,6 l5,-5 l4,6 l5,-6 l4,5 l5,-5" stroke="${OUT}" stroke-width="1" fill="none" stroke-linejoin="round"/>
    <path d="${st}" stroke="#1c2412" stroke-width="1" fill="none" stroke-linecap="round"/>
    ${ribs}
  </g>
  <g id="${P}-armL">${cloth(P,'al',ARML,2240)}<path d="${stL}" stroke="#1c2412" stroke-width="1" fill="none" stroke-linecap="round"/></g>
  <g id="${P}-armR">${cloth(P,'ar',ARMR,2250)}<path d="${stR}" stroke="#1c2412" stroke-width="1" fill="none" stroke-linecap="round"/></g>
  <g id="${P}-head">
    <path d="M${T([700,650])}L${T([706,694])}" stroke="${BONE}" stroke-width="5" stroke-linecap="round"/>
    <path d="${skull}" fill="${BONE}" stroke="#55555a" stroke-width="1.5"/>
    <g clip-path="url(#${P}-skc)">${ao(P+'-tex',`M${T([600,470])}Q${T([700,500])} ${T([834,446])}`,12,0.3)}
      <path d="M${T([620,600])}l5,3 l2,5 M${T([806,560])}l-5,5 l1,5 M${T([690,640])}l3,-6" stroke="#9a968a" stroke-width=".8" fill="none"/></g>
    ${E([655,527],4.6,7,-8,2260)}${E([767,506],5,7.4,8,2261)}
    <path d="${organic(TP([[716,520],[736,548],[748,604],[690,602],[698,550]]),0.5,2262)}" fill="#7c7c80" stroke="#55555a" stroke-width="1"/>
    <g id="${P}-hat">
      ${ship}
      <path d="${hat}" fill="#1b1b1e" stroke="#000" stroke-width="1.4"/>
      <g clip-path="url(#${P}-hatc)">${scratches(2270,hb[0],hb[1],hb[2],hb[3],160,9,'#5a5a60',0.9,0.5)}
        <path d="M${T([452,402])}Q${T([560,392])} ${T([640,348])}" stroke="#8a8a90" stroke-width="1" fill="none" opacity=".7"/></g>
      <g transform="translate(${emb})"><path d="M-8,-5 L8,6 M8,-5 L-8,6" stroke="${BONE}" stroke-width="2" stroke-linecap="round"/>
        <path d="M-4.4,-2 a4.4,4.4 0 1 1 8.8,0 v2.6 h-8.8Z" fill="${BONE}" stroke="#55555a" stroke-width=".6"/><circle cx="-1.7" cy="-2.2" r="1.1" fill="#1b1b1e"/><circle cx="1.7" cy="-2.2" r="1.1" fill="#1b1b1e"/></g>
      ${crit}
      ${parrot}
    </g>
  </g>
</g></g></g>`;
}
function bind(svg,P){ const q=id=>svg.querySelector('#'+P+'-'+id), el={};
  for(const k of ['root','bob','flip','tail','body','armL','armR','head','hat','parrot','wing','shadow']) el[k]=q(k); return el; }
// px,py：鹦鹉离开帽子的位移（原画像素方向：往左是前面）；flap：扇翅膀
const BASE={bobY:0,rot:0,aL:0,aR:0,head:0,tail:0,tailS:1,px:0,py:0,pr:0,flap:0,sy:1,dY:0,alpha:1,flash:0,drop:0};
// 攻击：先两只手往前抓，然后鹦鹉飞出去啄两下，再回到帽子上
const ATTACK=[[0,{}],[0.1,{aL:-26,aR:-34,rot:5,head:4}],[0.18,{aL:58,aR:66,rot:-9,head:-8}],[0.3,{aL:10,aR:12,rot:0}],
  [0.4,{}],[0.52,{px:-300,py:330,pr:-24}],[0.58,{px:-340,py:380,pr:16}],[0.64,{px:-300,py:330,pr:-24}],[0.7,{px:-340,py:380,pr:16}],[0.76,{px:-290,py:320,pr:-12}],[0.9,{}],[1,{}]];
const DIE=[[0,{}],[0.15,{flash:1,rot:6}],[0.45,{sy:0.7,drop:18,aL:20,aR:-20,px:-80,py:-160,pr:-30,alpha:0.95}],[0.8,{sy:0.25,drop:60,px:-200,py:-330,alpha:0.6,tailS:1.5}],[1,{sy:0.1,drop:76,px:-300,py:-420,alpha:0,tailS:1.8}]];
function pose(anim,p){ const o={...BASE}, w=p*Math.PI*2;
  if(anim==='idle'){ o.bobY=Math.sin(w)*2.2; o.aL=Math.sin(w)*3; o.aR=-Math.sin(w)*3; o.tail=Math.sin(w)*3; o.head=Math.sin(w)*1.5; o.pr=Math.sin(w*2)*4; }
  else if(anim==='walk'){ o.bobY=Math.sin(w)*3; o.rot=-4+Math.sin(w)*1.5; o.aL=Math.sin(w)*10; o.aR=Math.sin(w+Math.PI)*10; o.tail=Math.sin(w*2)*5; o.tailS=1+Math.sin(w)*0.06; o.pr=Math.sin(w*2)*5; }
  else if(anim==='attack'){ const a=kf(BASE,ATTACK,p); a.bobY=Math.sin(w*2)*1.5; a.tail=Math.sin(w*2)*4; a.flap=(p>0.4&&p<0.9)?1:0; a.fp=p; return a; }
  else if(anim==='die'){ const a=kf(BASE,DIE,p); a.flap=p>0.2?1:0; a.fp=p; return a; }
  return o; }
function hit(o,k){ o.flash=k; o.rot+=5*k; o.head+=6*k; }
function apply(el,o){ const S=(e,v)=>e.setAttribute('transform',v);
  S(el.root,`translate(0,${f1(o.dY)})`); el.root.setAttribute('opacity',o.alpha.toFixed(3));
  S(el.bob,`translate(0,${f1(o.bobY)}) rotate(${f1(o.rot)} ${T([750,1130])})`);
  S(el.armL,`translate(0,${f1(o.drop*0.6)}) rotate(${f1(o.aL)} ${T([620,712])})`); S(el.armR,`translate(0,${f1(o.drop*0.6)}) rotate(${f1(o.aR)} ${T([866,706])})`);
  const bb=T([750,1136]); S(el.body,`translate(${bb}) scale(1,${o.sy.toFixed(3)}) translate(${-bb[0]},${-bb[1]})`);
  S(el.head,`translate(0,${f1(o.drop)}) rotate(${f1(o.head)} ${T([706,680])})`);
  const tb=T([700,1160]); S(el.tail,`translate(${tb}) rotate(${f1(o.tail)}) scale(${o.tailS.toFixed(3)},1) translate(${-tb[0]},${-tb[1]})`);
  const pf=T([618,334]); S(el.parrot,`translate(${f1(o.px*0.2)},${f1(o.py*0.2)}) rotate(${f1(o.pr)} ${pf})`);
  const fl=o.flap?Math.sin((o.fp||0)*Math.PI*2*14):1; S(el.wing,`translate(-5,-10) scale(1,${(o.flap?fl*1.6:1).toFixed(2)}) translate(5,10)`);
  el.shadow.setAttribute('opacity',o.alpha.toFixed(2)); }
window.CHARS.pirateSkeleton={ name:'海盗骷髅僵尸鬼', nameEn:'Pirate Skeleton Zombie Ghost', source:'pirate-skeleton/concept-source/page04d.jpg',
  viewBox:[-95,-100,235,265], foot:[0,152], center:[0,20], top:-88, flipX:0, gameH:66, faceLeft:true,
  anims:{ idle:{dur:3,frames:16}, walk:{dur:1.6,frames:14}, attack:{dur:3.0,frames:30}, die:{dur:1.6,frames:20,loop:false,hold:0.4}, hit:{dur:0.3,overlay:true} },
  markup, bind, pose, hit, apply };
})();

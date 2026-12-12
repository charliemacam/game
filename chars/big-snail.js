/* 大蜗牛 Big Snail（Charlie 原画：character-design/big-snail/）坐标用原画像素写（300dpi 裁图，1735 宽），统一换算。
 * 比例按原画量过：一个很大的粉色圆壳，占了身体的大半，壳上一条从中心绕出来的螺旋线，壳的左边缘和顶上有一排红色小刺；
 *   浅肉色的脖子从壳的右下角斜着往右上伸出去，头顶是圆的，脸上一只黄色带横纹的大眼睛，脸前面一小块黑色的嘴；
 *   头顶三根细细的眼柄，各顶着一个带黑点的小圆眼；脖子下沿一排小锯齿；壳底下露出一排肉色的小脚；身后地上是绿色的黏液。
 * Charlie 的回答：「盔甲都没用」说的是它自己的盔甲（和士兵打架时壳不管用）；绿色黏液不会让士兵变慢（和黏液怪一样）；
 *   它会缩进壳里：不打士兵的时候一直缩着，只有打士兵的时候才伸出来。
 * 质感：壳是蜡笔涂出来的粉色（斜向笔触 + 高光），脖子是湿润的软体（细小的斑点和褶皱）。
 */
(function(){
const { f1, rng, kf, organic, ring, texFilter, ao, scratches } = window.CharSprites;
const OUT='#4a3a40';
const T=([x,y])=>[f1((x-650)*0.2), f1((y-960)*0.2+150)];
const TP=pts=>pts.map(T);
function markup(P){
  const R=rng(2100);
  const SHELL=[[246,872],[196,790],[166,660],[170,520],[214,380],[300,262],[420,184],[560,150],[700,154],[826,204],[910,300],[950,430],[956,570],[936,700],[904,794],[896,872],[600,884]];
  const shell=organic(TP(SHELL),1.2,2101,{sub:2});
  // 螺旋：从中心 (655,575) 往外绕两圈多，最后贴着壳底往右收到壳口
  let sp=''; const N=90; for(let i=0;i<=N;i++){ const t=i/N, a=-0.72+(1-t)*Math.PI*4.3, r=8+t*t*70+t*186;
    const x=655+Math.cos(a)*r*1.02, y=585-Math.sin(a)*r*0.9; sp+=(i?'L':'M')+T([x,y]); }
  // 红色小刺：沿着壳的左边缘和顶上，朝外
  let spikes=''; const edge=[[176,700],[166,620],[168,540],[182,460],[210,388],[250,326],[300,264],[358,220],[424,184],[500,162],[580,150],[660,152],[740,168],[810,198],[868,246],[910,302],[938,372],[952,450],[956,530]];
  edge.forEach(([x,y],i)=>{ if(i>=13&&i<=14) return; const dx=x-560, dy=y-520, L=Math.hypot(dx,dy), nx=dx/L, ny=dy/L, tx=-ny, ty=nx, h=34+R()*18;
    const lean=(x<560?-1:1)*14;
    spikes+=`<path d="M${T([x-tx*22-nx*6,y-ty*22-ny*6])}L${T([x+nx*h+tx*lean,y+ny*h+ty*lean])}L${T([x+tx*22-nx*6,y+ty*22-ny*6])}Z" fill="#e23a34" stroke="#8a1c1c" stroke-width=".8" stroke-linejoin="round"/>`; });
  // 脖子和头
  const NECK=[[880,760],[960,650],[1040,530],[1110,420],[1170,340],[1240,296],[1320,290],[1380,326],[1402,400],[1398,480],[1370,556],[1310,622],[1220,690],[1110,760],[1000,830],[905,872],[860,872]];
  const neck=organic(TP(NECK),1.0,2102,{sub:2});
  // 脖子下沿的小锯齿
  let teeth=''; const under=[[1378,540],[1330,604],[1270,654],[1200,704],[1130,748],[1060,792],[990,834],[925,866]];
  for(let i=0;i<under.length-1;i++){ const a=under[i], b=under[i+1]; for(let k=0;k<2;k++){ const t0=k/2, t1=(k+1)/2;
      const p0=[a[0]+(b[0]-a[0])*t0, a[1]+(b[1]-a[1])*t0], p1=[a[0]+(b[0]-a[0])*t1, a[1]+(b[1]-a[1])*t1], m=[(p0[0]+p1[0])/2+12,(p0[1]+p1[1])/2+24];
      teeth+=`M${T(p0)}L${T(m)}L${T(p1)}Z`; } }
  // 黄色带横纹的大眼睛（像一个小木桶）
  const eye=organic(TP([[1222,392],[1262,372],[1312,384],[1326,440],[1320,494],[1280,514],[1232,506],[1214,450]]),0.6,2103,{sub:2});
  let eyeSt=''; for(let i=0;i<6;i++){ const y=392+i*21; eyeSt+=`M${T([1218+(i%2)*4,y+6])}Q${T([1270,y-6])} ${T([1322,y+6])}`; }
  // 三根眼柄
  const stalk=(i,b,c,e)=>`<g id="${P}-st${i}"><path d="M${T(b)}Q${T(c)} ${T(e)}" stroke="${OUT}" stroke-width="1.5" fill="none" stroke-linecap="round"/>
    <circle cx="${T(e)[0]}" cy="${T(e)[1]}" r="3.4" fill="#fbf7f2" stroke="${OUT}" stroke-width="1.1"/><circle cx="${f1(T(e)[0]+0.5)}" cy="${f1(T(e)[1]+0.3)}" r="1.3" fill="#222"/></g>`;
  // 壳底下的一排小脚
  let feet=''; [[300,900],[352,912],[390,926],[486,930],[536,926],[640,920],[690,926],[790,916],[836,910]].forEach(([x,y],k)=>{
    feet+=`<path id="${P}-ft${k}" d="${organic(ring(...T([x,y+18]),4.6,7.5,7),0.5,2110+k)}" fill="#f2c9b4" stroke="${OUT}" stroke-width="1"/>`; });
  const slime=organic(TP([[10,930],[120,900],[300,896],[470,906],[600,930],[560,972],[380,986],[180,990],[40,976]]),1.6,2104,{sub:2});
  const sx=T([160,0])[0], sy=T([0,146])[1];
  return `
<defs>
  ${texFilter(P+'-tex',{rough:1.8,warpF:0.04,grain:0.15,grainF:0.34,rim:0.42,seed:211})}
  <radialGradient id="${P}-shell" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#ffc4dd"/><stop offset=".5" stop-color="#f77fb2"/><stop offset="1" stop-color="#d94a8c"/></radialGradient>
  <linearGradient id="${P}-skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbeee6"/><stop offset=".6" stop-color="#f2d6c6"/><stop offset="1" stop-color="#dcae98"/></linearGradient>
  <radialGradient id="${P}-eye" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f4ea5a"/><stop offset="1" stop-color="#b9a51c"/></radialGradient>
  <clipPath id="${P}-shc"><path d="${shell}"/></clipPath><clipPath id="${P}-nkc"><path d="${neck}"/></clipPath><clipPath id="${P}-eyc"><path d="${eye}"/></clipPath>
</defs>
<g id="${P}-flip"><path id="${P}-slime" d="${slime}" fill="#8fdc3a" stroke="#5aa81e" stroke-width="1" opacity=".8"/>
<ellipse id="${P}-shadow" cx="6" cy="152" rx="88" ry="6" fill="rgba(0,0,0,.22)"/>
<g id="${P}-root" filter="url(#${P}-tex)"><g id="${P}-bob">
  <g id="${P}-feet">${feet}</g>
  <g id="${P}-neck">
    ${stalk(0,[1196,318],[1150,170],[1340,136])}${stalk(1,[1262,292],[1262,170],[1424,170])}${stalk(2,[1350,302],[1370,200],[1510,212])}
    <path d="${teeth}" fill="#fbf3ee" stroke="${OUT}" stroke-width=".9" stroke-linejoin="round"/>
    <path d="${neck}" fill="url(#${P}-skin)" stroke="${OUT}" stroke-width="1.6"/>
    <g clip-path="url(#${P}-nkc)">
      ${scratches(2120,T([880,0])[0],T([0,290])[1],110,118,60,7,'#e2b29c',0.9,0.45,-0.95)}
      ${scratches(2121,T([880,0])[0],T([0,290])[1],110,118,26,3,'#fff',0.9,0.5,-0.95)}
      <path d="M${T([940,720])}Q${T([980,740])} ${T([1010,790])} M${T([1010,620])}Q${T([1060,650])} ${T([1090,720])} M${T([1090,500])}Q${T([1150,540])} ${T([1180,620])}" stroke="#c99a84" stroke-width="1" fill="none" opacity=".55"/>
      ${ao(P+'-tex',`M${T([930,860])}Q${T([1160,740])} ${T([1380,560])}`,9,0.3)}
    </g>
    <path d="${eye}" fill="url(#${P}-eye)" stroke="${OUT}" stroke-width="1.5"/>
    <g clip-path="url(#${P}-eyc)"><path d="${eyeSt}" stroke="#6e6410" stroke-width="1.1" fill="none"/></g>
    <path id="${P}-mouth" d="${organic(TP([[1336,420],[1396,404],[1404,430],[1392,452],[1340,446]]),0.5,2105)}" fill="#1e1a1c"/>
  </g>
  <g id="${P}-shellG">
    ${spikes}
    <path d="${shell}" fill="url(#${P}-shell)" stroke="${OUT}" stroke-width="1.8"/>
    <g clip-path="url(#${P}-shc)">
      ${scratches(2130,sx,sy,162,150,230,13,'#ffd3e6',1.3,0.5,-1.05)}
      ${scratches(2131,sx,sy,162,150,150,11,'#d24a88',1.1,0.32,-1.05)}
      <path d="M${T([300,330])}Q${T([420,220])} ${T([600,200])}" stroke="#fff" stroke-width="7" opacity=".4" fill="none" stroke-linecap="round" filter="url(#${P}-tex-soft)"/>
      ${ao(P+'-tex',`M${T([240,872])}L${T([896,872])}`,12,0.35)}
      ${ao(P+'-tex',sp,5,0.22)}
    </g>
    <path d="${sp}" stroke="#5a4a50" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  </g>
</g></g></g>`;
}
function bind(svg,P){ const q=id=>svg.querySelector('#'+P+'-'+id), el={};
  for(const k of ['root','bob','flip','neck','shellG','feet','mouth','shadow','slime','st0','st1','st2']) el[k]=q(k);
  el.ft=[...Array(9)].map((_,i)=>q('ft'+i)); return el; }
// hide：0 = 伸出来，1 = 缩进壳里
const BASE={bobY:0,sx:1,sy:1,hide:0,neck:0,st:0,st2:0,feet:0,mouth:1,shell:0,dY:0,alpha:1,flash:0};
const ATTACK=[[0,{neck:-5}],[0.3,{neck:-12,mouth:1.9,sx:0.97}],[0.5,{neck:9,mouth:0.5,sx:1.03}],[0.7,{neck:2}],[1,{neck:-5}]];
const HIDE=[[0,{}],[0.3,{hide:1,sy:0.97}],[0.7,{hide:1}],[1,{}]];
const DIE=[[0,{}],[0.15,{flash:1,hide:0.3}],[0.5,{hide:1,shell:-14,sy:0.94}],[0.8,{hide:1,shell:-70,sy:0.9,alpha:0.8}],[1,{hide:1,shell:-88,sy:0.85,alpha:0}]];
function pose(anim,p){ const o={...BASE}, w=p*Math.PI*2;
  if(anim==='idle'){ o.st=Math.sin(w)*7; o.st2=Math.sin(w+1.2)*7; o.neck=Math.sin(w)*1.5; o.sy=1+Math.sin(w)*0.012; }
  else if(anim==='walk'){ o.hide=0.9; o.sx=1+Math.sin(w)*0.035; o.sy=1-Math.sin(w)*0.03; o.feet=p; o.st=Math.sin(w*2)*8; o.st2=Math.sin(w*2+1)*8; o.bobY=-Math.abs(Math.sin(w))*1.2; }
  else if(anim==='attack'){ const a=kf(BASE,ATTACK,p); a.st=Math.sin(w*2)*10; a.st2=-Math.sin(w*2)*10; return a; }
  else if(anim==='hide') return kf(BASE,HIDE,p);
  else if(anim==='die') return kf(BASE,DIE,p);
  return o; }
function hit(o,k){ o.flash=k; o.hide=Math.max(o.hide,0.5*k); o.sy-=0.03*k; }
function apply(el,o){ const S=(e,v)=>e.setAttribute('transform',v);
  S(el.root,`translate(0,${f1(o.dY)}) translate(0,150) scale(${o.sx.toFixed(3)},${o.sy.toFixed(3)}) translate(0,-150)`);
  el.root.setAttribute('opacity',o.alpha.toFixed(3)); S(el.bob,`translate(0,${f1(o.bobY)})`);
  // 缩壳：脖子沿着自己的方向退回壳口，同时缩小（壳画在脖子前面，把它盖住）
  const base=T([900,820]), h=o.hide, sc=1-h*0.62;
  S(el.neck,`translate(${f1(-h*30)},${f1(h*14)}) translate(${base}) rotate(${f1(o.neck+h*14)}) scale(${sc.toFixed(3)}) translate(${-base[0]},${-base[1]})`);
  S(el.st0,`rotate(${f1(o.st)} ${T([1196,318])})`); S(el.st1,`rotate(${f1(o.st2)} ${T([1262,292])})`); S(el.st2,`rotate(${f1(o.st)} ${T([1350,302])})`);
  const m=T([1340,430]); S(el.mouth,`translate(${m}) scale(1,${o.mouth.toFixed(2)}) translate(${-m[0]},${-m[1]})`);
  const sc0=T([560,872]); S(el.shellG,`rotate(${f1(o.shell)} ${sc0})`);
  el.ft.forEach((f,i)=>{ const ph=Math.sin((o.feet+i/9)*Math.PI*2); S(f,`translate(${f1(ph*1.6)},${f1(-Math.max(0,ph)*1.8)})`); });
  el.shadow.setAttribute('opacity',o.alpha.toFixed(2)); el.slime.setAttribute('opacity',(0.8*o.alpha).toFixed(2)); }
window.CHARS.bigSnail={ name:'大蜗牛', nameEn:'Big Snail', source:'big-snail/concept-source/page05b.jpg',
  viewBox:[-140,-40,330,205], foot:[0,152], center:[25,70], top:-30, flipX:50, gameH:46,
  anims:{ idle:{dur:3,frames:16}, walk:{dur:1.6,frames:14}, attack:{dur:0.6,frames:10}, hide:{dur:2.4,frames:16}, die:{dur:1.5,frames:18,loop:false,hold:0.4}, hit:{dur:0.3,overlay:true} },
  markup, bind, pose, hit, apply };
})();

// ================== PLANOS ==================
// gancho: las 4:12 en infrarrojos — el cajón 14 revienta desde dentro (se ve otra vez, entero, en la línea 11)
const hookWT=t=>T_BANG-1.25+(t-LT(0));
const D14C=[-1.2,1.24,5.3],D15C=[-.45,1.24,5.3];
let SIG=0;   // pérdida de vídeo (golpe seco)
function lostSignal(g,t){const fi=Math.floor(t*25);g.fillStyle='#0a0a0a';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.9;g.drawImage(NZ9[fi%4],0,0,230,420,0,0,W,H);g.globalAlpha=.5;g.drawImage(NZ9[(fi+2)%4],(hash(fi)*60)|0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);const bar=(t*900)%H;g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,bar,W,120);
  g.fillStyle='rgba(240,240,236,.95)';g.font='64px VT';g.textAlign='center';g.fillText('CAM 2 · SIN SEÑAL',W/2,H*.47);SHOT={kind:'none'}}
const SC={
  hook:(g,t)=>{const wt=hookWT(t);cam2Shot(g,t,wt,{zoom:lerp(1,1.9,ez(t,1.0,6.4)),at:D14C})},
  lazaro:(g,t)=>ecgInsert(g,t),
  shift:(g,t)=>cam2Shot(g,t,t),
  cpr:(g,t)=>photoShot(g,t,chestTex(),{t0:LT(3),t1:LE(3),zoom:.1,base:1.6,cx:W*.5,cy:H*.5,flashAt:LT(3),label:'EXP. 97/1114',sub:'FOTO 3 · TÓRAX'}),
  drawer:(g,t)=>cam2Shot(g,t,t),
  knock:(g,t)=>cam2Shot(g,t,t,{zoom:lerp(1,2.1,ez(t,LT(5)+.4,KNOCKS[0]+.3)),at:D14C}),
  open:(g,t)=>{const h=bodyState(t);cam2Shot(g,t,t,{zoom:lerp(1,2.5,ez(t,WT(6,3.1),WT(6,4.3))),at:h?h.J.head:D14C})},
  nails:(g,t)=>{if(t<WT(7,2.45))photoShot(g,t,scratchTex(),{t0:LT(7),t1:WT(7,2.45),zoom:.15,base:2.4,cx:200,cy:900,flashAt:LT(7),label:'EXP. 97/1114',sub:'FOTO 8 · UÑA EN LA JUNTA'});
    else photoShot(g,t,scratchTex(),{t0:WT(7,2.45),t1:LE(7),zoom:.1,base:1.3,cx:W*.52,cy:H*.45,flashAt:WT(7,2.45),label:'EXP. 97/1114',sub:'FOTO 9 · CAJÓN 14, INTERIOR'})},
  call:(g,t)=>cam3Shot(g,t,t),
  watch:(g,t)=>cam3Shot(g,t,t,{zoom:lerp(1,1.5,ez(t,LT(9)+.9,LE(9))),at:[MONP.cx,MONP.y0+.2,MONP.z0]}),
  lights:(g,t)=>cam3Shot(g,t,t,{zoom:1.5,at:[MONP.cx,MONP.y0+.2,MONP.z0]}),
  opens:(g,t)=>cam2Shot(g,t,t,{zoom:lerp(1.35,1.15,ez(t,T_OPEN14,LE(11))),at:D14C}),
  crawl:(g,t)=>cam2Shot(g,t,t,{zoom:1.2,at:[-.4,.5,4.1]}),
  stand:(g,t)=>{const h=bodyState(t);cam2Shot(g,t,t,{zoom:lerp(1.2,2.0,ez(t,T_RISE+.6,WT(13,2.6))),at:h?vM(h.J.chest,[.5,1.1,3.5],.3):[.5,1.1,3.5]})},
  neck:(g,t)=>{const h=bodyState(t);cam2Shot(g,t,t,{zoom:lerp(2.0,2.5,ez(t,WT(14,.4),WT(14,2.0))),at:h?vM(h.J.head,h.J.shC,.35):[.6,1.5,3.7]})},
  hide:(g,t)=>cam3Shot(g,t,t),
  doc:(g,t)=>cam2Shot(g,t,t),
  thud:(g,t)=>{if(t>=T_THUD+.06&&t<T_JUMP)lostSignal(g,t);else cam2Shot(g,t,t)},
  morning:(g,t)=>cam2Shot(g,t,t,{zoom:lerp(1,1.25,ez(t,LT(18)+1.5,LE(18))),at:[-.4,.4,4.2]}),
  end:(g,t)=>cam2Shot(g,t,t,{zoom:lerp(1.25,2.7,ez(t,LT(19)+.1,LT(19)+3.2)),at:D15C})};
window.COVER_AT=LT(0)+5.05;   // portada: sale del 14 por encima del borde de la bandeja (gancho)
window.DATE=(L,t)=>SHOT&&SHOT.wt!=null?dvrStr(SHOT.wt):'';
// cortes dentro de una línea (al insertar una foto o un zoom): un tirón corto de la imagen
const CAMCUTS=[1,2,3,4,7,8,11,15,16,18].map(LT);   // cambios de cámara o de material
const CUTS=[WT(7,2.45),T_THUD+.06,T_JUMP,...CAMCUTS];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach((c,i)=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*(i<3?.8:.45))});return a};

// ================== PLANOS ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
const HF=[.38,.87,3.26],HFE=[.38,.885,3.25],PILW=[.42,.84,3.34],ROOM=[.1,.7,2.9],SIT=[.36,1.27,2.64],SETF=[.47,1.24,1.7],UNDER=[1.0,1.52,1.1],TVC3=[0,.765,3.97];
const SC={
  hook:(g,t)=>{const u=t-LT(0);cam1Shot(g,t,'hook',u,zat([[0,2.7,PILW],[1.6,3.0,PILW],[3.5,5.4,HF],[4.7,6.2,HF],[7.6,10.5,HF]],u))},
  real1:(g,t)=>caseShot(g,t),real2:(g,t)=>notesShot(g,t),
  setup:(g,t)=>{const u=t-LT(3);cam1Shot(g,t,'setup',u,zat([[0,1.45,[.35,.8,2.3]],[2.2,1.6,[.35,.8,2.4]],[3.2,3.4,[.4,.8,3.42]],[4.6,3.6,[.4,.8,3.42]],[5.4,3.2,SETF],[7.97,3.6,SETF]],u))},
  cam:(g,t)=>{const u=t-LT(4);cam1Shot(g,t,'cam',u,zat([[0,1.35,ROOM],[2.3,1.6,[.2,.75,3.0]],[3.6,6.5,HF],[7.78,8.2,HF]],u))},
  eyes:(g,t)=>{const u=t-LT(5);cam1Shot(g,t,'eyes',u,zat([[0,8.2,HF],[.45,1.5,[-.2,1.0,2.4]],[1.5,1.55,[-.7,1.0,1.9]],[2.3,5.2,HF],[3.4,7.5,HF],[4.5,11.5,HFE],[6.22,12.5,HFE]],u))},
  test:(g,t)=>{const u=t-LT(6);cam2Shot(g,t,'test',u,zat([[0,1.0,[0,.8,3.6]],[1.6,1.25,[.2,.85,3.3]],[4.03,1.5,[.1,.85,3.6]]],u))},
  proof:(g,t)=>{const u=t-LT(7);splitShot(g,t,u,zat([[0,4.5,HF],[7.87,6.5,HF]],u),zat([[0,1.35,[.15,.85,3.4]],[7.87,1.45,[.15,.85,3.4]]],u))},
  realize:(g,t)=>{const u=t-LT(8);cam2Shot(g,t,'realize',u,zat([[0,1.3,[.1,.85,3.5]],[.8,1.4,[.05,.8,3.7]],[3.0,7.5,TVC3],[4.49,9.2,TVC3]],u))},
  brother:(g,t)=>{const u=t-LT(9);cam2Shot(g,t,'brother',u,zat([[0,1.25,[-.1,.9,3.2]],[2.2,1.35,[-.15,.9,3.1]],[4.12,1.7,[-.2,.95,2.9]]],u))},
  climax:(g,t)=>{const u=t-LT(10);if(u>=C_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'climax',u,zat([[0,3.0,SIT],[.9,3.4,SIT],[1.5,6.2,SIT],[1.84,6.6,SIT],[1.85,1.45,[.75,1.0,1.8]],[2.2,1.45,[.8,1.05,1.7]],[3.3,1.55,[.95,1.3,1.3]],[3.6,1.75,UNDER],[4.3,1.9,UNDER]],u))},
  after:(g,t)=>{const u=t-LT(11);if(u<1.75){cam1Shot(g,t,'after',u,zat([[0,1.5,[.2,.6,2.6]],[1.75,2.0,[.35,.6,2.9]]],u));return}
    cam2Shot(g,t,'after2',u-1.75,zat([[0,1.6,[0,.55,2.95]],[3.84,2.2,[0,.55,2.95]]],u-1.75))},
  upload:(g,t)=>uploadShot(g,t),
  twist:(g,t)=>{const u=t-LT(13);cam1Shot(g,t,'twist',u,zat([[0,1.35,ROOM],[1.8,1.6,[.2,.75,3.0]],[4.4,5.0,HF],[5.38,5.6,HF]],u))},
  end:(g,t)=>{const u=t-LT(14);cam1Shot(g,t,'end',u,zat([[0,5.6,HF],[1.9,8.2,HF],[4.17,9.4,HF]],u))},
  last:(g,t)=>{const u=t-LT(15);if(u>=L_TITLE){titleCard(g,t,u-L_TITLE);return}if(u>=L_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'last',u,zat([[0,9.4,HF],[1.3,12.5,HFE],[2.19,13,HFE],[2.2,1.7,UNDER],[L_STATIC,2.05,[1.04,1.55,1.02]]],u),u>=L_JUMP?{}:{})}};
// ---------- la subida (pantalla del móvil, 2026) ----------
let THUMB=null;
function buildThumb(){if(THUMB)return;const [c,x]=OFF(TVW,TVH);const rs=roomState('eyes',4.8);const base=Object.assign({},CAM1,{F:CAM1.F*TVW/W*1.25});const K=cam3s(zoomCam(base,HFE,7),TVW,TVH);roomFrame(tvr,rs,K);
  x.filter='grayscale(1) contrast(1.3) brightness(1.08) blur(.6px)';x.drawImage(TVR,0,0);x.filter='none';x.font='22px VT';x.fillStyle='rgba(240,240,236,.9)';x.textAlign='left';x.fillText('CAM 1  DORMITORIO',16,30);x.textAlign='right';x.fillText('16-03-1999',TVW-16,30);x.fillText('03:07:13',TVW-16,52);THUMB=c}
function uploadShot(g,t){const u=t-LT(12);buildThumb();g.fillStyle='rgb(16,16,18)';g.fillRect(0,0,W,H);
  g.fillStyle='rgba(240,240,240,.92)';g.font='500 44px Inter';g.textAlign='left';g.fillText('←   Subir vídeo',60,150);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,185,W,2);
  // el título, que se escribe solo
  g.fillStyle='rgba(240,240,240,.55)';g.font='500 30px Inter';g.fillText('Título',60,262);
  const title='cinta 3  ·  16-03-1999  ·  dormitorio';const n=Math.floor(title.length*seg01(u,.15,1.4));g.fillStyle='rgba(250,250,250,.96)';g.font='500 40px Inter';g.fillText(title.slice(0,n)+(u<1.5&&Math.floor(u*3)%2?'|':''),60,322);
  g.fillStyle='rgba(255,255,255,.14)';g.fillRect(60,346,W-120,2);
  // la miniatura (la cinta del 16, a las 3:07)
  const tw=W-200,th=tw*.75,tx=100,ty=730;g.drawImage(THUMB,tx,ty,tw,th);g.strokeStyle='rgba(255,255,255,.2)';g.lineWidth=2;g.strokeRect(tx,ty,tw,th);
  // la barra de subida, debajo de los subtítulos
  const p=clamp(seg01(u,1.4,2.9)),by=1660;g.fillStyle='rgba(255,255,255,.15)';g.fillRect(60,by,W-120,14);g.fillStyle='rgba(235,235,235,.95)';g.fillRect(60,by,(W-120)*p,14);
  g.fillStyle='rgba(240,240,240,.85)';g.font='500 36px Inter';g.textAlign='left';g.fillText(p<1?`Subiendo…  ${Math.floor(p*100)}%`:'Publicado  ✓',60,by+70);
  g.textAlign='right';g.fillStyle='rgba(240,240,240,.5)';g.font='500 30px Inter';g.fillText('08/12/2026  22:41',W-60,by+70);
  // el dedo que le da al play
  if(u>2.95){const cx=tx+tw/2,cy=ty+th/2;g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.arc(cx+5,cy,95,0,7);g.fill();g.fillStyle='rgba(255,255,255,.92)';g.beginPath();g.moveTo(cx-30,cy-50);g.lineTo(cx+55,cy);g.lineTo(cx-30,cy+50);g.closePath();g.fill();
    if(u>3.2){g.fillStyle=`rgba(255,255,255,${.35*(1-seg01(u,3.2,3.6))})`;g.beginPath();g.arc(cx+10,cy,40+120*seg01(u,3.2,3.6),0,7);g.fill()}}
  SHOT={kind:'none'}}
// ---------- la cartela del final ----------
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'NO LA',830,200,k);big(g,'*MIRES*',1010,210,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 4/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 4 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
window.COVER_AT=LT(5)+6.0;
window.DATE=()=>'';
const CUTS=[1,2,3,4,6,7,8,9,10,11,12,13].map(LT).concat([LT(10)+C_SKIP,LT(11)+1.75,LT(15)+L_JUMP]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});const s=LT(10)+C_COVER;if(t>s-.05&&t<s+.25)a=Math.max(a,.3);return a};
window.TEXT_OFF=LT(15)+L_STATIC;

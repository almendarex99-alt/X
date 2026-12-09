// ================== PLANOS ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const zat=(list,u)=>({zoom:mixAt(list.map(([a,z])=>[a,z]),u),at:mixAt(list.map(([a,z,p])=>[a,p]),u)});
const WIDE=[.2,.75,.75],BTAB=[.35,.95,.93],HEAD1=[.3,.93,1.70],HEAD2=[.15,.93,1.62],BLADE=[.35,1.05,.95],PED=[PEDAL.x,.1,PEDAL.z],FLOORB=[.3,.25,-.1];
const SC={
  hook:(g,t)=>{const u=t-LT(0);cam1Shot(g,t,'hook',u,zat([[0,1.7,WIDE],[2.0,1.8,WIDE],[3.0,5.0,HEAD1],[4.5,5.2,HEAD1],[5.1,3.0,[-.4,.9,1.9]],[5.9,3.1,[-.35,.9,1.85]],[6.6,8.5,HEAD1],[8.0,9.0,HEAD1]],u))},
  real1:(g,t)=>sketchShot(g,t),real2:(g,t)=>notesShot(g,t),
  setup:(g,t)=>{const u=t-LT(3);cam1Shot(g,t,'setup',u,zat([[0,1.6,WIDE],[4.0,1.8,[.2,.9,.6]],[4.6,3.4,[.45,1.2,.35]],[5.8,3.4,[.45,1.2,.35]],[6.4,2.4,[.3,.9,.8]],[8.2,2.5,[.3,.9,.8]]],u))},
  jam:(g,t)=>{const u=t-LT(4);cam1Shot(g,t,'jam',u,zat([[0,1.7,WIDE],[1.0,1.8,WIDE],[1.5,3.0,[.35,1.0,.9]],[2.6,3.0,[.35,1.1,.7]],[3.8,3.8,[.35,1.0,.95]],[6.0,4.2,[.35,1.0,1.0]]],u))},
  drop:(g,t)=>{const u=t-LT(5);cam1Shot(g,t,'drop',u,zat([[0,4.2,[.35,1.0,1.0]],[.4,3.2,[.45,.6,.6]],[.62,3.6,BLADE],[1.4,5.5,[.32,.93,1.45]],[2.6,3.4,[.35,.9,.9]],[3.6,2.3,[.3,.55,.5]],[5.6,2.4,[.3,.5,.5]],[6.6,3.6,FLOORB],[8.8,3.8,FLOORB]],u))},
  call:(g,t)=>{const u=t-LT(6);cam1Shot(g,t,'call',u,zat([[0,2.0,[-.9,.8,1.2]],[1.3,3.0,[-.4,.9,1.9]],[2.1,3.1,[-.35,.9,1.85]],[2.6,8.5,HEAD1],[5.4,9.0,HEAD1]],u))},
  call2:(g,t)=>{const u=t-LT(7);cam1Shot(g,t,'call2',u,zat([[0,9.0,HEAD1],[.5,3.2,[-.35,.9,1.85]],[1.0,9.5,HEAD1],[2.6,9.5,HEAD1],[2.9,3.2,[-.35,.9,1.85]],[3.4,10,HEAD1],[4.9,10,HEAD1]],u))},
  after:(g,t)=>{const u=t-LT(8);cam1Shot(g,t,'after',u,zat([[0,1.6,WIDE],[1.4,1.7,WIDE],[3.3,4.0,[.35,.1,-.05]],[5.5,4.2,[.35,.1,-.05]]],u))},
  back:(g,t)=>{const u=t-LT(9);cam1Shot(g,t,'back',u,zat([[0,1.3,[-.6,.9,1.2]],[2.8,1.4,[-.6,.9,1.2]],[3.6,6.0,PED],[4.6,6.2,PED],[5.0,2.0,[-.4,1.0,1.1]],[5.6,2.0,[-.4,1.0,1.1]],[6.0,5.0,BTAB],[7.4,5.4,BTAB]],u))},
  walkie:(g,t)=>{const u=t-LT(10);cam2Shot(g,t,'walkie',u,zat([[0,1.0,[-.3,1.1,2.8]],[.4,1.0,[-.3,1.1,2.8]],[.9,2.4,[WALKIE[0],WALKIE[1]+.18,WALKIE[2]]],[1.4,1.0,[-.3,1.1,2.8]],[3.7,1.0,[-.3,1.1,2.8]],[4.3,2.0,[.25,1.05,2.85]],[6.8,2.1,[.25,1.05,2.85]]],u))},
  go:(g,t)=>{const u=t-LT(11);cam2Shot(g,t,'go',u,zat([[0,2.1,[.25,1.05,2.85]],[1.2,1.0,[-.3,1.1,2.8]],[3.6,1.0,[-.3,1.1,2.8]]],u))},
  climax:(g,t)=>{const u=t-LT(12);if(u>=X_STATIC){lostSignal(g,t,1);return}cam1Shot(g,t,'climax',u,zat([[0,1.5,WIDE],[3.6,1.7,WIDE],[4.4,2.8,[.2,1.0,.55]],[6.6,3.2,[.2,1.0,.75]],[7.8,3.8,[.2,1.0,.9]],[8.2,4.2,[.45,.5,.5]],[8.6,3.8,[.2,1.0,.95]],[9.2,2.2,WIDE],[9.9,2.3,WIDE],[10.6,8.0,HEAD2],[11.3,8.5,HEAD2]],u))},
  twist:(g,t)=>{const u=t-LT(13);cam1Shot(g,t,'twist',u,zat([[0,1.6,[-.6,.7,.4]],[1.5,1.7,[-.6,.7,.4]],[2.4,9.0,HEAD2],[4.9,9.5,HEAD2]],u))},
  end:(g,t)=>{const u=t-LT(14);cam1Shot(g,t,'end',u,zat([[0,1.5,WIDE],[3.0,1.6,WIDE],[9.89,6.0,HEAD2]],u));if(u>E_NAME)nameTitle(g,t,u-E_NAME)},
  last:(g,t)=>{const u=t-LT(15),v=u+9.89;if(v>=E_TITLE){titleCard(g,t,v-E_TITLE);return}if(v>=E_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'last',u,zat([[0,6.0,HEAD2],[.6,6.2,HEAD2],[1.2,10,HEAD2],[2.3,10.5,HEAD2]],u));nameTitle(g,t,v-E_NAME)}};
// el nombre, como un título del grabador (aparece letra a letra)
function nameTitle(g,t,k){const s='AITOR',n=Math.min(s.length,Math.floor(k/.16)+1);const fi=Math.floor(t*25),jit=hash(fi)>.85?(hash(fi*1.3)-.5)*16:0;g.save();g.font='230px VT';g.textAlign='center';g.shadowColor='rgba(0,0,0,.95)';g.shadowBlur=12;
  g.fillStyle='rgba(245,244,238,.95)';g.fillText(s.slice(0,n)+(n<s.length&&fi%2?'_':''),W/2+jit,1290);g.restore()}
// rótulos de las voces de la escena (las que no dice el narrador)
const VOX=[[LT(0)+5.34,'—¡Íñigo!'],[LT(6)+1.6,'—¡Íñigo!'],[LT(7)+.6,'—¡ÍÑIGO!'],[LT(7)+2.9,'—Íñigo…'],[LT(10)+4.25,'WALKIE: —Aitor.'],[LT(10)+5.75,'WALKIE: —Aitor.'],[LT(11)+2.7,'WALKIE: —Aitor…'],[LT(13)+1.85,'—¿Aitor?']];
function voxDraw(g,t){VOX.forEach(([a,s])=>{const k=t-a;if(k<0||k>1.15)return;g.save();g.globalAlpha=clamp(k/.08)*clamp((1.15-k)/.15);g.font='64px VT';g.textAlign='center';g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.9)';g.lineWidth=8;g.strokeText(s,W/2,1380);g.fillStyle='rgba(255,238,120,.97)';g.fillText(s,W/2,1380);g.restore()})}
// la cartela del final: el título y el número del capítulo
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'DI MI',830,200,k);big(g,'*NOMBRE*',1010,210,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 3/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 3 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
// los rótulos de las voces van por encima de todo lo del plano
Object.keys(SC).forEach(k=>{const f=SC[k];SC[k]=(g,t)=>{f(g,t);if(SHOT&&SHOT.kind!=='none')voxDraw(g,t)}});
window.COVER_AT=LT(0)+7.0;
window.DATE=()=>'';
const CUTS=[1,2,3,4,8,9,10,12,13,14].map(LT);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(15)+E_STATIC-9.89;

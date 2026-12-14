// ================== PLANOS ==================
const mixAt=(list,u)=>{// [[u0,valor],...] con transiciones suaves entre valores (números o puntos)
  if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const P_DIR=[.64,1.25,2.45];
const SC={
  hook:(g,t)=>{const u=t-LT(0)+OFF0;cam1Shot(g,t,'n3',u,{zoom:mixAt([[-.3,1.55],[1.5,1.65],[3.3,1.8],[4.6,2.0],[6.2,1.85],[7.9,1.6]],u),at:mixAt([[-.3,[.3,.75,3.15]],[4.6,[.32,.85,3.0]],[6.6,[.25,.6,2.8]]],u)})},
  real1:(g,t)=>mapShot(g,t),
  letters:(g,t)=>lettersShot(g,t),
  note:(g,t)=>noteShot(g,t),
  cams:(g,t)=>{if(t<T_SET2){const u=t-LT(4);cam1Shot(g,t,'set1',u,{zoom:mixAt([[0,1.0],[1.4,1.12]],u),at:[.2,1.0,2.6]});return}
    const u=t-T_SET2;cam2Shot(g,t,'set2',u,{zoom:mixAt([[0,1.0],[1.2,1.0],[2.6,1.7],[4,1.75]],u),at:'mon',monMo:'set1',monU:u+51})},
  flash:(g,t)=>{const u=t-LT(5);cam1Shot(g,t,'flash',u,{zoom:mixAt([[0,1.1],[1.5,1.25],[4.5,1.4]],u),at:[.45,1.0,2.85]})},
  turn:(g,t)=>{const u=t-LT(6);cam1Shot(g,t,'turn',u,{zoom:mixAt([[0,1.7],[1.4,2.3],[3.3,3.0],[5.4,3.2]],u),at:u<1.4?'doll':'head'})},
  prints:(g,t)=>printsShot(g,t),
  wrists:(g,t)=>{const u=t-LT(8);cam2Shot(g,t,'wrist',u,{zoom:mixAt([[0,1.0],[1.9,1.05],[2.4,1.85],[4.6,1.95]],u),at:mixAt([[0,[-.4,1.1,1.4]],[2.0,[-.75,1.15,1.05]]],u),monMo:'monW',monU:u})},
  letter:(g,t)=>{const u=t-LT(9);cam1Shot(g,t,'letter',u,{zoom:mixAt([[0,1.15],[2.0,1.45],[4.5,1.55]],u),at:[.5,1.25,2.9]})},
  inside:(g,t)=>{const u=t-LT(10);cam1Shot(g,t,'inside',u,{zoom:mixAt([[0,1.7],[.9,1.75],[1.25,2.5],[2.9,2.7],[3.3,2.3],[5.8,2.5]],u),at:u<.95?'top':u<3.1?'hands':'lock'})},
  stand:(g,t)=>{const u=U11(t);cam2Shot(g,t,'gar3',u,{zoom:mixAt([[0,1.0],[.9,1.0],[1.8,3.4],[3.9,3.6]],u),at:'mon',monMo:'n3',monU:u})},
  open:(g,t)=>{const u=U12(t);cam1Shot(g,t,'n3',u,{zoom:mixAt([[4.95,1.75],[5.9,1.65],[6.9,1.2],[8.4,1.0]],u),at:mixAt([[4.95,[.3,.8,3.0]],[6.4,[.1,.6,2.6]],[8.0,[-.6,.6,1.7]]],u)})},
  fall:(g,t)=>{const u=U13(t);if(u>=N3_STATIC){lostSignal(g,t,1);return}cam1Shot(g,t,'n3',u,{zoom:1})},
  morning:(g,t)=>{const u=t-LT(14);cam1Shot(g,t,'morn',u,{zoom:mixAt([[0,1.4],[2.0,2.0],[3.4,2.6],[6.4,2.7]],u),at:u<2?'doll':'head'})},
  end:(g,t)=>{const u=t-LT(15);if(u>=TITLE_AT){titleCard(g,t,u-TITLE_AT);return}if(u>=END_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'last',u,{zoom:mixAt([[0,1.6],[3,2.3],[5.8,2.7],[7.2,3.4],[8,3.5]],u),at:u<5.6?'doll':'head'})}};
// la cartela del final: el título y el número del capítulo
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'NO LE HAGAS',830,170,k);big(g,'*FOTOS*',1010,200,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 1/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 1 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
window.COVER_AT=LT(13)+(15.55-OFF13);
window.DATE=()=>'';
const CUTS=[...[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(LT),T_SET2,LT(13)+N3_STATIC-OFF13,LT(15)+END_STATIC,LT(15)+TITLE_AT];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(15)+END_STATIC;

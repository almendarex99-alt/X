// ================== PLANOS ==================
const mixAt=(list,u)=>{if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
const SC={
  hook:(g,t)=>{const u=t-LT(0);cam1Shot(g,t,'hook',u,{zoom:mixAt([[0,1.0],[2.3,1.05],[3.5,1.55],[5.4,1.75],[7.0,2.0]],u),at:mixAt([[0,[.6,1.6,9.5]],[2.3,[-1.6,1.0,10.0]],[3.5,[-3.0,.5,10.2]],[5.4,[-1.6,.4,8.8]],[7.0,[-.6,.5,8.7]]],u)})},
  setup:(g,t)=>{const u=t-LT(4);cam1Shot(g,t,'set1',u,{zoom:mixAt([[0,1.0],[3.4,1.1]],u),at:[1.5,1.6,8.6]})},
  own:(g,t)=>{const u=t-LT(5);cam1Shot(g,t,'own',u,{zoom:mixAt([[0,1.0],[4.6,1.0],[5.4,1.45]],u),at:'yard'})},
  night:(g,t)=>{const u=t-LT(6);cam1Shot(g,t,'night',u,{zoom:mixAt([[0,1.0],[1.5,1.0],[2.6,1.35],[4.6,1.45],[5.4,2.1],[6.5,2.2]],u),at:mixAt([[0,[.6,1.6,9.5]],[1.5,[-1.6,1.0,10.0]],[2.6,[-2.8,.5,9.8]],[4.6,[-1.4,.4,8.7]],[5.4,[-.5,.5,8.8]]],u)})},
  leave:(g,t)=>{const u=t-LT(11);cam1Shot(g,t,'leave',u,{zoom:1.0})},
  morning:(g,t)=>{const u=t-LT(13);cam1Shot(g,t,'morning',u,{zoom:mixAt([[0,1.0],[.8,1.0],[1.6,2.2],[2.9,2.3],[3.5,1.4],[5.6,1.5],[6.2,3.0]],u),at:mixAt([[0,[2.7,7.4,11]],[2.9,[2.8,7.5,11]],[3.4,[2.0,.3,7.8]],[5.6,[2.0,.3,7.8]],[6.2,[2.6,0,7.6]]],u)})},
  end:(g,t)=>{const u=t-LT(14);if(u>=E_TITLE){titleCard(g,t,u-E_TITLE);return}if(u>=E_STATIC){lostSignal(g,t,1);return}
    if(u<E_CUT){cam1Shot(g,t,'endDay',u,{zoom:mixAt([[0,1.0],[4.2,1.25]],u),at:'door'});return}
    cam1Shot(g,t,'endNight',u,{zoom:mixAt([[E_CUT,1.0],[E_OUT[0],1.0],[E_BACK[1],1.0],[E_TOCAM[0],1.0],[E_STATIC,1.3]],u),at:[1.2,1.0,7.0]})}};
SC.setup=(g,t)=>{const u=t-LT(4);if(u<5.85){cam1Shot(g,t,'set1',u,{zoom:mixAt([[0,1.0],[3.4,1.1]],u),at:[1.5,1.6,8.6]});return}cam2Shot(g,t,'set2',u-5.85,{zoom:1.0})};
SC.inside=(g,t)=>{const u=t-LT(7);cam2Shot(g,t,'inside',u,{zoom:mixAt([[0,1.0],[.7,1.0],[1.4,2.1],[1.95,2.15],[2.45,1.0],[4.4,1.0],[5.4,1.3],[6.6,1.75],[8.1,1.75],[8.6,1.2]],u),at:mixAt([[0,'lock'],[2.0,[.55,1.3,4.25]],[2.45,[-.4,1.3,3.0]],[4.4,[-.4,1.3,3.0]],[5.4,[-1.3,1.6,2.6]],[6.6,[-1.42,3.3,3.15]],[8.1,[-1.42,3.3,3.15]],[8.6,[-.3,2.2,3.0]]].map(([a,b])=>[a,b==='lock'?[.55,1.3,4.25]:b]),u)})};
SC.hatch=SC.inside;
SC.keys=(g,t)=>{const u=t-LT(9);cam2Shot(g,t,'keys',u,{zoom:mixAt([[0,2.5],[1.1,2.5],[1.9,1.0],[3.2,1.0],[3.9,1.9]],u),at:mixAt([[0,[-.62,1.42,4.25]],[1.1,[-.62,1.42,4.25]],[1.9,[-.4,1.3,3.0]],[3.2,[-.4,1.3,3.0]],[3.9,[-1.0,.8,3.15]]],u)})};
SC.guards=(g,t)=>{const u=t-LT(10);cam2Shot(g,t,'guards',u,{zoom:mixAt([[0,1.0],[1.3,1.0],[2.1,1.55],[3.6,1.55],[4.1,1.0],[5.7,1.0],[6.3,1.7],[7.6,1.7]],u),at:mixAt([[0,[-.4,1.3,3.0]],[1.3,[-.4,1.3,3.0]],[2.1,[-1.42,3.1,3.0]],[3.6,[-1.42,3.1,3.0]],[4.1,[-.4,1.3,3.0]],[5.7,[-.4,1.3,3.0]],[6.3,[-1.0,.3,1.7]]],u)})};
SC.climax=(g,t)=>{const u=t-LT(12);if(u>=C_STATIC){lostSignal(g,t,1);return}cam2Shot(g,t,'climax',u,{zoom:mixAt([[0,1.0],[3.5,1.0],[4.2,1.6],[5.8,1.6],[6.5,1.2],[8.4,1.2],[8.9,1.0],[9.35,1.0],[9.75,2.0],[10.05,2.0],[10.6,1.35]],u),at:mixAt([[0,[-.4,1.3,3.0]],[3.5,[-.4,1.3,3.0]],[4.2,[-1.42,3.2,3.1]],[5.8,[-1.42,3.2,3.1]],[6.5,[-1.3,1.6,2.6]],[8.4,[-1.1,.6,2.0]],[8.9,[-.4,1.3,3.0]],[9.35,[-.4,1.3,3.0]],[9.75,[.55,1.3,4.25]],[10.05,[.55,1.3,4.25]],[10.6,[.25,1.0,4.2]]],u)})};
SC.real1=(g,t)=>farmShot(g,t);SC.real2=(g,t)=>atticShot(g,t);SC.real3=(g,t)=>neighShot(g,t);
// la cartela del final: el título y el número del capítulo
function titleCard(g,t,k){const fi=Math.floor(t*25);g.fillStyle='#050505';g.fillRect(0,0,W,H);g.save();g.globalAlpha=.16;g.drawImage(NZ11[fi%4],0,0,230,420,0,0,W,H);g.restore();
  g.fillStyle='rgba(0,0,0,.35)';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,3);
  const jit=k<.25&&hash(fi)>.4?(hash(fi*1.3)-.5)*30:0;g.save();g.translate(jit,0);big(g,'NINGUNA',830,180,k);big(g,'*VOLVÍA*',1010,200,k-.12);g.restore();
  if(k>.5){g.save();g.globalAlpha=clamp((k-.5)/.3);g.font='150px VT';g.textAlign='center';g.fillStyle='rgba(240,240,236,.95)';g.shadowColor='rgba(0,0,0,.9)';g.shadowBlur=8;g.fillText('Nº 2/100',W/2,1250);
    g.font='56px VT';g.fillStyle='rgba(240,240,236,.62)';g.fillText('CINTA 2 DE 100',W/2,1330);g.restore()}
  SHOT={kind:'none'}}
window.COVER_AT=LT(6)+4.75;
window.DATE=()=>'';
const CUTS=[...[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(LT)];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(14)+E_STATIC;

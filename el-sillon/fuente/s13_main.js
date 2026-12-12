// ================== PLANOS ==================
const mixAt=(list,u)=>{// [[u0,valor],...] con transiciones suaves entre valores (números o puntos)
  if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
// puntos fijos para encuadrar la noche del final (el sillón ya no se mueve hasta el final)
const P_SEAT=chT(CHL)(0,.48,.05),P_HEAD=skJoints(proneP(BODY_P[0],BODY_P[1],BODY_Y,{up:.5}),MANC).head,P_BOTH=vM(P_SEAT,P_HEAD,.5),P_WIDE=[.2,.5,3.15];
// el micrófono de la cámara 1 en la noche del final: ruido de fondo, los golpes y la voz
function micLevel(t){const u=UTH(t),v=t-LT(14);let a=.05+.05*hash(Math.floor(t*12));const hit=(t0,amp,dec=6)=>{const d=u-t0;if(d>=0)a=Math.max(a,amp*Math.exp(-d*dec))};
  hit(TH_POP,.5);hit(TH_SHUD[0],.35,3);hit(TH_LURCH[1],.9);hit(TH_FLY[1],1);hit(TH_BACK[1],.75);hit(TV_SINK[0],.3,3);
  const tq=u-TV_Q;if(tq>-.05&&tq<2.3)a=Math.max(a,envAt('q13',tq+.04));
  [TE_PULL[0],TE_PULL2[0]].forEach(t0=>{const d=v-t0-.1;if(d>=0)a=Math.max(a,.85*Math.exp(-d*6))});{const d=v-TE_SNAP;if(d>=0)a=Math.max(a,1*Math.exp(-d*4))}return a}
// la segunda noche (gancho y línea 6): misma grabación, distintos zooms
function n2Shot(g,t,u,mode){const zoom=mode==='hook'?mixAt([[0,1.0],[.8,1.05],[2.0,1.45],[2.4,1.5],[3.4,1.85],[4.05,1.9],[4.3,2.55],[5.9,2.8]],u):mixAt([[.6,1.0],[1.0,1.02],[2.0,1.45],[2.4,1.5],[3.4,1.85],[4.05,1.9],[4.3,2.55],[6.3,2.9]],u);
  cam1Shot(g,t,'n2',u,{zoom,at:u<4.1?'chair':'seat'})}
const SC={
  hook:(g,t)=>n2Shot(g,t,t-LT(0),'hook'),
  police:(g,t)=>stmShot(g,t),
  tape:(g,t)=>tapeShot(g,t),
  ad:(g,t)=>adShot(g,t),
  cams:(g,t)=>{if(t<T_SET2){const u=t-LT(4);cam1Shot(g,t,'set1',u,{zoom:mixAt([[0,1.15],[1.4,1.2],[2.3,1.55]],u),at:mixAt([[0,[.75,.8,3.25]],[1.8,[.3,1.35,2.95]]],u)});return}
    camHShot(g,t,'set2',t-T_SET2,{zoom:1.05,at:[.2,1.0,2.4]})},
  first:(g,t)=>{if(t<T_M1){const u=t-LT(5);cam1Shot(g,t,'n1',u,{zoom:mixAt([[0,1.0],[1.4,1.25],[2.3,1.9]],u),at:'legs'});return}
    const u=t-T_M1;cam1Shot(g,t,'m1',u,{zoom:mixAt([[0,1.7],[.6,3.2],[2.6,3.6]],u),at:(()=>{const p=chT(CH1)(-.36,.02,0);return [p[0]+.035,.02,p[2]-.05]})()})},
  sat:(g,t)=>n2Shot(g,t,t-LT(6)+N2_L6,'sat'),
  hall:(g,t)=>{const u=t-LT(7);camHShot(g,t,'n3',u,{zoom:mixAt([[0,1.0],[2.4,1.0],[2.95,1.35],[4.4,1.5]],u),at:'chair'})},
  street:(g,t)=>{if(t<T_RAIN){const u=t-LT(8);camHShot(g,t,'drag',u,{zoom:mixAt([[0,1.05],[2.2,1.2]],u),at:[0,.9,3.2]});return}
    const u=t-T_RAIN;cam1Shot(g,t,'rain',u,{zoom:mixAt([[0,1.35],[2.2,1.8]],u),at:chT(CH0)(0,.25,.1)})},
  back:(g,t)=>{const u=t-LT(9);camHShot(g,t,'back',u,{zoom:mixAt([[0,1.15],[.6,1.7],[1.95,1.7],[2.6,1.2],[3.3,1.0],[4.9,1.0],[5.5,1.55],[6.0,1.65]],u),at:u<2.3?[.25,1.12,3.6]:u<4.9?[0,.9,3.3]:'chair'})},
  chain:(g,t)=>{if(t<T_CH){const u=t-LT(10);cam1Shot(g,t,'ret',u,{zoom:mixAt([[0,1.5],[1.17,1.8]],u),at:'chair'});return}
    const u=t-T_CH;cam1Shot(g,t,'chain',u,{zoom:mixAt([[0,1.6],[.5,2.7],[3.0,3.0]],u),at:'chain'})},
  sit:(g,t)=>{const u=t-LT(11);cam1Shot(g,t,'sit',u,{zoom:mixAt([[0,1.3],[1.3,1.4],[3.3,1.6],[4.8,1.75]],u),at:'man'})},
  throw:(g,t)=>{const u=UTH(t);cam1Shot(g,t,'thr',u,{zoom:mixAt([[0,1.55],[.9,1.55],[1.5,1.15],[3.8,1.15],[4.3,1.45]],u),at:mixAt([[0,P_SEAT],[1.5,P_WIDE],[3.8,P_WIDE],[4.3,P_BOTH]],u),audio:micLevel(t)})},
  voice:(g,t)=>{const u=UTH(t);cam1Shot(g,t,'thr',u,{zoom:mixAt([[5.25,1.45],[5.45,2.5],[6.5,2.5],[6.9,1.8],[8.5,1.8],[8.8,2.35],[11.2,2.7]],u),at:mixAt([[5.25,P_BOTH],[5.45,P_SEAT],[6.5,P_SEAT],[6.9,P_HEAD],[8.5,P_HEAD],[8.8,P_SEAT]],u),audio:micLevel(t)})},
  end:(g,t)=>{const v=t-LT(14),u=UTH(t);if(v>=TE_STATIC){lostSignal(g,t,1);return}
    cam1Shot(g,t,'thr',u,{zoom:mixAt([[0,2.7],[.9,1.25],[3.9,1.3],[4.4,1.55],[5.9,1.6],[6.4,1.7],[7.4,1.75]],v),at:mixAt([[0,P_SEAT],[.9,P_WIDE],[3.9,P_WIDE],[4.4,P_BOTH],[6.4,P_BOTH]],v),audio:micLevel(t)})}};
window.COVER_AT=LT(6)+4.6;
window.DATE=()=>'';
const CUTS=[...[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(LT),T_SET2,T_M1,T_RAIN,T_CH,LT(14)+TE_STATIC];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(14)+TE_STATIC;

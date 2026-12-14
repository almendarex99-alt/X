// ================== PLANOS ==================
DAYS.n1.s0=hms(3,9,59);
const FP=id=>[FACES[id].x,0,FACES[id].z];
// plano de la cámara 1: momento (mo), segundos dentro de ese momento (u), zoom del grabador sobre un punto (at)
function cam1Shot(g,t,mo,u,o={}){const z=o.zoom||1;const ks=kState(mo,u,o);const {K}=kitchenFrame(rc1,ks,CAM1);const src=digiZoom(RC1,K,o.at||[-.3,.3,2.3],z);
  const ir=ks.mode==='ir';cctv(g,src,t,{soft:.6,con:ir?1.28:1.16,br:ir?1.12:1.04,flash:ks.flash,noise:ir?.18:.13});
  SHOT={kind:'cctv',cam:1,place:'COCINA',date:DAYS[mo].date,sec:o.clock??ks.clock,zoom:z,ir,lapse:o.lapse};return ks}
const hookU=t=>HOOK_U0+(t-LT(0));
// montaje de las noches: «Tapé el agujero» (18-04, con luz) y luego una cara cada noche, a las 03:10
const MSEG=[0,1.3,2.1,2.85,3.5,4.15].map(x=>WT(12,x)),MNAME=['fill','m1','m2','m3','m4','m5'],MFACE=[null,'R1','F2','F3','F4','F5'];
function montage(g,t){let i=0;for(let j=0;j<MSEG.length;j++)if(t>=MSEG[j])i=j;const mo=MNAME[i],u=t-MSEG[i],end=i<5?MSEG[i+1]:LE(12),dur=end-MSEG[i];
  if(i===0){cam1Shot(g,t,'fill',u+.4);return}
  // cada noche la cara sale en pocos segundos de grabación: la cinta va acelerada (▶▶) y el reloj salta
  const k=clamp(u/(dur-.12));MFORM=()=>ease(clamp(k*1.15));const lap=i<5;const id=MFACE[i];
  cam1Shot(g,t,mo,u*(lap?40:1),{lapse:lap?'x40':null,zoom:i===5?lerp(1.5,1.0,ez(t,MSEG[5]+.3,LE(12)-.4)):1.5,at:i===5?[-.4,0,2.0]:vM(FP(id),[-.35,0,2.0],.35)})}
const SC={
  hook:(g,t)=>{const u=hookU(t);cam1Shot(g,t,'n6',u,{zoom:lerp(1,2.5,ez(t,LT(0)+.5,LT(0)+3.6)),at:vA(FP('F6'),[0,0,.02])})},
  news:(g,t)=>clippingShot(g,t),
  belmez:(g,t)=>diagramShot(g,t),
  rent:(g,t)=>cam1Shot(g,t,'rent',t-LT(3)),
  cams:(g,t)=>cam2Shot(g,t,'cams',t-LT(4),{zoom:lerp(1,2.3,ez(t,WT(4,C_LOOK+.05),WT(4,C_LOOK+.75))),at:'head'}),
  stain:(g,t)=>cam1Shot(g,t,'stain',t-LT(5),{zoom:lerp(1,1.6,ez(t,WT(5,2.6),WT(5,4.2))),at:FP('F1')}),
  eyes:(g,t)=>cam1Shot(g,t,'eyes',t-LT(6),{zoom:lerp(1.3,2.7,ez(t,LT(6),WT(6,1.6))),at:FP('F1')}),
  pick:(g,t)=>{const c=WT(7,P_CUT);if(t<c)cam1Shot(g,t,'pick',t-LT(7),{zoom:1.25,at:[-.7,.6,2.6]});else cam1Shot(g,t,'trowel',t-c,{zoom:lerp(1.25,1.7,ez(t,c,LE(7))),at:FP('F1')})},
  night:(g,t)=>{const c=WT(8,N1_CUT);if(t<c){cam2Shot(g,t,'rec',t-LT(8));return}cam1Shot(g,t,'n1',t-c,{zoom:lerp(1.2,2.7,ez(t,WT(8,2.4),WT(8,4.4))),at:FP('F1')})},
  dig:(g,t)=>{const u=t-LT(9),D=DAYS.dig;const lap=u<DG_LAPSE;const clock=lap?D.s0+Math.floor(u/DG_LAPSE*DG_STEPS)*742+(u%(DG_LAPSE/DG_STEPS))*30:hms(11,20,41)+(u-DG_LAPSE);
    cam1Shot(g,t,'dig',u,{clock,lapse:lap?'x360':null,zoom:lap?1.3:lerp(1.3,1.9,ez(t,WT(9,DG_HIT),WT(9,DG_HIT+.8))),at:[HX,-.2,HZ]})},
  bones:(g,t)=>{const u=t-LT(10);cam1Shot(g,t,'bones',u,{zoom:lerp(1.4,2.6,ez(t,WT(10,.6),WT(10,2.0)))*(1-0)-(lerp(0,1.0,ez(t,WT(10,3.4),WT(10,5.0)))),at:vM([HX,.1,HZ-.15],BN_SK2,ez(t,WT(10,2.5),WT(10,3.3)))})},
  guardia:(g,t)=>{const u=t-LT(11);const k=ez(t,WT(11,2.2),WT(11,3.2));cam1Shot(g,t,'sack',u,{zoom:lerp(1.2,2.6,k),at:vM([.3,.4,2.6],[.05,.05,3.15],k)})},
  more:(g,t)=>montage(g,t),
  sixth:(g,t)=>{const k1=ez(t,LT(13)+.3,LT(13)+1.5),k2=ez(t,LT(13)+1.55,LT(13)+1.95);cam2Shot(g,t,'n6',t-LT(13),{zoom:lerp(lerp(1,2.6,k1),1.35,k2),at:k2>0?'mid':'tv'})},
  mine:(g,t)=>cam1Shot(g,t,'n6',t-LT(13),{zoom:3.3,at:vA(FP('F6'),[.0,0,.02])}),
  rule:(g,t)=>cam1Shot(g,t,'n6',t-LT(13),{zoom:lerp(3.3,1.2,ez(t,LT(15),WT(15,2.6))),at:vM(vA(FP('F6'),[0,0,.02]),[(GRAVE.x0+GRAVE.x1)/2,0,(GRAVE.z0+GRAVE.z1)/2],ez(t,LT(15),WT(15,2.6)))}),
  end:(g,t)=>{if(t<END_CUT){cam1Shot(g,t,'n6',t-LT(13),{zoom:lerp(1.2,1.45,ez(t,WT(16,.5),END_CUT)),at:[(GRAVE.x0+GRAVE.x1)/2,0,(GRAVE.z0+GRAVE.z1)/2]})}else{const E2=END_CUT+.95;if(t>=E2-.02&&t<E2+.3){lostSignal(g,t,2);return}
    if(t<E2)cam2Shot(g,t,'n6',t-LT(13),{zoom:lerp(1.15,1.3,ez(t,END_CUT,E2)),at:'head'});
    else if(t<E3)cam2Shot(g,t,'n6',t-LT(13),{zoom:lerp(1.2,1.32,ez(t,E2,E3)),at:'tv'});
    else{// la cocina, media hora después: él, de pie al borde de su tumba; al final levanta la cabeza hacia la cámara
      const u=t-LT(13);cam1Shot(g,t,'n6',u,{man:manGraveEnd(t-E3),clock:DAYS.n6.s0+u+N6_JUMP,zoom:lerp(1.45,2.2,ez(t,E3,DUR-.2)),at:[-.62,1.0,1.8]})}}}};
const END_CUT=LT(13)+U6_SINK+1.5,E3=END_CUT+.95+.3+.8;
window.COVER_AT=LT(0)+3.9;
window.DATE=()=>'';
const CAMCUTS=[1,2,3,4,5,6,7,8,9,10,11,12,13,14].map(LT);
const CUTS=[WT(7,P_CUT),WT(8,N1_CUT),...MSEG.slice(1),END_CUT,LT(13)+U6_SINK,...CAMCUTS,END_CUT+.93,END_CUT+1.25];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach((c,i)=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*(i===9?.7:.45))});return a};
window.TEXT_OFF=WT(16,2.35);

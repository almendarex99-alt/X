// ================== PLANOS ==================
const HEADG=[.9,1.62,5.15],HEADF=[FIG3[0],2.0,FIG3[1]];
const hookU=t=>HOOK_U0+(t-LT(0));
// las cintas: la figura en todas, cada noche más cerca (los objetivos del zoom son las cabezas de verdad)
const headAt=(n,u,who)=>{const G=guardTaller(n,u);if(who==='g')return G?G.J.head:HEADG;const F=greyTaller(n,u,G);return F?F.head:HEADF};
const MT1=WT(10,1.62);
function montage(g,t){if(t<MT1){const u=N2_TURN+.5+(t-LT(10));cam1Shot(g,t,2,u,{zoom:lerp(1.5,1.9,ez(t,LT(10),MT1)),at:vM(headAt(2,u,'f'),[.65,1.4,5.0],.25),tape:1,vcr:'PLAY'});return}
  const u=-1.1+(t-MT1),hg=headAt(3,u,'g'),hf=headAt(3,u,'f'),k=ez(t,WT(10,2.6),LE(10));cam1Shot(g,t,3,u,{zoom:lerp(1.25,2.3,k),at:vM(vM(hg,hf,.5),hf,.3*k),tape:1,vcr:'PLAY'})}
const SC={
  hook:(g,t)=>{const u=hookU(t),hg=headAt(3,u,'g'),hf=headAt(3,u,'f');cam1Shot(g,t,3,u,{zoom:lerp(1,2.15,ez(t,LT(0)+.9,LT(0)+5.3)),at:vM(vM(hg,hf,.5),hf,ez(t,LT(0)+3.8,LT(0)+5.6)*.4)})},
  tandy:(g,t)=>articleShot(g,t),
  hz:(g,t)=>scopeShot(g,t),
  job:(g,t)=>cam1Shot(g,t,1,nU(1,t),{zoom:lerp(1,1.3,ez(t,WT(3,3.7),WT(3,5.4))),at:[FAN.x-.4,FAN.y-.5,FAN.z-.4]}),
  dread:(g,t)=>cam1Shot(g,t,2,nU(2,t)),
  turn:(g,t)=>cam1Shot(g,t,2,nU(2,t)),
  vise:(g,t)=>cam1Shot(g,t,3,nU(3,t),{zoom:lerp(1,2.6,ez(t,WT(6,.5),WT(6,2.7))),at:[BLADE.x,BLADE.y0+.15,BLADE.z]}),
  off:(g,t)=>{const z=t<WT(7,1.1)?lerp(2.6,1.5,ez(t,LT(7)-.3,WT(7,.3))):t<WT(7,2.6)?lerp(1.5,2.6,ez(t,WT(7,1.1),WT(7,1.8))):lerp(2.6,1.0,ez(t,WT(7,2.75),WT(7,3.9)));
    const at=t<WT(7,1.1)?vM([BLADE.x,BLADE.y0+.15,BLADE.z],[ISO.x+.3,1.3,5.6],ez(t,LT(7)-.3,WT(7,.3))):[BLADE.x,BLADE.y0+.15,BLADE.z];cam1Shot(g,t,3,nU(3,t),{zoom:z,at})},
  tapes:(g,t)=>cam3Shot(g,t,5,nU(5,t),{zoom:lerp(1,1.5,ez(t,WT(8,2.0),LE(8))),at:[MONP.cx,MONP.y0+.2,MONP.z0]}),
  noeyes:(g,t)=>{const u=2.4+(t-LT(9));cam1Shot(g,t,1,u,{zoom:lerp(1,2.3,ez(t,WT(9,.9),WT(9,2.1))),at:vM([.8,1.4,4.6],headAt(1,u,'f'),ez(t,WT(9,.9),WT(9,2.1))),tape:1,vcr:'PLAY'})},
  closer:(g,t)=>montage(g,t),
  letme:(g,t)=>{const u=-1.1+(LE(10)-MT1),hg=headAt(3,u,'g'),hf=headAt(3,u,'f');cam1Shot(g,t,3,u,{zoom:lerp(2.3,2.75,ez(t,WT(11,1.9),WT(11,2.9))),at:vM(vM(hg,hf,.5),hf,.3+.5*ez(t,WT(11,1.9),WT(11,2.9))),tape:1,vcr:'PAUSA'})},
  tonight:(g,t)=>cam1Shot(g,t,6,nU(6,t),{zoom:lerp(1,1.35,ez(t,WT(12,.3),WT(12,1.6)))*(1-0)+0,at:[.6,1.6,TZ1-.3]}),
  cold:(g,t)=>cam3Shot(g,t,6,nU(6,t)),
  chair:(g,t)=>cam3Shot(g,t,6,nU(6,t),{zoom:lerp(1,3.2,ez(t,WT(14,.9),WT(14,2.7))),at:[MONP.cx,MONP.y0+.21,MONP.z0]}),
  end:(g,t)=>{const u=nU(6,t);if(u>=N6_LOST){lostSignal(g,t,3);return}
    let z=lerp(3.2,1.0,ez(t,LT(15),LT(15)+.55)),at=[MONP.cx,MONP.y0+.2,MONP.z0];if(u>=N6_LOOK){const F=greyCtrl(6,u,guardCtrl(6,u));z=2.35;at=F.head}
    cam3Shot(g,t,6,u,{zoom:z,at});
    // al mirar a la cámara, la imagen tiembla (19 Hz, como si el infrasonido volviera)
    if(u>N6_LOOK){const a=ez(u,N6_LOOK,N6_LOOK+1.2)*9,dy=Math.sin(t*19*Math.PI*2)*a,dx=Math.cos(t*19*Math.PI*2*1.3)*a*.4;g.drawImage(g.canvas,dx,dy)}}};
window.COVER_AT=LT(0)+5.1;
window.DATE=()=>'';
const CAMCUTS=[1,2,3,4,6,8,9,10,12,13].map(LT);
const CUTS=[MT1,LT(11),LT(2)+3.75,LT(2)+5.25,LT(13)+N6_LOOK,LT(13)+N6_LOST,...CAMCUTS];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach((c,i)=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*(i<6?.6:.45))});return a};
window.TEXT_OFF=WT(15,2.2);   // la cosa termina de inclinarse y mira a cámara sin texto encima

// ================== QUÉ PASA EN CADA MOMENTO ==================
const insOr=(fn,g,t)=>{if(typeof fn==='function')fn(g,t);else{g.fillStyle='#111';g.fillRect(0,0,W,H);SHOT={kind:'none'}}};
const SC={
  hook:(g,t)=>hookShot(g,t),
  costa:(g,t)=>costaShot(g,t),
  agujero:(g,t)=>holeShot(g,t),
  real1:(g,t)=>plate1Shot(g,t),
  real2:(g,t)=>plate2Shot(g,t),
  real3:(g,t)=>cycleShot(g,t),
  real4:(g,t)=>mapShot(g,t),
  urgencias:(g,t)=>erShot(g,t),
  cama:(g,t)=>bedShot(g,t),
  maceta:(g,t)=>potShot(g,t),
  moscas:(g,t)=>flyShot(g,t),
  ventana:(g,t)=>windowShot(g,t),
  venda:(g,t)=>bandShot(g,t),
  last:(g,t)=>lastShot(g,t)};
window.COVER_AT=1.2;
window.DATE=()=>'';
const CUTS=[1,2,3,4,5,6,7,8,9,10,11,12,13].map(LT).concat([LT(7)+ER_CUT]);
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=LT(13)+LASTT.land;

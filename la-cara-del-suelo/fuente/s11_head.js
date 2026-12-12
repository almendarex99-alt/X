// S11 · "LA CARA DEL SUELO" — short vertical de terror analógico: las cámaras de seguridad (blanco y negro, infrarrojos) de una casa de pueblo, abril de 1997.
// Hecho real de partida: las caras de Bélmez (Jaén, 1971): una cara apareció en el suelo de cemento de una cocina; la picaron y echaron cemento
// nuevo, volvió a salir; al cavar debajo aparecieron restos humanos. El resto es ficción.
// Consecuencias: la mancha que frota sigue ahí; lo picado se rellena con cemento (parche oscuro, luego seco y más claro); el agujero se rellena
// y queda el parche; cada cara que sale se queda; la sexta (con gafas) sale en el único hueco libre y el suelo se agrieta alrededor con la forma
// de una tumba y se hunde.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['TIENE','*MIS GAFAS*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
function rgbma(c,k,a){return `rgba(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0},${a})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
const seg01=(t,a,b)=>clamp((t-a)/(b-a));
const ez=(t,a,b)=>ease(seg01(t,a,b));
const vA=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],vS=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],vK=(a,k)=>[a[0]*k,a[1]*k,a[2]*k];
const vD=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],vX=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const vL=a=>Math.hypot(a[0],a[1],a[2]),vN=a=>{const l=vL(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},vM=(a,b,k)=>[lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)];
function vC(p,...q){const r=p.slice();for(let i=0;i<q.length;i+=2){r[0]+=q[i][0]*q[i+1];r[1]+=q[i][1]*q[i+1];r[2]+=q[i][2]*q[i+1]}return r}
const WT=(i,s)=>LT(i)+s;
const hms=(h,m,s)=>h*3600+m*60+s;
const pad2=n=>String(n).padStart(2,'0');
const hmsStr=s=>`${pad2(Math.floor(s/3600)%24)}:${pad2(Math.floor(s/60)%60)}:${pad2(Math.floor(s%60))}`;
// ================== LOS DÍAS ==================
// Cada plano enseña un momento (k) con su fecha y su hora de grabador; u = segundos desde el inicio de ese momento.
// La noche de la sexta cara (27-04, la del gancho y el final) se cuenta con u = 0 a las 03:10:00, que es el inicio de la línea 13.
const DAYS={
  rent:{date:'07-04-1997',s0:hms(20,12,4),mode:'lit'},  cams:{date:'07-04-1997',s0:hms(23,41,12),mode:'ir'},
  stain:{date:'14-04-1997',s0:hms(21,5,10),mode:'lit'}, eyes:{date:'15-04-1997',s0:hms(21,32,40),mode:'lit'},
  pick:{date:'16-04-1997',s0:hms(10,20,5),mode:'day'},  trowel:{date:'16-04-1997',s0:hms(10,58,31),mode:'day'},
  rec:{date:'16-04-1997',s0:hms(23,52,6),mode:'ir'},    n1:{date:'17-04-1997',s0:hms(3,9,57),mode:'ir'},
  dig:{date:'17-04-1997',s0:hms(9,41,20),mode:'day'},   bones:{date:'17-04-1997',s0:hms(11,24,8),mode:'day'},
  sack:{date:'17-04-1997',s0:hms(13,46,51),mode:'day'}, fill:{date:'18-04-1997',s0:hms(19,31,40),mode:'lit'},
  m1:{date:'19-04-1997',s0:hms(3,10,2),mode:'ir'},m2:{date:'20-04-1997',s0:hms(3,10,1),mode:'ir'},m3:{date:'21-04-1997',s0:hms(3,10,3),mode:'ir'},
  m4:{date:'22-04-1997',s0:hms(3,10,0),mode:'ir'},m5:{date:'23-04-1997',s0:hms(3,10,2),mode:'ir'},
  n6:{date:'27-04-1997',s0:hms(3,10,0),mode:'ir'}};
// ---- 27-04, la sexta cara (u desde el inicio de la línea 13) ----
const U6_F0=-.55,U6_F1=3.3;          // la cara con gafas sale en el suelo
const U6_C0=5.6,U6_C1=10.15;         // la grieta recorre el contorno (una tumba alrededor de la cara)
const U6_SINK=10.6;                  // la losa se hunde
const U6_GLASS=WT(13,1.95)-LT(13);   // se lleva la mano a las gafas («Tiene gafas»)
const U6_STAND=11.0;                 // se levanta de la cama al oír el golpe
const HOOK_U0=.5;                    // el gancho enseña la misma noche desde u = 0,5
const u6=t=>t-LT(13);
// ---- 07-04, entra por primera vez ----
const R_DOOR=.25,R_WALK0=.55,R_BAG=2.75;
// ---- 07-04 noche: mira la tele del dormitorio y, al final, la cámara ----
const C_LOOK=WT(4,3.85)-LT(4);
// ---- 14-04: frota la mancha ----
const S_STOP=WT(5,3.45)-LT(5);
// ---- 15-04: la mancha tiene ojos ----
const E_BACK=WT(6,1.3)-LT(6);
// ---- 16-04: pica y echa cemento (corte a las 10:58) ----
const P_HITS=[.95,1.62,2.2].map(x=>x),P_CUT=WT(7,2.32)-LT(7);
// ---- 16-04 noche: deja grabando; 17-04 03:10: vuelve a salir en el cemento fresco ----
const N1_CUT=WT(8,1.72)-LT(8),N1_F0=WT(8,2.75)-LT(8),N1_F1=WT(8,4.5)-LT(8);
// ---- 17-04: cava (cámara rápida) y saca el primer cráneo ----
const DG_HIT=WT(9,2.18)-LT(9);
const B_LIFT0=-.35,B_LIFT1=.55,B_PUT=2.6;
// ---- montaje de las noches: una cara cada noche ----
const M_FILL1=WT(12,1.05),M_SEG=[WT(12,1.05),WT(12,1.95),WT(12,2.75),WT(12,3.45),WT(12,4.05),WT(12,4.85)];

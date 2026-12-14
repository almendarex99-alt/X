// S14 · "NO LE HAGAS FOTOS" · Nº 1/100 — short vertical de terror analógico: dos cámaras de seguridad (blanco y negro, infrarrojos de noche)
// en un museo de Asturias, noviembre de 1997: CAM 1 en la sala (la vitrina del muñeco) y CAM 2 en la garita del vigilante (el monitor de la CAM 1).
// Hecho real de partida: Robert, el muñeco de Key West (Florida, h. 1904): a los visitantes se les pide que le pidan permiso antes de
// hacerle una foto, y la pared de al lado está llena de cartas pidiéndole perdón. El resto es ficción (el muñeco del vídeo es otro, inventado).
// Consecuencias: desde la primera noche la cabeza se queda girada hacia la cámara; la carta pasa de encima de la vitrina a sus manos y se
// queda ahí; la cámara 1 acaba en el suelo y la sustituyen; el muñeco se queda mirando al suelo hasta que, al final, levanta la cabeza.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['NO LE HAGAS','*FOTOS*'];window.COVER_TAG='Nº 1/100';window.COVER_Y=[1090,1300];window.COVER_TAG_Y=170;window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;window.NOLOOP=1;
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
const aimTo=(a,b)=>vN(vS(b,a));
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
// ================== LOS MOMENTOS ==================
// Cada plano enseña un momento con su cámara, su fecha, su hora de grabador (s0 = hora en u = 0) y su luz.
const FLASH={};
const DAYS={
  set1:{date:'17-11-1997',s0:hms(21,40,12),mode:'lit',cam:1},   set2:{date:'17-11-1997',s0:hms(21,41,3),mode:'lamp',cam:2},
  flash:{date:'17-11-1997',s0:hms(10,46,30),mode:'day',cam:1},  turn:{date:'18-11-1997',s0:hms(3,10,0)-.4,mode:'ir',cam:1},
  wrist:{date:'21-11-1997',s0:hms(9,12,48),mode:'day',cam:2},   letter:{date:'21-11-1997',s0:hms(21,52,6),mode:'lit',cam:1},
  inside:{date:'22-11-1997',s0:hms(3,10,0)-.3,mode:'ir',cam:1}, gar3:{date:'23-11-1997',s0:hms(3,10,0)+2.2,mode:'lamp',cam:2},
  n3:{date:'23-11-1997',s0:hms(3,10,0)+2.2,mode:'ir',cam:1},    morn:{date:'23-11-1997',s0:hms(10,27,40),mode:'day',cam:1},
  last:{date:'24-11-1997',s0:hms(3,10,0)-6.0,mode:'ir',cam:1},
  monW:{date:'21-11-1997',s0:hms(9,12,48),mode:'day',cam:1}};
// ---- la noche del final (n3, u = segundos de grabación; la misma u en la CAM 1 y en el monitor de la garita) ----
const N3_STAND=[1.9,3.1],N3_HAND=[4.15,4.55],N3_LOCK=4.75,N3_DOOR=[4.95,5.85],N3_STEP=[6.0,6.55],N3_WALK=[6.65,9.35];
const N3_TUG=[9.7,10.25],N3_FALL=[10.6,11.12],N3_APP=[11.7,12.7],N3_BEND=[12.95,14.1],N3_STATIC=16.75;
const OFF0=-.3;                       // gancho: u = t - LT(0) + OFF0 (se levanta mientras dice «quieto»; abre la vitrina en «abriendo»)
const OFF11=0,OFF12=4.95,OFF13=9.65;  // líneas 11, 12 y 13 (la grabación salta entre ellas, el reloj del grabador lo enseña)
const U11=t=>t-LT(11)+OFF11,U12=t=>t-LT(12)+OFF12,U13=t=>t-LT(13)+OFF13;
// ---- otros planos ----
const T_SET2=WT(4,1.46);                                       // «Yo la veía desde la garita»
const FL_AT=[1.95,3.55,4.5];                                   // los tres flashes del director (u de la línea 5)
const TURN=[1.6,3.25];                                         // la primera noche gira la cabeza (u de la línea 6)
const LET_PLACE=[2.1,2.9],LET_BACK=[3.2,4.4];                  // deja la carta encima (u de la línea 9)
const IN_JUMP=.95;                                             // la carta salta dentro (u de la línea 10)
const END_LIFT=[5.85,7.2],END_STATIC=8.05,TITLE_AT=8.45;       // al final levanta la cabeza; estática; la cartela (u de la línea 15)
const HOOK_END=LE(0);

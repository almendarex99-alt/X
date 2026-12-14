// S13 · "EL SILLÓN" — short vertical de terror analógico: dos cámaras de seguridad (blanco y negro, infrarrojos de noche) en un piso viejo de
// Zaragoza, noviembre de 2003: CAM 1 en el salón (el sillón orejero en su esquina, el radiador bajo la ventana) y CAM 2 en el pasillo.
// Hecho real de partida: el poltergeist de Enfield (Londres, 1977): una agente de policía declaró por escrito que vio una silla deslizarse
// sola por el suelo; después, una de las niñas de la casa habló con la voz ronca de un hombre que decía haber muerto en el sillón de la
// esquina de abajo. El resto es ficción.
// Consecuencias: cada movimiento raya el parquet (las rayas se quedan); de la calle vuelve empapado y deja un reguero de agua; la cadena se
// queda atada al radiador; cuando lo tira al suelo, el sillón se queda adelantado y la cadena tensa; al final el candado salta.
window.CINE=1;window.GRADE='rgba(150,150,150,.04)';window.COVER_TEXT=['ALGUIEN SE','*HA SENTADO*'];window.NOZOOM_ALL=1;window.SUBS=1;window.CAP_Y=[505,650];window.SUBS_Y=1500;window.NO_AUTO_TRANS=1;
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
  set1:{date:'10-11-2003',s0:hms(22,14,8),mode:'lit',cam:1},   set2:{date:'10-11-2003',s0:hms(22,15,41),mode:'lit',cam:2},
  n1:{date:'11-11-2003',s0:hms(3,33,4)-2.55,mode:'ir',cam:1},  m1:{date:'11-11-2003',s0:hms(8,7,15),mode:'day',cam:1},
  n2:{date:'12-11-2003',s0:hms(3,33,0)-.9,mode:'ir',cam:1},    n3:{date:'13-11-2003',s0:hms(3,33,0)-.5,mode:'ir',cam:2},
  drag:{date:'13-11-2003',s0:hms(10,21,36),mode:'day',cam:2},  rain:{date:'14-11-2003',s0:hms(1,47,52),mode:'ir',cam:1},
  back:{date:'14-11-2003',s0:hms(3,33,0)-.9,mode:'ir',cam:2},  ret:{date:'14-11-2003',s0:hms(3,34,48),mode:'ir',cam:1},
  chain:{date:'14-11-2003',s0:hms(11,2,19),mode:'day',cam:1},  sit:{date:'15-11-2003',s0:hms(23,48,20),mode:'lamp',cam:1},
  thr:{date:'16-11-2003',s0:hms(3,33,0)-.6,mode:'ir',cam:1}};
// ---- tiempos de cada plano (u = segundos desde que empieza ese momento) ----
const T_SET2=WT(4,3.62);                                       // «y otra en el pasillo»
const N1_JERK=[2.55,2.78],T_M1=WT(5,3.68);                     // la primera noche: el tirón de 10 cm / la mañana: las dos rayas
const N2_SLIDE=[.9,2.0],N2_TURN=[2.4,3.4],N2_SINK=[4.3,4.75];  // la segunda noche: sale de la esquina, se gira a la cámara, el cojín se hunde
const N2_L6=.6;                                                // en la línea 6 el momento va adelantado (u = t - LT(6) + .6)
const N3_SLIDE=[.45,2.5],N3_SINK=[3.55,4.0];                   // la tercera noche: sale del salón al pasillo y se para delante de mi puerta
const T_RAIN=WT(8,2.2);                                        // «Esa noche llovió»
const BK_BOLT=[.95,1.3],BK_HANDLE=[1.65,1.85],BK_OPEN=[1.95,3.1],BK_IN=[3.35,5.9];   // vuelve: el cerrojo, el picaporte, se abre, entra
const T_CH=WT(10,1.17);                                        // «Lo até al radiador»
const SIT_DOWN=[.3,1.25],SIT_SLEEP=3.3;                        // se sienta / se duerme (cámara rápida)
// la noche del final (líneas 12, 13 y 14 seguidas, u = t - LT(12))
const TH_POP=.62,TH_SHUD=[.95,1.4],TH_LURCH=[1.85,2.32],TH_TIP=[2.85,3.22],TH_FLY=[2.95,3.55],TH_BACK=[3.25,3.7];
const TV_SINK=[5.45,5.95],TV_HEAD=[6.9,7.6],TV_Q=WT(13,3.55)-LT(12);
const TE_PULL=[4.55,4.75],TE_PULL2=[5.25,5.45],TE_SNAP=5.95,TE_CREEP=[6.0,6.45],TE_STATIC=7.4;   // (u de la línea 14) tirones, el candado salta, se acerca, estática
const UTH=t=>t-LT(12);
const HOOK_END=LE(0);

// S7 · "EL VIGILABEBÉS" — short vertical de terror analógico (hecho real: los vigilabebés antiguos ven en infrarrojo y los analógicos de 2,4 GHz captan señales ajenas; el resto es ficción).
// Cada objeto cuenta: el monitor sobre la mesa, la barra de LED que sube con la voz, la cámara con su anillo de LED infrarrojos, el balancín, la cuna, la cinta aislante.
// Lo que la pantalla ve y lo que ven los ojos son dos imágenes distintas: la criatura solo existe en la imagen infrarroja.
window.CINE=1;window.GRADE='rgba(110,200,150,.05)';window.COVER_TEXT=['EL','*VIGILABEBÉS*'];window.NOZOOM_ALL=1;window.SUBS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
function lerpC(a,b,k){return `rgb(${lerp(a[0],b[0],k)|0},${lerp(a[1],b[1],k)|0},${lerp(a[2],b[2],k)|0})`}
const STP=[[.18,'step',{surf:'wood',soft:1}]];

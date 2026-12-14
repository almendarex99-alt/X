// S8 · "LA CARTA DE AJUSTE" — short vertical de terror analógico (hecho real: al cerrar la emisión, la tele dejaba una imagen fija con un pitido de 1 kHz; el resto es ficción).
// Cada objeto cuenta: el pitido que se vuelve respiración, el mando sobre la mesa, el piloto de la tele (verde encendida, rojo en reposo), el reloj del vídeo,
// el cristal negro del tubo que refleja el salón y la ventana que trae la luz del día. La figura solo se ve en la pantalla (y en su reflejo), hasta el final.
window.CINE=1;window.GRADE='rgba(120,150,220,.05)';window.COVER_TEXT=['LA CARTA','*DE AJUSTE*'];window.NOZOOM_ALL=1;window.SUBS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};
function lerpC(a,b,k){return `rgb(${lerp(a[0],b[0],k)|0},${lerp(a[1],b[1],k)|0},${lerp(a[2],b[2],k)|0})`}
const STP=[[.18,'step',{surf:'wood',soft:1}]];

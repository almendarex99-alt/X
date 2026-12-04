// S6 · "LA EMISORA DE LOS NÚMEROS" — short vertical de terror analógico (fenómeno real de las emisoras de números + ficción).
// Cada objeto cuenta: la radio-casete del abuelo, la tabla de claves, la libreta que se escribe sola, la puerta con mirilla, la franja de luz del pasillo, el reloj.
// Cada acción tiene su sonido: sintonía, casete, lápiz, silla, golpes, cadena, pasos, apagado de la radio.
window.CINE=1;window.GRADE='rgba(255,168,84,.055)';window.COVER_TEXT=['LA EMISORA','*DE NÚMEROS*'];window.NOZOOM_ALL=1;window.SUBS=1;
const LT=i=>LINES[i].t,LE=i=>LINES[i].end,LD=i=>LINES[i].dur;
const SNDS=[];const snd=(t,type,o={})=>SNDS.push([t,type,o]);
const sm=(a,b,k)=>lerp(a,b,ease(clamp(k)));
function rgbm(c,k){return `rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`}
const OFF=(w,h)=>{const c=mk(w,h);return [c,c.getContext('2d')]};

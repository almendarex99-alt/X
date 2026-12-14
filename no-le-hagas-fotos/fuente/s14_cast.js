// ================== LAS PERSONAS ==================
// el vigilante (yo): camisa azul marino de uniforme, pantalón oscuro, cinturón con radio y llaves
const GUARDC={s:1,skin:[176,142,120],top:[64,72,92],pants:[46,48,56],shoe:[28,26,26],hair:'#231a14',sleeve:'long',kind:'guard',hairF:.04,hairU:.06,hairR:.98};
// el director: traje gris oscuro, pelo canoso, gafas
const DIRC={s:1,skin:[184,150,130],top:[84,82,80],pants:[78,76,74],shoe:[30,26,24],hair:'#8c8882',sleeve:'long',kind:'casual',glasses:1,hairF:.03,hairU:.05,hairR:.97};
const MANC=GUARDC;     // walkP() balancea los brazos con estas medidas
// cabeza que mira a un punto (giro y cabeceo relativos al pecho)
function lookAt(p,P,k=1,cfg=MANC){const J=skJoints(Object.assign({},p,{hy:0,hp:0}),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.4,1.4),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p}
// la cámara de fotos del director (réflex negra con el flash encima): se dibuja delante de la cara
function slrItem(Q,J,lit,flash=0){const hf=J.hf,c=vC(J.head,hf.F,.15,hf.U,-.02);const R=hf.R,U=hf.U,F=hf.F;
  const box=(cx,w,h,d,col,bias)=>{const P=(a,b,e)=>vC(cx,R,a*w/2,U,b*h/2,F,e*d/2);
    [[[-1,1,-1],[1,1,-1],[1,1,1],[-1,1,1]],[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1]],[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]],[[1,-1,-1],[1,-1,1],[1,1,1],[1,1,-1]]].forEach((f,i)=>
      quadW(Q,f.map(v=>P(...v)),col.map(x=>x*[1.1,.8,.9,.7,.7][i]),{bias}))};
  box(c,.14,.09,.06,[34,34,36],.6);box(vC(c,F,.06),.06,.06,.07,[26,26,28],.62);box(vC(c,U,.075,F,-.005),.07,.05,.05,[40,40,42],.61);
  if(flash>0){const fp=vC(c,U,.075,F,.03);Q.push({p:[fp,vA(fp,[.01,0,0]),vA(fp,[0,.01,0])],c:[0,0,0],a:0,bias:.7,f:(g,K)=>{const q=K.P(...fp);if(q){glowAt(g,q[0],q[1],K.F*1.2/q[2],[255,255,255],.9*flash);glowAt(g,q[0],q[1],K.F*.15/q[2],[255,255,255],1*flash)}}})}
  return c}
// las escayolas del director: de los nudillos al codo, blancas, con los brazos doblados delante del pecho
function castsItem(Q,J,lit){Q.push({p:[J.chest,vA(J.chest,[.01,0,0]),vA(J.chest,[0,.01,0])],c:[0,0,0],a:0,bias:.4,f:(g,K)=>{J.arms.forEach(a=>{const p0=K.P(...vM(a.el,a.wr,.3)),p1=K.P(...vC(a.ht,vN(vS(a.ht,a.wr)),-.04));if(!p0||!p1)return;const s=K.F/p0[2];
    capS(g,p0,p1,Math.max(1,.042*s),Math.max(1,.036*s),[206,202,192],clamp(lit(a.wr),.05,.85));
    // el cabestrillo (tela clara del cuello a la muñeca)
    const n=null;if(n){g.strokeStyle=rgbma([200,198,190],clamp(lit(J.nb),.05,1.2),.85);g.lineWidth=Math.max(1,s*.03);g.beginPath();g.moveTo(n[0],n[1]);g.lineTo(p1[0],p1[1]);g.stroke()}})}})}

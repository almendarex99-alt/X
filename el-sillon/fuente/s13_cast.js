// ================== ÉL ==================
// Jersey oscuro, vaqueros y zapatillas. Se sienta en el sillón, se duerme, y el sillón lo tira al suelo.
const MANC={s:1,skin:[172,140,120],top:[92,96,108],pants:[66,72,94],shoe:[44,40,38],hair:'#2a221c',sleeve:'long',kind:'casual',hairF:.04,hairU:.06,hairR:.98};
// cabeza que mira a un punto (giro y cabeceo relativos al pecho)
function lookAt(p,P,k=1,cfg=MANC){const J=skJoints(Object.assign({},p,{hy:0,hp:0}),cfg),d=vN(vS(P,J.head)),up=J.up;const fx=vD(d,up.F),rx=vD(d,up.R),ux=vD(d,up.U);
  p.hy=lerp(p.hy||0,clamp(Math.atan2(rx,fx),-1.4,1.4),k);p.hp=lerp(p.hp||0,clamp(-Math.atan2(ux,Math.hypot(fx,rx)),-.8,.9),k);return p}
// las pisadas de un camino (para el sonido): dónde apoya cada pie y a qué distancia del camino (d)
const PRC={};
function printsOf(key,path,step=.55){if(PRC[key])return PRC[key];const out=[],last=[null,null];
  for(let d=0;d<=path.L+.001;d+=.015){const G=gait(path,d,MANC,{step});G.feet.forEach((f,j)=>{if(f[1]>.0752)return;const q=[f[0],f[2]];if(last[j]&&Math.hypot(q[0]-last[j][0],q[1]-last[j][1])<.12)return;
    last[j]=q;out.push({x:q[0],z:q[1],yaw:path.yaw(d),j,d})})}
  PRC[key]=out;return out}
// sentado en el sillón (va pegado al asiento: si el sillón se vuelca, él también). o.sleep 0..1: la cabeza cae y el cuerpo se afloja
function sitChP(ch,o={}){const T=chT(ch),sl=o.sleep||0,fr=skFrame(ch.yaw,-.2+(ch.tip||0)+.06*sl,0);const pel=T(0,.6-.015*(ch.dent||0),-.07);
  const p={x:pel[0],z:pel[2],py:pel[1],yaw:ch.yaw,pitch:-.2+(ch.tip||0)+.06*sl,hunch:lerp(.08,.2,sl),hy:lerp(o.hy||0,.12,sl),hp:lerp(o.hp??.06,.62,sl),hr:lerp(0,.28,sl),
    feet:[T(-.13,.075,.5+.03*sl),T(.12,.075,.48)],knee:[vC([0,0,0],fr.F,1,[0,1,0],.5),vC([0,0,0],fr.F,1,[0,1,0],.5)]};
  p.hands=[T(-.15,.63-.02*sl,.2+.03*sl),T(.14,.63-.02*sl,.18)];p.elb=[vC([0,0,0],fr.R,-.7,fr.F,-.3),vC([0,0,0],fr.R,.7,fr.F,-.3)];return p}
// boca abajo en el suelo (cabeza hacia yaw); o.up 0..1: levanta la cabeza y se apoya en los codos
function proneP(x,z,yaw,o={}){const up=o.up||0,F=[Math.sin(yaw),0,Math.cos(yaw)],R=[Math.cos(yaw),0,-Math.sin(yaw)],py=lerp(.15,.2,up);
  const p={x,z,py,yaw,pitch:Math.PI/2-.04-.3*up,hunch:-.05-.2*up,hy:o.hy||0,hp:lerp(.15,-.55,up),hr:lerp(.75,.1,up),
    feet:[vC([x,.07,z],F,-.88,R,-.13),vC([x,.07,z],F,-.86,R,.15)],toe:[vN(vC([0,0,0],F,-1,[0,1,0],-.2)),vN(vC([0,0,0],F,-1,[0,1,0],-.2))],knee:[[0,-1,0],[0,-1,0]]};
  p.hands=[vC([x,.045,z],F,lerp(.62,.5,up),R,-.27),vC([x,.045,z],F,lerp(.4,.52,up),R,.3)];p.elb=[vC([0,0,0],R,-1,[0,1,0],.4),vC([0,0,0],R,1,[0,1,0],.4)];
  p.hdir=[vN(vC([0,0,0],F,1,R,.3)),vN(vC([0,0,0],F,1,R,-.3))];return p}

// girar en el sitio: pasitos alternos (empieza el pie del lado del giro)
function turnFeet(x,z,yA,yB,k,w=.11,fy=.075){const ns=Math.max(2,Math.ceil(Math.abs(yB-yA)/.7)),lead=yB>yA?1:0;
  const stance=(yw,j)=>{const R=[Math.cos(yw),0,-Math.sin(yw)],sd=j?1:-1;return [x+R[0]*sd*w,fy,z+R[2]*sd*w]};
  const ph=clamp(k)*ns,i=Math.min(ns-1,Math.floor(ph)),f=ph-i,yawAt=m=>lerp(yA,yB,m/ns),foot=s=>(s+lead)%2;
  return [0,1].map(j=>{let last=-1;for(let s=0;s<i;s++)if(foot(s)===j)last=s;if(k>=1){last=-1;for(let s=0;s<ns;s++)if(foot(s)===j)last=s;return stance(last<0?yA:yawAt(last+1),j)}
    const from=stance(last<0?yA:yawAt(last+1),j);if(foot(i)===j){const to=stance(yawAt(i+1),j),p=vM(from,to,ease(f));p[1]+=.07*Math.sin(Math.PI*f);return p}return from})}
const turnSteps=(yA,yB)=>Math.max(2,Math.ceil(Math.abs(yB-yA)/.7));
// andando: las manos se balancean al revés que las piernas
function walkP(G,o={}){const p={x:G.x,z:G.z,yaw:G.yaw,py:G.py+(o.dy||0),pitch:o.pitch??.05,feet:G.feet};const J0=skJoints(p,MANC),up=J0.up,sw=G.swing||0;
  p.hands=[vC(J0.arms[0].sh,up.U,-.52,up.F,-.15*sw+.02,up.R,-.05),vC(J0.arms[1].sh,up.U,-.52,up.F,.15*sw+.02,up.R,.05)];p.elb=[vC([0,0,0],up.F,-.7,up.R,-.3),vC([0,0,0],up.F,-.7,up.R,.3)];return p}
// de rodillas: las rodillas en el suelo, las espinillas planas hacia atrás; sit 0 = erguido, 1 = sentado sobre los talones
function kneelP(x,z,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,sit=o.sit??0,w=.12,fy=o.fy||0;const py=lerp(.56,.38,sit)+fy,hy=py-.055-fy,f=Math.sqrt(Math.max(0,.45*.45-(hy-.06)**2));
  const kn=j=>{const sd=j?1:-1;return [x+R[0]*sd*w+F[0]*f,.06+fy,z+R[2]*sd*w+F[2]*f]};
  const feet=[0,1].map(j=>{const k=kn(j);return [k[0]-F[0]*.42,.075+fy,k[2]-F[2]*.42]});
  return Object.assign({x,z,yaw,py,pitch:o.pitch??.08,feet,knee:[0,1].map(()=>vC([0,0,0],F,1,[0,1,0],-.4)),toe:[0,1].map(()=>vC([0,0,0],F,-1,[0,1,0],-.2))},o.set||{})}
const restHand=(J,j)=>vC(J.arms[j].sh,J.up.U,-.5,J.up.F,.06,J.up.R,(j?1:-1)*.06);
// ---------- objetos ----------
function stick(Q,a,b,col,wid,bias=.05){lineItem(Q,[a,vM(a,b,.5),b],col,wid,{bias})}

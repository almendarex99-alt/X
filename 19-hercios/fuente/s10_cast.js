// ================== EL VIGILANTE Y LA FIGURA ==================
const VIGC={s:1,skin:[196,152,124],top:[46,56,84],pants:[34,38,52],shoe:[22,22,24],hair:'#221a14',sleeve:'long',kind:'guard',hairF:.04,hairU:.05,hairR:.98};
const GREYC={s:1.12,skin:[112,112,116],top:[104,104,108],pants:[100,100,104],shoe:null,hair:null,sleeve:'long',kind:'grey',thin:.68,arm:1.16};
const aimTo=(a,b)=>vN(vS(b,a));
const dirYP=(yaw,pitch)=>[Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)];
// girar en el sitio: pasitos alternos (empieza el pie del lado del giro)
function turnFeet(x,z,yA,yB,k,w=.11){const ns=Math.max(2,Math.ceil(Math.abs(yB-yA)/.7)),lead=yB>yA?1:0;
  const stance=(yw,j)=>{const R=[Math.cos(yw),0,-Math.sin(yw)],sd=j?1:-1;return [x+R[0]*sd*w,.075,z+R[2]*sd*w]};
  const ph=clamp(k)*ns,i=Math.min(ns-1,Math.floor(ph)),f=ph-i,yawAt=m=>lerp(yA,yB,m/ns),foot=s=>(s+lead)%2;
  return [0,1].map(j=>{let last=-1;for(let s=0;s<i;s++)if(foot(s)===j)last=s;if(k>=1){last=-1;for(let s=0;s<ns;s++)if(foot(s)===j)last=s;return stance(last<0?yA:yawAt(last+1),j)}
    const from=stance(last<0?yA:yawAt(last+1),j);if(foot(i)===j){const to=stance(yawAt(i+1),j),p=vM(from,to,ease(f));p[1]+=.07*Math.sin(Math.PI*f);return p}return from})}
const turnSteps=(yA,yB)=>Math.max(2,Math.ceil(Math.abs(yB-yA)/.7));
// la mano de la linterna (derecha): delante del pecho, apuntando a dir; el cuerpo de la linterna sale de la mano
function withFlash(p,dir,o={}){const J0=skJoints(p,VIGC),sh=J0.arms[1].sh,ext=o.ext??.4;let hand=vC(sh,dir,ext,[0,1,0],-(o.drop??.14));
  p.hands=[p.hands&&p.hands[0]||null,hand];p.hdir=[p.hdir&&p.hdir[0]||null,dir];const J=skJoints(p,VIGC),w=J.arms[1].wr;
  return {J,fl:{pos:vC(w,dir,.13),dir,on:o.on??1}}}
// ---------- la ronda ----------
const P1=mkPath([[4.3,3.45],[3.0,3.45],[2.3,3.72]]);
const P2=mkPath([[3.05,3.2],[2.7,3.4],[1.5,4.2],[.65,5.0]]);
const P3=mkPath([[.95,5.1],[.2,5.0],[-.3,5.25],[-.55,5.72]]);
const V1_SPD=1.15,V1_T0=.32,V1_T1=V1_T0+P1.L/V1_SPD;
const V2_D0=.4,V2_SPD=1.08,V2_T1=(P2.L-V2_D0)/V2_SPD;
const V3_T1=N3_WALK+1.2;
const FIG1=[-1.2,5.75],FIG2=[1.35,2.95],FIG3=[1.6,4.3];
function guardTaller(n,u){
  if(n===1){if(u<V1_T0-.05)return null;
    if(u<V1_T1){const G=gait(P1,(u-V1_T0)*V1_SPD,VIGC,{step:.62});return withFlash({x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:.05,feet:G.feet},dirYP(G.yaw,-.38))}
    const yA=P1.yaw(P1.L),yB=Math.atan2(FAN.x-2.3,FAN.z-3.72),k=ez(u,V1_T1,V1_T1+.75),yaw=lerpAng(yA,yB,k);
    const p={x:2.3,z:3.72,yaw,py:.95,pitch:.03,feet:turnFeet(2.3,3.72,yA,yB,seg01(u,V1_T1,V1_T1+.75))};
    // alumbra el extractor nuevo
    const up=ez(u,N1_FAN-.45,N1_FAN),fanP=[FAN.x+.05*Math.sin(u*1.3),FAN.y,FAN.z-.1];const hp0=[2.3,1.25,3.72];
    const dir=vN(vM(dirYP(yaw,-.38),aimTo(hp0,fanP),up));p.hp=-.32*up;p.pitch=.03-.05*up;return withFlash(p,dir,{ext:lerp(.4,.5,up),drop:lerp(.14,.02,up)})}
  if(n===2){
    if(u<V2_T1){const G=gait(P2,V2_D0+u*V2_SPD,VIGC,{step:.62});return withFlash({x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:.05,feet:G.feet},dirYP(G.yaw,-.4))}
    const X=.65,Z=5.0,yA=P2.yaw(P2.L);
    if(u<N2_TURN){const k=seg01(u,V2_T1,V2_T1+.55),yaw=lerpAng(yA,0,ease(k));const p={x:X,z:Z,yaw,py:.95+.006*Math.sin(u*2.2),pitch:.06,feet:turnFeet(X,Z,yA,0,k)};
      // la nuca: la mano izquierda detrás del cuello
      const nk=ez(u,N2_NAPE,N2_NAPE+.38)*(1-ez(u,N2_NAPE+1.35,N2_NAPE+1.8));
      // el rabillo del ojo: gira un poco la cabeza a la derecha, sin llegar a mirar
      const lk=ez(u,N2_LOOK,N2_LOOK+.35)*(1-ez(u,N2_LOOK+1.15,N2_LOOK+1.6));p.hy=.62*lk;p.hp=.12*nk-.05*lk;p.hunch=.06*nk;
      let r=withFlash(p,dirYP(yaw+.1*lk,-.62));
      if(nk>0){const J=r.J,tgt=vC(J.nt,J.hf.F,-.085,J.hf.U,-.01,J.hf.R,-.02),rest=J.arms[0].wr;p.hands=[vM(rest,tgt,nk),p.hands[1]];p.elb=[vC([0,0,0],J.up.R,-.6,J.up.U,-.2,J.up.F,-.2),null];r=withFlash(p,dirYP(yaw+.1*lk,-.62))}
      return r}
    // se gira con la linterna levantada (de derecha a izquierda por la espalda) y vuelve
    const Y1=3.38;
    if(u<N2_BACK){const k=seg01(u,N2_TURN,N2_TURN+1.55),yaw=lerp(0,Y1,ease(k));const p={x:X,z:Z,yaw,py:.95,pitch:.02,feet:turnFeet(X,Z,0,Y1,k)};
      const lead=.22*Math.sin(Math.PI*clamp(k*1.1));return withFlash(p,dirYP(yaw+lead,-.14),{ext:.46,drop:.04})}
    const k=seg01(u,N2_BACK,N2_BACK+1.15),yaw=lerp(Y1,.15,ease(k));const p={x:X,z:Z,yaw,py:.95,pitch:.05,feet:turnFeet(X,Z,Y1,.15,k)};
    return withFlash(p,dirYP(yaw,lerp(-.14,-.55,ease(k))),{ext:lerp(.46,.4,k),drop:lerp(.04,.14,k)})}
  if(n===3){const bt=[BLADE.x,BLADE.y0+.24,BLADE.z];
    if(u<N3_WALK){const b=.006*Math.sin(u*2.1),yw=-.42;const p={x:.95,z:5.1,yaw:yw,py:.95+b,pitch:.12,hp:.36,hy:-.08,hands:[[.88,BENCH.h+.012,BENCH.z0+.05],null],hdir:[[0,0,1],null]};
      const J0=skJoints(p,VIGC),h=vC(J0.arms[1].sh,dirYP(yw,0),.3,[0,1,0],-.16);return withFlash(p,aimTo(h,bt),{ext:.34,drop:.16})}
    if(u<V3_T1){const G=gait(P3,P3.L*ez(u,N3_WALK,V3_T1),VIGC,{step:.55});const yaw=u>V3_T1-.3?lerpAng(G.yaw,0,ez(u,V3_T1-.3,V3_T1)):G.yaw;
      return withFlash({x:G.x,z:G.z,yaw,py:G.py,pitch:.06,feet:G.feet},dirYP(yaw,-.5))}
    // en el interruptor: la mano izquierda a la maneta y la gira a OFF; luego alumbra la hoja (quieta) y se relaja
    const X=-.55,Z=5.72,a=isoA(3,u),tip=[ISO.x+Math.sin(a)*.09,ISO.y+Math.cos(a)*.09,TZ1-.15];
    const p={x:X,z:Z,yaw:0,py:.95,pitch:.05,feet:[[X-.11,.075,Z+.02],[X+.11,.075,Z-.02]]};
    const rest=[X-.24,.86,Z+.08],reach=ez(u,N3_REACH-.25,N3_REACH),back=ez(u,N3_OFF+.35,N3_OFF+.85);
    p.hands=[vM(vM(rest,tip,reach),rest,back),null];
    // se vuelve un poco a mirar la hoja
    const lk=ez(u,N3_OFF+.6,N3_OFF+1.3);p.yaw=.35*lk;p.hy=.25*lk;p.hp=.12*lk;
    // y se relaja: los hombros caen, suelta el aire
    const rx=ez(u,N3_RELAX,N3_RELAX+.9);p.hunch=.1*rx;p.py=.95-.012*rx;p.hp+=.12*rx;
    const J0=skJoints(p,VIGC),h=vC(J0.arms[1].sh,[0,0,1],.3,[0,1,0],-.15),toB=aimTo(h,bt),dn=dirYP(.35,-.95);
    return withFlash(p,vN(vM(vM(dirYP(0,-.5),toB,lk),dn,ez(u,N3_RELAX+.4,N3_RELAX+1.4))),{ext:.36,drop:.16})}
  return null}
// ---------- la figura gris ----------
// Siempre quieta y en silencio; se gira para no dejar de mirarle. Cada noche, más cerca.
function greyPose(x,z,yaw,o={}){const p=standP(x,z,yaw,{stance:.09,s:GREYC.s});Object.assign(p,{py:.95*GREYC.s,pitch:o.pitch??.07,hunch:o.hunch??.12,hy:o.hy||0,hp:o.hp??.12,hr:o.hr??.16,roll:o.roll||0});
  const J0=skJoints(p,GREYC);p.hands=[0,1].map(j=>vC(J0.arms[j].sh,J0.up.U,-.66*GREYC.s,J0.up.R,(j?1:-1)*.04,J0.up.F,.03));p.elb=[vC([0,0,0],J0.up.F,-.3,J0.up.R,-.5),vC([0,0,0],J0.up.F,-.3,J0.up.R,.5)];return p}
function greyTaller(n,u,G){const gp=G?[G.J.pel[0],G.J.pel[2]]:null,face=(x,z)=>gp?Math.atan2(gp[0]-x,gp[1]-z):0;
  if(n===1&&G)return skJoints(greyPose(FIG1[0],FIG1[1],face(...FIG1),{hp:.05}),GREYC);
  if(n===2&&G)return skJoints(greyPose(FIG2[0],FIG2[1],face(...FIG2),{hp:.08}),GREYC);
  if(n===3&&G){const y=face(...FIG3),y0=Math.atan2(.95-FIG3[0],5.1-FIG3[1]);   // el cuerpo apenas se gira; la cabeza le sigue
    return skJoints(greyPose(FIG3[0],FIG3[1],lerpAng(y0,y,.35),{pitch:.14,hunch:.18,hp:.24,hr:.2,hy:clamp(y-y0,-1,1)*.6}),GREYC)}
  return null}
// se dibuja aparte y se compone desenfocada (nunca está del todo a foco), con un temblor de 19 Hz
const [FGL,fgl]=OFF(W,H);
function greyItem(J,lit,u,o={}){const p=J.pel;return {p:[p,vA(p,[.01,0,0]),vA(p,[0,.01,0])],c:[0,0,0],a:0,nocull:1,bias:o.bias||0,f:(g,K)=>{
  fgl.setTransform(1,0,0,1,0,0);fgl.clearRect(0,0,W,H);skDraw(fgl,K,J,GREYC,{lit:q=>Math.max(.5,lit(q)*.95),hl:[0,-.2]});
  const c=K.P(...J.chest),sc=c?K.F/c[2]:300,bl=clamp(sc*.007,1.2,4.5),jx=Math.sin(u*19*Math.PI*2)*sc*.004;
  g.save();g.globalAlpha=o.alpha??.94;g.filter=`blur(${bl.toFixed(1)}px)`;g.drawImage(FGL,jx,0);g.restore()}}}

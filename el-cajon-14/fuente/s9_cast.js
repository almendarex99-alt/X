// ================== REPARTO ==================
const ATTC={s:1,skin:[196,150,122],top:[62,136,138],pants:[58,128,130],shoe:[232,232,228],hair:'#2a1e16',sleeve:'short',kind:'scrubs'};
const DOCC={s:.95,skin:[214,172,148],top:[236,236,232],pants:[44,44,52],shoe:[30,30,34],hair:'#3a2618',sleeve:'long',coat:1,bun:1,kind:'coat',hairF:.03,hairU:.06};
const CORPSE={s:1.02,skin:[140,138,136],top:[140,138,136],pants:[124,132,144],shoe:null,hair:'#2c2a28',sleeve:'short',kind:'corpse',tag:1,raw:1,hairR:.98};
const lerpAng=(a,b,k)=>{let d=b-a;while(d>Math.PI)d-=2*Math.PI;while(d<-Math.PI)d+=2*Math.PI;return a+d*k};
function standP(x,z,yaw,o={}){const fr=skFrame(yaw),R=fr.R,F=fr.F,s=o.s||1,w=(o.stance||.11)*s,fo=o.fo||0;
  return Object.assign({x,z,yaw,py:.95*s,feet:[[x-R[0]*w+F[0]*(.02+fo),.075*s,z-R[2]*w+F[2]*(.02+fo)],[x+R[0]*w-F[0]*.02,.075*s,z+R[2]*w-F[2]*.02]]},o)}
// mezcla de dos posturas (las manos y los pies que falten se resuelven con la postura en reposo)
function pMix(A,B,k,cfg){if(k<=0)return A;if(k>=1)return B;const o={};['x','z','py','pitch','roll','tw','hunch','hy','hp','hr'].forEach(q=>{o[q]=lerp(A[q]||0,B[q]||0,k)});o.yaw=lerpAng(A.yaw||0,B.yaw||0,k);
  const JA=skJoints(A,cfg),JB=skJoints(B,cfg);o.hands=[0,1].map(j=>vM((A.hands&&A.hands[j])||JA.arms[j].wr,(B.hands&&B.hands[j])||JB.arms[j].wr,k));
  o.feet=[0,1].map(j=>vM((A.feet&&A.feet[j])||JA.legs[j].an,(B.feet&&B.feet[j])||JB.legs[j].an,k));
  ['toe','hdir','elb','knee'].forEach(q=>{if(A[q]||B[q])o[q]=[0,1].map(j=>{const a=A[q]&&A[q][j],b=B[q]&&B[q][j];return a&&b?vM(a,b,k):(k<.5?a:b)||null})});return o}
// claves [t, postura | (wt)=>postura]
function kfEval(list,wt,cfg){const R=x=>typeof x==='function'?x(wt):x;if(wt<=list[0][0])return R(list[0][1]);for(let i=0;i<list.length-1;i++){const [t0,a]=list[i],[t1,b]=list[i+1];if(wt<t1)return pMix(R(a),R(b),ease((wt-t0)/(t1-t0)),cfg)}return R(list[list.length-1][1])}
// ================== EL CELADOR ==================
// línea 2: empuja la camilla desde el pasillo (camino con curva) — él va detrás, con las manos en el asa
const GPATH=mkPath([[1.65,9.0],[1.65,4.35],...arcPts(.75,4.35,.9,Math.PI/2,Math.PI,12).slice(1),[-.3,3.45]]);
const G_D0=1.6,G_BACK=GUR.len/2+.42;
const gurD=wt=>lerp(G_D0,GPATH.L,ease(seg01(wt,T_G0,T_G1)));
function gurPath(wt){const d=gurD(wt),p=GPATH.at(d);return {x:p[0],z:p[1],yaw:GPATH.yaw(d),body:true,d}}
// cuándo toca la puerta la parte delantera de la camilla
const T_GUR2=(()=>{for(let w=T_G0;w<T_G1;w+=.01){const g=gurPath(w);if(g.z+Math.cos(g.yaw)*GUR.len/2<MZ1+.02)return w}return T_G0})();
function gurHandle(gp,j){const f=[Math.sin(gp.yaw),0,Math.cos(gp.yaw)],r=[Math.cos(gp.yaw),0,-Math.sin(gp.yaw)];return vC([gp.x,GUR.h+.1,gp.z],f,-GUR.len/2-.02,r,(j?1:-1)*(GUR.w/2-.1))}
// asa de la bandeja del 14 y canto libre / palanca de su puerta
const trayHandle=(o,j)=>[D14.cx+(j?.1:-.1),D14.ty+.01,BZ-o-.045];
function leafPt(D,a,dist,y,off=0){const d=[-Math.cos(a),0,-Math.sin(a)],n=[Math.sin(a),0,-Math.cos(a)];return vC([D.hx,y,BZ],d,dist,n,off)}
const LEVER=a=>leafPt(D14,a,DW*.873,1.3,-.035);
function attState(wt){
  // ---- línea 2: la camilla ----
  if(wt>=LT(2)-.2&&wt<LT(3)){const gp=gurPath(wt),G=gait(GPATH,gp.d-G_BACK,ATTC,{step:.56});const fr=skFrame(G.yaw),p={x:G.x,z:G.z,yaw:G.yaw,py:G.py,pitch:.14,feet:G.feet,hands:[gurHandle(gp,0),gurHandle(gp,1)],elb:[-1,1].map(sd=>vC([0,0,0],fr.F,-.4,[0,1,0],-1,fr.R,sd*.35))};return skJoints(p,ATTC)}
  // ---- línea 4: mete la bandeja, cierra la puerta (se aparta mientras la arrastra) y baja la palanca ----
  if(wt>=LT(4)-.6&&wt<LT(5)){const o=tray14(wt),cx=D14.cx;
    if(wt<T_PUSHE){const G=gait(mkPath([[cx,3.06],[cx,4.91]]),1.85-o,ATTC,{step:.5});return skJoints({x:G.x,z:G.z,yaw:0,py:G.py,pitch:.22,feet:G.feet,hands:[trayHandle(o,0),trayHandle(o,1)]},ATTC)}
    const a=door14A(wt),edge=leafPt(D14,Math.max(a,.6),.62,1.27,.02);
    if(wt<T_SHUT+.45){const k=ez(wt,T_SHUT,T_SHUT+.45),G=gait(mkPath([[cx,4.91],[cx-.05,4.45]]),.46*k,ATTC,{yaw:0,step:.45});
      const hand=wt<T_SHUT?vM(trayHandle(0,1),leafPt(D14,1.75,.62,1.27,.02),ez(wt,T_PUSHE,T_SHUT)):edge;return skJoints({x:G.x,z:G.z,yaw:-.1,py:G.py,pitch:.18,feet:G.feet,hands:[null,hand],tw:-.15},ATTC)}
    const k=ez(wt,T_SHUT+.6,T_LATCH-.15),G=gait(mkPath([[cx-.05,4.45],[cx-.15,4.82]]),.38*k,ATTC,{step:.42,yaw:0});
    const lv=LEVER(0),down=ez(wt,T_LATCH-.2,T_LATCH),rel=ez(wt,T_LATCH+.15,T_LATCH+.45),hand=wt<T_SHUT+.6?edge:vM(vM(edge,[lv[0],lv[1]+.08,lv[2]],ez(wt,T_SHUT+.6,T_LATCH-.2)),[lv[0],lv[1]-.06,lv[2]],down);
    return skJoints({x:G.x,z:G.z,yaw:0,py:G.py,pitch:.16,feet:G.feet,hands:[null,rel>0?vM(hand,vC([G.x,.55,G.z],[1,0,0],.24),rel):hand]},ATTC)}
  // ---- línea 6: abre el 14, saca la bandeja y le baja la sábana hasta el pecho ----
  if(wt>=LT(6)&&wt<LE(6)+.4){const cx=D14.cx;
    if(wt<T_DOPEN+.85){const a=door14A(wt),lv=LEVER(a),k=ez(wt,T_DOPEN,T_DOPEN+.5),G=gait(mkPath([[-1.3,4.85],[-1.4,4.45]]),.41*k,ATTC,{yaw:-.15+.4*k,step:.42});
      const lift=ez(wt,T_UNL,T_UNL+.2),hand=wt<T_UNL?null:wt<T_DOPEN+.5?vC(lv,[0,1,0],.06*lift):vM(lv,vC([G.x,.6,G.z],[-1,0,0],.22),ez(wt,T_DOPEN+.5,T_DOPEN+.85));
      return skJoints({x:G.x,z:G.z,yaw:-.15+.4*k,py:G.py,pitch:.12,feet:G.feet,hands:[hand,null]},ATTC)}
    if(wt<T_PULL){const k=ez(wt,T_DOPEN+.85,T_PULL),G=gait(mkPath([[-1.4,4.45],[cx,4.91]]),.53*k,ATTC,{step:.45,yaw:lerp(.25,0,k)});
      return skJoints({x:G.x,z:G.z,yaw:lerp(.25,0,k),py:G.py,pitch:.18,feet:G.feet,hands:[0,1].map(j=>vM(vC([G.x,.6,G.z],[1,0,0],(j?1:-1)*.24),trayHandle(0,j),ez(wt,T_PULL-.35,T_PULL)))},ATTC)}
    const o=tray14(wt);
    if(wt<T_PULL+1.05){const G=gait(mkPath([[cx,4.91],[cx,3.81]]),o,ATTC,{back:true,step:.42});return skJoints({x:G.x,z:G.z,yaw:0,py:G.py,pitch:.2,feet:G.feet,hands:[trayHandle(o,0),trayHandle(o,1)]},ATTC)}
    // la sábana: la coge por el borde de la cabeza y la baja hasta el pecho
    const zf=BZ-1.1,sk=sheetTop(wt),zs=zf+.06+2.05*sk,k=ez(wt,T_PULL+1.05,T_SHEET);
    const hands=[0,1].map(j=>vM(trayHandle(1.1,j),[cx+(j?.17:-.17),D14.ty+.2,zs],k));
    if(wt<T_SHEET+.7)return skJoints(standP(cx,3.81+.2*ez(wt,T_PULL+1.05,T_SHEET+.4),0,{pitch:.18+.3*ez(wt,T_SHEET-.2,T_SHEET+.4),hands}),ATTC);
    // suelta la sábana y retrocede un paso; se queda mirándole la cara
    const r=ez(wt,T_SHEET+.7,T_SHEET+1.6),SP=mkPath([[cx,4.01],[cx+.28,3.82],[cx+.52,3.74]]),G=gait(SP,SP.L*r,ATTC,{step:.36,yaw:-.62*r});
    const rest=[0,1].map(j=>vC([G.x,.86,G.z],[1,0,0],(j?1:-1)*.2,[0,0,1],.1));
    return skJoints({x:G.x,z:G.z,yaw:-.62*r,py:G.py,pitch:lerp(.48,.12,r),feet:G.feet,hands:[0,1].map(j=>vM(hands[j],rest[j],r)),hy:-.05*r,hp:.25*r},ATTC)}
  return null}
const sheetTop=wt=>wt<T_SHEET?0:.25*ez(wt,T_SHEET,T_SHEET+.55);
// ================== EL CUERPO ==================
// tumbado boca arriba: centro de la cabeza, dirección hacia los pies, altura de la superficie
function supineJ(head,dir,y,o={}){const D=vN(dir),U=vK(D,-1),fr=frUF(U,[0,1,0]),R=fr.R,s=CORPSE.s;const pel=vC(head,D,.68*s);pel[1]=y+.115;
  const hands=[-1,1].map(sd=>{const v=vC(pel,R,sd*.25,U,-.04);v[1]=y+.045;return v}),feet=[-1,1].map(sd=>{const v=vC(pel,R,sd*.1,U,-.9);v[1]=y+.075;return v});
  return skJoints({frame:fr,x:pel[0],py:pel[1],z:pel[2],hp:o.hp||-.05,hy:o.hy||0,hands,feet,toe:[-1,1].map(sd=>vN(vC([0,1,0],R,sd*.3,U,-.25))),hdir:[D,D],elb:[[0,-1,0],[0,-1,0]],knee:[[0,1,0],[0,1,0]]},CORPSE)}
function bodyOnGurney(gp){const f=[Math.sin(gp.yaw),0,Math.cos(gp.yaw)],y=GUR.h-.03,head=vC([gp.x,y+.11,gp.z],f,-(GUR.len/2-.2));return supineJ(head,f,y)}
// el camino del cuerpo al salir: por la bandeja, por encima del borde y por el suelo (curva suave, re-muestreada por longitud)
const ZE=BZ-.9;
const CPATH=(()=>{const K0=[[-1.2,1.22,BZ+1.95],[-1.2,1.22,ZE+.3],[-1.2,1.22,ZE+.05],[-1.2,1.12,ZE-.17],[-1.2,.84,ZE-.38],[-1.19,.48,ZE-.52],[-1.17,.19,ZE-.66],[-1.12,.12,ZE-.86],[-.92,.12,ZE-1.02],[-.58,.12,ZE-1.1],[-.15,.12,ZE-1.07],[.27,.12,ZE-.97],[.57,.12,ZE-.84],[.78,.12,ZE-.72]];
  const pts=[];for(let i=0;i<K0.length-1;i++){const p0=K0[Math.max(0,i-1)],p1=K0[i],p2=K0[i+1],p3=K0[Math.min(K0.length-1,i+2)];for(let s=0;s<10;s++){const t=s/10,t2=t*t,t3=t2*t;
    pts.push([0,1,2].map(c=>.5*((2*p1[c])+(-p0[c]+p2[c])*t+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*t2+(-p0[c]+3*p1[c]-3*p2[c]+p3[c])*t3)))}}pts.push(K0[K0.length-1]);
  const cum=[0];for(let i=1;i<pts.length;i++)cum.push(cum[i-1]+vL(vS(pts[i],pts[i-1])));const L=cum[cum.length-1];
  const at=u=>{u=clamp(u,0,L);let lo=0,hi=cum.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(cum[m]<=u)lo=m;else hi=m}const k=(u-cum[lo])/((cum[hi]-cum[lo])||1);return vM(pts[lo],pts[hi],k)};
  const uz=(z,from=0)=>{for(let u=from;u<L;u+=.005){if(at(u)[2]<=z)return u}return L};
  const uy=(y,from=0)=>{for(let u=from;u<L;u+=.005){if(at(u)[1]<=y)return u}return L};
  return {L,at,uz,uy}})();
const U_H0=CPATH.uz(ZE+.13),U_FL=CPATH.uy(.125),U_D1=U_FL-.05,U_D2=U_FL+.5,U_END=CPATH.L;
function cFrame(u){const a=CPATH.at(u-.04),b=CPATH.at(u+.04),T=vN(vS(b,a));let side=vX([0,1,0],T);side=vL(side)<1e-3?[-1,0,0]:vN(side);const N=vN(vX(T,side));return {T,N,fr:frUF(T,vK(N,-1))}}
// cuánto ha avanzado la cabeza por el camino
function crawlU(wt){if(wt<T_SLIDE)return U_H0;if(wt<T_DROP){const k=seg01(wt,T_SLIDE,T_DROP);return lerp(U_H0,U_D1,Math.pow(k,1.6)+.04*Math.sin(k*Math.PI*3)*k*(1-k))}
  if(wt<T_DROP+.22)return lerp(U_D1,U_D2,ease(seg01(wt,T_DROP,T_DROP+.22)));if(wt<T_CRAWL)return U_D2;
  const n=6,k=seg01(wt,T_CRAWL,T_CRAWLE)*n,i=Math.floor(k),f=k-i;return lerp(U_D2,U_END,Math.min(n,i+ease(Math.min(1,f*1.25)))/n)}
// apoyos de las manos en el suelo: adelantados a la cabeza, alternando lados
const PLANTS=(()=>{const o=[];for(let k=0;k<14;k++){const u=U_FL+.42+k*.3;if(u>U_END+.35)break;const j=k%2,F=cFrame(Math.min(u,U_END-.05)),side=vN(vX(F.T,[0,1,0])),p=CPATH.at(Math.min(u,U_END));
  o.push({u,j,p:[p[0]-side[0]*(j?1:-1)*.24,.02,p[2]-side[2]*(j?1:-1)*.24],dir:[F.T[0],0,F.T[2]]})}return o})();
function crawlHand(j,uh,wt){const sd=j?1:-1;const trayG=[D14.cx+sd*.25,D14.ty+.035,ZE+.03];
  if(wt<T_ROLL){// dentro: una mano (la izquierda) agarrada al canto de la puerta que se abre; la otra empujando
    const a=door14A(wt);if(j===0&&wt>=T_LATCH14-.05)return leafPt(D14,a,DW-.02,D14.y0+.26,.03);return [D14.cx+sd*.2,D14.ty+.05,BZ+.12]}
  if(wt<T_SLIDE+.5)return wt<T_SLIDE?vM(leafPt(D14,door14A(wt),DW-.02,D14.y0+.26,.03),trayG,j===0?ez(wt,T_ROLL,T_ROLL+.3):1):trayG;
  const first=[[-1.47,.02,ZE-.62],[-.93,.02,ZE-.62]][j];
  if(wt<T_DROP-.15)return vM(trayG,first,ez(wt,T_SLIDE+.5,T_DROP-.15));
  let cur=first,prev=first,ku=-1;PLANTS.forEach(pl=>{if(pl.j===j&&uh>=pl.u-.55){prev=cur;cur=pl.p;ku=pl.u}});
  if(ku<0)return first;const k=clamp((uh-(ku-.55))/.12);const q=vM(prev,cur,ease(k));q[1]+=.12*Math.sin(Math.PI*k);return q}
function crawlJ(wt){const uh=crawlU(wt),s=CORPSE.s,dz=.9-tray14(wt);const P=u=>{const p=CPATH.at(u);return p[2]>=ZE-1e-6?[p[0],p[1],p[2]+dz]:p};
  const Fh=cFrame(uh),Fs=cFrame(uh-.2),Fp=cFrame(uh-.68);
  const head=vC(P(uh),Fh.N,.05),nt=P(uh-.1),nb=P(uh-.16),shC=P(uh-.2),chest=P(uh-.43),pel=P(uh-.68);
  const R=Fs.fr.R,Rp=Fp.fr.R;const shL=vC(shC,R,-.185*s),shR=vC(shC,R,.185*s),hipL=vC(pel,Rp,-.095*s),hipR=vC(pel,Rp,.095*s);
  const onFloor=wt>=T_DROP;const hf=frRot(Fh.fr,Math.sin(wt*1.7)*.15,onFloor?-.75:-.2,0);
  const arms=[0,1].map(j=>{const sh=j?shR:shL,sd=j?1:-1,tg=crawlHand(j,uh,wt),pole=vC([0,0,0],R,sd,Fh.N,.7);const r=ik3(sh,tg,.29*s,.27*s,pole);const hd=wt>=T_DROP?vN(vC([0,0,0],Fh.T,1,[0,-1,0],.3)):vN(vS(r.e,r.j));return {sh,el:r.j,wr:r.e,ht:vC(r.e,hd,.16*s)}});
  const legs=[0,1].map(j=>{const sd=j?1:-1,u1=uh-1.13,u2=uh-1.57,F1=cFrame(u1),F2=cFrame(u2);const kn=vC(P(u1),F1.fr.R,sd*.1,F1.N,-.05),an=vC(P(u2),F2.fr.R,sd*.11,F2.N,-.07);
    return {hp:j?hipR:hipL,kn,an,toe:vC(an,F2.T,-.06,F2.N,-.08)}});
  return {pel,chest,shC,nb,nt,head,hipL,hipR,arms,legs,fr:Fp.fr,up:Fs.fr,hf,s}}
// se levanta: a cuatro patas, de rodillas, de pie (a tirones) y se queda encorvado mirando a la puerta
const RISE=(()=>{const T=cFrame(U_END-.4).T,yaw=Math.atan2(T[0],T[2]),pe=CPATH.at(U_END-.68),fr=skFrame(yaw),F=fr.F,R=fr.R,X=pe[0],Z=pe[2];
  const at=(f,r,y)=>[X+F[0]*f+R[0]*r,y,Z+F[2]*f+R[2]*r];const yaw2=Math.atan2(1.65-X,MZ1-Z),YS=2.25;
  return {yaw,yaw2,X,Z,keys:[
    [T_RISE+.05,{x:X,z:Z,yaw,py:.42,pitch:1.38,hunch:.1,hp:-.55,hands:[at(.62,-.22,.02),at(.62,.22,.02)],hdir:[F,F],feet:[at(-.48,-.12,.06),at(-.48,.12,.06)],toe:[vC(F,[0,1,0],-.6),vC(F,[0,1,0],-.6)].map(v=>vK(v,-1)),knee:[vC(F,[0,1,0],-.5),vC(F,[0,1,0],-.5)]}],
    [T_RISE+.55,{x:X+F[0]*.05,z:Z+F[2]*.05,yaw,py:.5,pitch:1.15,hunch:.15,hp:-.35,hands:[at(.55,-.22,.02),at(.58,.22,.02)],hdir:[F,F],feet:[at(-.45,-.12,.06),at(-.45,.12,.06)],toe:[vK(F,-1),vK(F,-1)],knee:[vC(F,[0,1,0],-.5),vC(F,[0,1,0],-.5)]}],
    [T_RISE+.95,{x:X+F[0]*.1,z:Z+F[2]*.1,yaw,py:.55,pitch:.35,hunch:.4,hp:.55,hr:.2,feet:[at(.45,-.12,.075),at(-.35,.12,.06)],toe:[F,vK(F,-1)],knee:[F,vC(F,[0,1,0],-.5)]}],
    [T_RISE+1.3,{x:X+F[0]*.18,z:Z+F[2]*.18,yaw,py:.72,pitch:.6,hunch:.35,hp:.65,hr:.25,feet:[at(.4,-.12,.075),at(.05,.12,.075)]}],
    [T_UP,(w)=>Object.assign(standP(X+F[0]*.3,Z+F[2]*.3,lerpAng(yaw,YS,.6),{stance:.13}),{py:.92,pitch:.24,hunch:.28,roll:.1,hp:.45,hr:.15})],
    [T_UP+.6,(w)=>Object.assign(standP(X+F[0]*.3,Z+F[2]*.3,YS,{stance:.13}),{py:.92,pitch:.22+.03*Math.sin(w*2.6),hunch:.26+.06*Math.sin(w*2.6),roll:.1,hp:.4+.04*Math.sin(w*1.3),hr:.15})],
    [LT(14)-.15,(w)=>Object.assign(standP(X+F[0]*.3,Z+F[2]*.3,YS,{stance:.13}),{py:.92,pitch:.22+.03*Math.sin(w*2.6),hunch:.26+.06*Math.sin(w*2.6),roll:.1,hp:.4,hr:.15})],
    [LT(14)+.25,(w)=>{const p=standP(X+F[0]*.3,Z+F[2]*.3,lerpAng(YS,yaw2,.5),{stance:.13});p.feet[1][1]=.16;return Object.assign(p,{py:.9,pitch:.2,hunch:.28,roll:.06,hp:.3,hr:.1})}],
    [LT(14)+.6,(w)=>Object.assign(standP(X+F[0]*.3,Z+F[2]*.3,yaw2,{stance:.13}),{py:.92,pitch:.22+.03*Math.sin(w*2.6),hunch:.26+.06*Math.sin(w*2.6),roll:.1,hp:.4+.04*Math.sin(w*1.3),hr:.15})]]}})();
// ¿dónde está y cómo? (en la bandeja: lo pinta la bandeja, con el corte en la boca de la nevera; fuera: es un objeto más de la sala)
function bodyState(wt){
  if(wt>=LT(4)-.6&&wt<LT(7)+.1){const o=tray14(wt),zf=BZ-o,J=supineJ([D14.cx,D14.ty+.115,zf+.2],[0,0,1],D14.ty);return {where:'tray',J,alive:false,sheet:sheetTop(wt),sheetP:{o:[D14.cx,D14.ty,zf+.02],dir:[0,0,1]}}}
  if(wt>=T_LATCH14-.05&&wt<LT(16)){
    if(wt<T_RISE+.05){const J=crawlJ(wt),inside=[J.head,J.shC,J.pel,J.legs[0].an].some(p=>p[2]>BZ-.02);return {where:inside?'tray':'room',J,alive:true,eyes:1,mouth:.55}}
    const J0=crawlJ(T_RISE+.05),J1=skJoints(neckTurn(kfEval(RISE.keys,wt,CORPSE),wt),CORPSE);return {where:'room',J:wt<T_RISE+.45?skMix(J0,J1,ez(wt,T_RISE+.05,T_RISE+.45)):J1,alive:true,eyes:1,mouth:.45,ribs:wt>T_UP-.3?1.6:0}}
  if(wt>=LT(16)&&wt<T_THUD+.05)return {where:'room',J:skJoints(creatureLate(wt),CORPSE),alive:true,eyes:1,mouth:.5};
  if(wt>=T_JUMP&&wt<LT(18)){const p=creatureAfter(wt);return p?{where:'room',J:skJoints(p,CORPSE),alive:true,eyes:1,mouth:.4}:null}
  return null}
// línea 14: gira la cabeza hacia la cámara — primero despacio (unos 100°), luego el chasquido hasta quedar casi del revés (~172°)
const T_NK0=WT(14,.9),T_NK1=WT(14,1.6),T_CRACK=WT(14,2.66);
const neckYaw=wt=>wt<T_NK0?0:1.72*ez(wt,T_NK0,T_NK1)+1.29*ez(wt,T_CRACK-.03,T_CRACK+.16)+(wt>T_CRACK+.16?.025*Math.sin(wt*23)*Math.exp(-(wt-T_CRACK)*3):0);
function neckTurn(p,wt){if(wt<T_NK0)return p;const k=ez(wt,T_NK0,T_NK1);return Object.assign({},p,{hy:neckYaw(wt),hp:lerp(p.hp||0,-.06,k),hr:lerp(p.hr||0,.16,k)})}
// ---- 4:31: de pie junto a la puerta, de cara a la pared y con la cabeza vuelta del todo hacia la cámara ----
const CRW={x:.9,z:5.08,yaw:.6};
function creatureLate(wt){const base=standP(CRW.x,CRW.z,CRW.yaw,{stance:.12});Object.assign(base,{py:.93,pitch:.12,hunch:.2,roll:.08,hy:Math.PI-.02,hp:-.05+.02*Math.sin(wt*1.1),hr:.12});
  if(wt<T_GRAB)return base;
  // se lanza por detrás de la doctora: dos zancadas, los brazos por delante
  const d=docState(T_THUD),tgt=d?[d.pel[0],0,d.pel[2]]:[.55,0,4.3];const yaw=Math.atan2(tgt[0]-CRW.x,tgt[2]-CRW.z);
  const P=mkPath([[CRW.x,CRW.z],[lerp(CRW.x,tgt[0],.72),lerp(CRW.z,tgt[2],.72)]]),G=gait(P,P.L*ez(wt,T_GRAB,T_THUD),CORPSE,{step:.7,yaw:lerpAng(CRW.yaw,yaw,ez(wt,T_GRAB,T_GRAB+.15))});
  const fr=skFrame(G.yaw);return {x:G.x,z:G.z,yaw:G.yaw,py:G.py-.03,feet:G.feet,pitch:.35,hunch:.2,hy:lerp(Math.PI-.02,0,ez(wt,T_GRAB,T_GRAB+.2)),hp:.1,hands:[-1,1].map(sd=>vC([G.x,1.3,G.z],fr.F,.55,fr.R,sd*.2))}}
// ---- 4:33: cierra el 15 con la mano (la doctora ya está dentro) y se va por la puerta ----
const WOUT=mkPath([[.05,4.55],[.75,4.42],[1.5,4.6],[1.65,5.2],[1.65,6.8]]);
const T_WALK=T_CLOSE15+.2;
function creatureAfter(wt){if(wt<T_WALK){const a=door15A(wt),hp=leafPt(D15,Math.max(a,.75),.55,1.27,.03),push=wt<T_JUMP+.7;const k=ez(wt,T_JUMP,T_JUMP+.7);
    return Object.assign(standP(.05-.12*k,4.55+.1*k,-1.15,{stance:.13,fo:.12}),{py:.93,pitch:.3,hunch:.22,roll:.08,hp:.3,hands:[push?hp:vM(hp,[-.1,.7,4.45],ez(wt,T_JUMP+.7,T_WALK)),null]})}
  const d=(wt-T_WALK)*1.35;if(d>WOUT.L-.2)return null;const G=gait(WOUT,d,CORPSE,{step:.6});return {x:G.x,z:G.z,yaw:G.yaw,py:G.py-.02,feet:G.feet,pitch:.22,hunch:.25,roll:.1,hp:.35,hr:.12}}
// ================== LA DOCTORA ==================
const DPATH=mkPath([[1.65,6.5],[1.65,5.05],[1.2,4.45],[.5,4.15],[-.2,4.0]]);
function docState(wt){if(wt<T_DOC-.6||wt>=T_THUD+.05)return null;const d=(wt-(T_DOC-.6))*1.12,G=gait(DPATH,d,DOCC,{step:.52});const fr=skFrame(G.yaw);
  const aim=[D14.cx,D14.ty+.1,ZE+.2],sh=vC([G.x,1.33,G.z],fr.R,.17),hand=vC(sh,vN(vS(aim,sh)),.5);
  if(wt>=T_GRAB+.1){// se gira al oír algo detrás
    const k=ez(wt,T_GRAB+.1,T_THUD);return skJoints({x:G.x,z:G.z,yaw:G.yaw,py:G.py,feet:G.feet,pitch:.05,tw:-.5*k,hy:-.9*k,hands:[null,vM(hand,vC(sh,fr.F,.25,fr.R,-.25,[0,1,0],-.1),k)]},DOCC)}
  return skJoints({x:G.x,z:G.z,yaw:G.yaw,py:G.py,feet:G.feet,pitch:.05,hy:.25,hands:[null,hand]},DOCC)}
function docInDrawer(){return supineJ([D15.cx,D15.ty+.115,BZ+.24],[0,0,1],D15.ty)}
// la linterna: en su mano mientras anda; después, tirada en el suelo apuntando al 15
const FLASH_FLOOR=[.62,.035,4.26];
function flashState(wt){if(wt>=T_DOC-.6&&wt<T_THUD){const J=docState(wt);if(!J)return null;const h=J.arms[1].ht,w=J.arms[1].wr,dir=vN(vS(h,w));const aim=[D14.cx,D14.ty+.1,ZE+.2];const d2=vN(vS(aim,h));return {on:1,pos:h,dir:d2,hit:aim,held:1}}
  if(wt>=T_JUMP&&wt<LT(19)+9){const tg=[D15.cx-.05,D15.y0+.25,BZ];return {on:wt<LT(18)?1:.35,pos:FLASH_FLOOR,dir:vN(vS(tg,FLASH_FLOOR)),hit:tg,held:0}}return null}

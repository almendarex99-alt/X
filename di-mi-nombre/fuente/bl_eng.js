// ===== Motor 3D de pasillos para Backrooms (niveles 0-5): polígonos con recorte, luces puntuales y orden del pintor =====
const VPH=H*.5;
function cam3(c){const cy=Math.cos(c.yaw||0),sy=Math.sin(c.yaw||0),cp=Math.cos(c.pitch||0),sp=Math.sin(c.pitch||0),F=c.F||980;
  const tr=(x,y,z)=>{const dx=x-c.x,dy=y-c.y,dz=z-c.z;const xr=dx*cy-dz*sy,z1=dx*sy+dz*cy;return [xr,dy*cp-z1*sp,dy*sp+z1*cp]};
  const pr=v=>[W/2+F*v[0]/v[2],VPH-F*v[1]/v[2]];
  return {c,F,tr,pr,P:(x,y,z)=>{const v=tr(x,y,z);return v[2]>.08?[...pr(v),v[2]]:null}}}
function clipProj(K,pts){const v=pts.map(p=>K.tr(p[0],p[1],p[2]));const N=.1,o=[];let d=0,all=true;
  for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length],ai=a[2]>=N,bi=b[2]>=N;d+=a[2];if(!ai)all=false;if(ai)o.push(a);
    if(ai!==bi){const k=(N-a[2])/(b[2]-a[2]);o.push([a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,N])}}
  if(o.length<3)return null;return {s:o.map(K.pr),d:d/v.length,all}}
const rgb=(c,k=1)=>`rgb(${clamp(c[0]*k,0,255)|0},${clamp(c[1]*k,0,255)|0},${clamp(c[2]*k,0,255)|0})`;
const rgba=(c,a)=>`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${a})`;
// tramos de pasillo: origen, ángulo y longitud; u = lateral (+ derecha), s = a lo largo
function sec(ox,oz,a,len){return {ox,oz,a,len,ca:Math.cos(a),sa:Math.sin(a),turn:0,prev:0}}
const wp=(S,u,y,s)=>[S.ox+s*S.sa+u*S.ca,y,S.oz+s*S.ca-u*S.sa];
function chain(list,x=0,z=0,a=0){const out=[];let prev=0;list.forEach(([len,turn])=>{const S=sec(x,z,a,len);S.turn=turn||0;S.prev=prev;prev=S.turn;out.push(S);x+=len*Math.sin(a);z+=len*Math.cos(a);a+=turn||0});return out}
function along(secs,d,blend=1.6){let acc=0;for(let i=0;i<secs.length;i++){const S=secs[i];if(d<=acc+S.len||i===secs.length-1){const s=d-acc;const p=wp(S,0,0,s);let a=S.a;
  if(S.turn&&s>S.len-blend)a+=S.turn*.5*ease(clamp((s-(S.len-blend))/blend));if(S.prev&&s<blend)a-=S.prev*.5*(1-ease(clamp(s/blend)));return {x:p[0],z:p[2],a}}acc+=S.len}}
function lightAt(env,x,y,z){let L=env.amb||0;const f=env.fall||.08;for(const l of env.lights){const on=l.on??1;if(on<=0)continue;const d=(x-l.x)**2+(y-l.y)**2*1.4+(z-l.z)**2;L+=l.i*on/(1+d*f)}return Math.min(L,env.max||1.5)}
function drawWorld(g,K,Q,env){const items=[];
  for(const q of Q){const pr=clipProj(K,q.p);if(!pr)continue;let a=1e9,b=-1e9,c=1e9,d=-1e9;for(const s of pr.s){if(s[0]<a)a=s[0];if(s[0]>b)b=s[0];if(s[1]<c)c=s[1];if(s[1]>d)d=s[1]}
    if(!q.nocull&&(b<-80||a>W+80||d<-80||c>H+80))continue;pr.q=q;pr.cx=(a+b)/2;pr.cy=(c+d)/2;pr.bb=[a,c,b,d];pr.k=pr.d-(q.bias||0);items.push(pr)}
  items.sort((x,y)=>y.k-x.k);const tn=env.tint||[1,1,1],fc=env.fogC||[0,0,0];
  for(const it of items){const q=it.q;let L;
    if(q.e){L=q.e}else{let m0=0,m1=0,m2=0;for(const p of q.p){m0+=p[0];m1+=p[1];m2+=p[2]}const n=q.p.length;L=lightAt(env,m0/n,m1/n,m2/n);
      if(env.torch){const dx=(it.cx-env.torch.x)/W,dy=(it.cy-env.torch.y)/H;L+=env.torch.i*Math.exp(-(dx*dx+dy*dy)*7)*Math.exp(-it.d*.11)}}
    const fk=env.fogD?(1-Math.exp(-it.d*env.fogD))*(q.e?.5:1):0;it.L=L;it.fk=fk;
    const cc=q.c,r=lerp(cc[0]*tn[0]*L,fc[0],fk),gg=lerp(cc[1]*tn[1]*L,fc[1],fk),bb=lerp(cc[2]*tn[2]*L,fc[2],fk);
    g.beginPath();it.s.forEach((s,i)=>i?g.lineTo(s[0],s[1]):g.moveTo(s[0],s[1]));g.closePath();
    if(q.grad&&it.all){const p0=K.P(...q.p[0]),p1=K.P(...q.p[1]);if(p0&&p1){const gr=g.createLinearGradient(p1[0],p1[1],p0[0],p0[1]);gr.addColorStop(0,`rgb(${r*.7|0},${gg*.7|0},${bb*.7|0})`);gr.addColorStop(.3,`rgb(${Math.min(255,r*1.5)|0},${Math.min(255,gg*1.5)|0},${Math.min(255,bb*1.5)|0})`);gr.addColorStop(1,`rgb(${r*.35|0},${gg*.35|0},${bb*.35|0})`);g.fillStyle=gr}else g.fillStyle=`rgb(${r|0},${gg|0},${bb|0})`}
    else g.fillStyle=`rgb(${clamp(r,0,255)|0},${clamp(gg,0,255)|0},${clamp(bb,0,255)|0})`;
    if(q.a!=null){g.globalAlpha=q.a;g.fill();g.globalAlpha=1}else g.fill();
    if(q.f){CUR={it,env};q.f(g,K,it,q,env);CUR=null}}}
// dibuja un diseño 2D (dw×dh) sobre un cuadrilátero proyectado (A arriba-izq, B arriba-der, D abajo-izq)
function onQuad(g,A,B,D,dw,dh,fn){g.save();g.transform((B[0]-A[0])/dw,(B[1]-A[1])/dw,(D[0]-A[0])/dh,(D[1]-A[1])/dh,A[0],A[1]);fn(g);g.restore()}
// ---------- texturas con perspectiva real ----------
// El dibujo 2D (dw×dh) se pinta en una textura y se proyecta sobre el rectángulo 3D P=[arriba-izq, arriba-der, abajo-izq, abajo-der]
// subdividiéndolo en una malla: cada celda se proyecta en 3D, así puertas, cuadros y carteles siguen el ángulo de la cámara.
const TEX=mk(1280,1600),tx=TEX.getContext('2d');let CUR=null;
const faceW=(S,u,s0,s1,y0,y1)=>{const l=u<0,a=l?s0:s1,b=l?s1:s0;return [wp(S,u,y1,a),wp(S,u,y1,b),wp(S,u,y0,a),wp(S,u,y0,b)]};
const tq4=(A,B,D)=>[A,B,D,[B[0]+D[0]-A[0],B[1]+D[1]-A[1],B[2]+D[2]-A[2]]];
function texTri(g,s0,s1,s2,t0,t1,t2,tw,th){const den=(t1[0]-t0[0])*(t2[1]-t0[1])-(t2[0]-t0[0])*(t1[1]-t0[1]);if(Math.abs(den)<1e-9)return;
  const a=((s1[0]-s0[0])*(t2[1]-t0[1])-(s2[0]-s0[0])*(t1[1]-t0[1]))/den,c=((s2[0]-s0[0])*(t1[0]-t0[0])-(s1[0]-s0[0])*(t2[0]-t0[0]))/den,
    b=((s1[1]-s0[1])*(t2[1]-t0[1])-(s2[1]-s0[1])*(t1[1]-t0[1]))/den,d=((s2[1]-s0[1])*(t1[0]-t0[0])-(s1[1]-s0[1])*(t2[0]-t0[0]))/den,e=s0[0]-a*t0[0]-c*t0[1],f=s0[1]-b*t0[0]-d*t0[1];
  const cx=(s0[0]+s1[0]+s2[0])/3,cy=(s0[1]+s1[1]+s2[1])/3,ex=p=>{const dx=p[0]-cx,dy=p[1]-cy,l=Math.hypot(dx,dy)||1;return [p[0]+dx/l*.8,p[1]+dy/l*.8]};
  const q0=ex(s0),q1=ex(s1),q2=ex(s2);g.save();g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.lineTo(q2[0],q2[1]);g.closePath();g.clip();g.transform(a,b,c,d,e,f);
  const sx=Math.max(0,Math.floor(Math.min(t0[0],t1[0],t2[0]))-1),sy=Math.max(0,Math.floor(Math.min(t0[1],t1[1],t2[1]))-1),sw=Math.min(tw,Math.ceil(Math.max(t0[0],t1[0],t2[0]))+1)-sx,sh=Math.min(th,Math.ceil(Math.max(t0[1],t1[1],t2[1]))+1)-sy;
  if(sw>0&&sh>0)g.drawImage(TEX,sx,sy,sw,sh,sx,sy,sw,sh);g.restore()}
function texQuad(g,K,P,dw,dh,fn,sh){const c=P.map(p=>K.P(p[0],p[1],p[2]));const vis=c.filter(Boolean);
  const full=vis.length===4;let ex,ey,zr=1;
  if(full){ex=Math.max(Math.hypot(c[1][0]-c[0][0],c[1][1]-c[0][1]),Math.hypot(c[3][0]-c[2][0],c[3][1]-c[2][1]));ey=Math.max(Math.hypot(c[2][0]-c[0][0],c[2][1]-c[0][1]),Math.hypot(c[3][0]-c[1][0],c[3][1]-c[1][1]));
    const zs=c.map(p=>p[2]);zr=Math.max(...zs)/Math.min(...zs);if(c.every(p=>p[0]<-20)||c.every(p=>p[0]>W+20)||c.every(p=>p[1]<-20)||c.every(p=>p[1]>H+20))return}
  else{const ww=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1],P[1][2]-P[0][2]),hh=Math.hypot(P[2][0]-P[0][0],P[2][1]-P[0][1],P[2][2]-P[0][2]);const zm=Math.max(.3,Math.min(...vis.map(p=>p[2]),9));ex=K.F*ww/zm;ey=K.F*hh/zm}
  if(ex<1.5&&ey<1.5)return;const tw=Math.max(8,Math.min(1280,Math.ceil(ex*1.05))),th=Math.max(8,Math.min(1600,Math.ceil(ey*1.05)));
  tx.setTransform(1,0,0,1,0,0);tx.globalCompositeOperation='source-over';tx.globalAlpha=1;tx.clearRect(0,0,tw+4,th+4);tx.save();tx.beginPath();tx.rect(0,0,tw,th);tx.clip();tx.scale(tw/dw,th/dh);fn(tx);tx.restore();
  const s=sh===false?null:(sh||(CUR&&!CUR.it.q.e?{L:CUR.it.L,fk:CUR.it.fk,fc:CUR.env.fogC||[0,0,0]}:null));
  if(s){tx.globalCompositeOperation='source-atop';const dk=clamp(1-s.L,0,.9);if(dk>0){tx.fillStyle=`rgba(0,0,0,${dk})`;tx.fillRect(0,0,tw,th)}if(s.fk>.01){tx.fillStyle=rgba(s.fc,s.fk);tx.fillRect(0,0,tw,th)}tx.globalCompositeOperation='source-over'}
  let n=full?Math.min(12,Math.max(1,Math.ceil(Math.sqrt(Math.max(ex,ey)*(zr-1)/4)))):10;
  if(n===1){const px=c[1][0]+c[2][0]-c[0][0],py=c[1][1]+c[2][1]-c[0][1];if(Math.hypot(px-c[3][0],py-c[3][1])<1){g.save();g.transform((c[1][0]-c[0][0])/tw,(c[1][1]-c[0][1])/tw,(c[2][0]-c[0][0])/th,(c[2][1]-c[0][1])/th,c[0][0],c[0][1]);g.drawImage(TEX,0,0,tw,th,0,0,tw,th);g.restore();return}n=2}
  const l3=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];const G=[];
  for(let i=0;i<=n;i++){G.push([]);const top=l3(P[0],P[1],i/n),bot=l3(P[2],P[3],i/n);for(let j=0;j<=n;j++){const w=l3(top,bot,j/n);G[i].push(K.P(w[0],w[1],w[2]))}}
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){const a=G[i][j],b=G[i+1][j],cc=G[i][j+1],d=G[i+1][j+1];if(!a||!b||!cc||!d)continue;
    const ta=[i/n*tw,j/n*th],tb=[(i+1)/n*tw,j/n*th],tc=[i/n*tw,(j+1)/n*th],td=[(i+1)/n*tw,(j+1)/n*th];texTri(g,a,b,cc,ta,tb,tc,tw,th);texTri(g,b,d,cc,tb,td,tc,tw,th)}}
// cara de pared (u fijo) entre s0..s1 y y0..y1 → esquinas proyectadas (mirando hacia el centro del pasillo)
function wallFace(K,S,u,s0,s1,y0,y1){const side=u<0?-1:1;const a=K.P(...wp(S,u,y1,side<0?s0:s1)),b=K.P(...wp(S,u,y1,side<0?s1:s0)),d=K.P(...wp(S,u,y0,side<0?s0:s1));return a&&b&&d?[a,b,d]:null}
// vertical: cara perpendicular al pasillo (s fijo), de u0 a u1
const vq=(S,u0,u1,y0,y1,s)=>[wp(S,u0,y0,s),wp(S,u0,y1,s),wp(S,u1,y1,s),wp(S,u1,y0,s)];
const wq=(S,u,y0,y1,s0,s1)=>[wp(S,u,y0,s0),wp(S,u,y1,s0),wp(S,u,y1,s1),wp(S,u,y0,s1)];
const hq=(S,u0,u1,y,s0,s1)=>[wp(S,u0,y,s0),wp(S,u1,y,s0),wp(S,u1,y,s1),wp(S,u0,y,s1)];
// brillo aditivo alrededor de una luz proyectada
function glowAt(g,x,y,r,col,a){if(a<=0||r<1)return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,rgba(col,a));gr.addColorStop(.35,rgba(col,a*.35));gr.addColorStop(1,rgba(col,0));g.save();g.globalCompositeOperation='lighter';g.fillStyle=gr;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}

// ---------- constructor de pasillos ----------
// o: w,h, wall(side,s)->color, floor(s,u)->color, ceil, wallF/floorF/ceilF (detalle), open:[{side,a,b,dep}], noEnd, split (altura de zócalo), wallLo(side,s)
function buildCorr(Q,S,o){const w=o.w,h=o.h,st=o.step||1;const m0=w*Math.tan(Math.abs(S.prev)/2),m1=w*Math.tan(Math.abs(S.turn)/2),sp=Math.sign(S.prev),sn=Math.sign(S.turn);
  const open=o.open||[];const isOpen=(side,s,s2)=>open.find(p=>p.side===side&&s<p.b&&s2>p.a);
  [-1,1].forEach(side=>{const u=side*w;let a=side<0?-sp*m0:sp*m0,b=side<0?S.len+sn*m1:S.len-sn*m1;if(o.s0!=null)a=Math.max(a,o.s0);
    for(let s=a;s<b-1e-3;){const stp=s<18?st:s<36?st*2:st*4,s2=Math.min(b,s+stp);if(!isOpen(side,s,s2)){
      if(o.split){Q.push({p:wq(S,u,0,o.split,s,s2),c:o.wallLo(side,s),f:o.wallLoF,side,s0:s,s1:s2,S,u,y0:0,y1:o.split});Q.push({p:wq(S,u,o.split,h,s,s2),c:o.wall(side,s),f:o.wallF,side,s0:s,s1:s2,S,u,y0:o.split,y1:h})}
      else Q.push({p:wq(S,u,0,h,s,s2),c:o.wall(side,s),f:o.wallF,side,s0:s,s1:s2,S,u,y0:0,y1:h})}s=s2}});
  const nu=Math.max(1,Math.ceil(2*w/(o.cell||2)));
  for(let s=o.s0??0;s<S.len-1e-3;){const stp=s<18?st:s<36?st*2:st*4,s2=Math.min(S.len,s+stp);
    for(let k=0;k<nu;k++){const u0=-w+2*w*k/nu,u1=-w+2*w*(k+1)/nu;Q.push({p:hq(S,u0,u1,0,s,s2),c:o.floor(s,u0),f:o.floorF,S,s0:s,s1:s2,u0,u1,fl:1});
      if(!o.noCeil)Q.push({p:hq(S,u0,u1,h,s,s2),c:o.ceil(s,u0),f:o.ceilF,S,s0:s,s1:s2,u0,u1,ce:1})}s=s2}
  if(S.turn){const C=wp(S,0,0,S.len),uo=-sn*w,an=S.a+S.turn;[0,h].forEach(y=>{const A=wp(S,uo,y,S.len),M=wp(S,uo,y,S.len+m1),B=[C[0]+uo*Math.cos(an),y,C[2]-uo*Math.sin(an)];Q.push({p:[[C[0],y,C[2]],A,M,B],c:y?o.ceil(S.len,0):o.floor(S.len,0)})})}
  else if(!o.noEnd)Q.push({p:vq(S,-w,w,0,h,S.len),c:o.endC||o.wall(1,S.len),f:o.endF,S,end:1});
  open.forEach(p=>{const uo=p.side*w,ub=p.side*(w+p.dep);Q.push({p:wq(S,ub,0,h,p.a,p.b),c:o.wall(p.side,p.a),f:o.wallF,S,u:ub,s0:p.a,s1:p.b,y0:0,y1:h,side:p.side});
    Q.push({p:[wp(S,uo,0,p.a),wp(S,uo,h,p.a),wp(S,ub,h,p.a),wp(S,ub,0,p.a)],c:o.wall(p.side,p.a)});Q.push({p:[wp(S,uo,0,p.b),wp(S,uo,h,p.b),wp(S,ub,h,p.b),wp(S,ub,0,p.b)],c:o.wall(p.side,p.b)});
    const u0=Math.min(uo,ub),u1=Math.max(uo,ub);Q.push({p:hq(S,u0,u1,0,p.a,p.b),c:o.floor(p.a,u0)});if(!o.noCeil)Q.push({p:hq(S,u0,u1,h,p.a,p.b),c:o.ceil(p.a,u0)})})}
// tubería a lo largo de la pared (caja con degradado = cilindro)
function pipe(Q,S,side,w,y,r,c,s0,s1,o={}){const uf=side*(w-2*r-(o.off||0));for(let s=s0;s<s1-1e-3;){const s2=Math.min(s1,s+(s<20?1.5:4));
    Q.push({p:[wp(S,uf,y-r,s),wp(S,uf,y+r,s),wp(S,uf,y+r,s2),wp(S,uf,y-r,s2)],c,grad:1,bias:.15+(o.bias||0),f:o.f,S,s0:s,s1:s2,py:y,pr:r,pu:uf});s=s2}
  for(let s=Math.ceil(s0/3)*3;s<s1;s+=3)Q.push({p:[wp(S,uf-side*.02,y-r*1.3,s),wp(S,uf-side*.02,y+r*1.3,s),wp(S,uf-side*.02,y+r*1.3,s+.12),wp(S,uf-side*.02,y-r*1.3,s+.12)],c:c.map(v=>v*.6),bias:.2+(o.bias||0)})}
// tubería por el techo, a lo largo
function cpipe(Q,S,u,y,r,c,s0,s1){for(let s=s0;s<s1-1e-3;){const s2=Math.min(s1,s+(s<20?1.5:4));Q.push({p:[wp(S,u-r,y-r,s),wp(S,u+r,y-r,s),wp(S,u+r,y-r,s2),wp(S,u-r,y-r,s2)],c,bias:.12});s=s2}}
// caja pegada a la pared (máquinas, armarios, calderas)
function box(Q,S,side,w,s0,len,dep,y0,y1,c,o={}){const uf=side*(w-dep),uw=side*w;Q.push({p:wq(S,uf,y0,y1,s0,s0+len),c,f:o.f,S,u:uf,s0,s1:s0+len,y0,y1,side,bias:.3+(o.bias||0),kind:o.kind,data:o.data});
  Q.push({p:[wp(S,uw,y0,s0),wp(S,uw,y1,s0),wp(S,uf,y1,s0),wp(S,uf,y0,s0)],c:c.map(v=>v*.7),bias:.3+(o.bias||0)});
  if(y1<(o.h||9))Q.push({p:hq(S,Math.min(uf,uw),Math.max(uf,uw),y1,s0,s0+len),c:c.map(v=>v*1.15),bias:.3+(o.bias||0)})}
// líneas de ladrillo / juntas sobre una cara de pared
function brickF(rows,jl,col='rgba(0,0,0,.33)'){return (g,K,it,q)=>{if(it.d>13||!it.all)return;const {S,u}=q;g.strokeStyle=col;g.lineWidth=Math.max(1,K.F*.012/it.d);g.beginPath();
  for(let y=q.y0+rows,r=0;y<q.y1;y+=rows,r++){const a=K.P(...wp(S,u,y,q.s0)),b=K.P(...wp(S,u,y,q.s1));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}
    for(let s=Math.ceil((q.s0-(r%2)*jl/2)/jl)*jl+(r%2)*jl/2;s<q.s1;s+=jl){const c=K.P(...wp(S,u,y-rows,s)),d=K.P(...wp(S,u,y,s));if(c&&d){g.moveTo(c[0],c[1]);g.lineTo(d[0],d[1])}}}g.stroke()}}
function gridF(step,col){return (g,K,it,q)=>{if(it.d>16||!it.all)return;const {S}=q,y=q.ce?q.p[0][1]:0;g.strokeStyle=col;g.lineWidth=Math.max(1,K.F*.01/it.d);g.beginPath();
  for(let s=Math.ceil(q.s0/step)*step;s<=q.s1;s+=step){const a=K.P(...wp(S,q.u0,y,s)),b=K.P(...wp(S,q.u1,y,s));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}
  for(let u=Math.ceil(q.u0/step)*step;u<=q.u1;u+=step){const a=K.P(...wp(S,u,y,q.s0)),b=K.P(...wp(S,u,y,q.s1));if(a&&b){g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1])}}g.stroke()}}
// fluorescente de techo + su luz
function tube(Q,env,S,u,y,s,on,o={}){const p=wp(S,u,y-.06,s);env.lights.push({x:p[0],y:p[1],z:p[2],i:o.i||1,on});
  const lw=o.lw||.18,ll=o.ll||.65;Q.push({p:hq(S,u-lw,u+lw,y-.02,s-ll,s+ll),c:on>.3?(o.col||[235,245,235]):[40,42,40],e:on>.3?on*(o.e||1):.6,bias:.05,f:(g,K,it)=>{if(on>.3)glowAt(g,it.cx,it.cy,K.F*(o.gr||1.5)/it.d,o.gcol||[220,235,220],.3*on*(1-it.fk))}})}

// ---------- figuras ----------
function humanoid(g,x,fy,hh,o={}){g.save();g.globalAlpha=o.a??1;const c=o.c||'#050505';g.fillStyle=c;g.strokeStyle=c;g.lineCap='round';
  const sw=Math.sin(o.t||0)*.06;g.beginPath();g.ellipse(x,fy-hh*.93,hh*.065,hh*.08,0,0,7);g.fill();
  g.beginPath();g.moveTo(x-hh*.11,fy-hh*.82);g.lineTo(x+hh*.11,fy-hh*.82);g.lineTo(x+hh*.08,fy-hh*.45);g.lineTo(x-hh*.08,fy-hh*.45);g.fill();
  g.lineWidth=hh*.055;g.beginPath();g.moveTo(x-hh*.05,fy-hh*.47);g.lineTo(x-hh*(.06+sw),fy);g.moveTo(x+hh*.05,fy-hh*.47);g.lineTo(x+hh*(.06-sw),fy);
  g.moveTo(x-hh*.1,fy-hh*.8);g.lineTo(x-hh*(.15+sw*.5),fy-hh*(o.long?.3:.42));g.moveTo(x+hh*.1,fy-hh*.8);g.lineTo(x+hh*(.15-sw*.5),fy-hh*(o.long?.3:.42));g.stroke();
  if(o.eyes){g.fillStyle=o.eyes;g.shadowColor=o.eyes;g.shadowBlur=hh*.06;g.fillRect(x-hh*.04,fy-hh*.95,hh*.025,hh*.012);g.fillRect(x+hh*.015,fy-hh*.95,hh*.025,hh*.012)}g.restore()}
function hound(g,x,fy,s,t,a=1){g.save();g.globalAlpha=a;g.fillStyle='#060505';g.strokeStyle='#060505';g.lineCap='round';const st=Math.sin(t*5)*.08;
  g.beginPath();g.ellipse(x,fy-s*.55,s*.42,s*.13,-.08,0,7);g.fill();g.beginPath();g.ellipse(x-s*.48,fy-s*.62,s*.12,s*.11,0,0,7);g.fill();
  g.beginPath();for(let i=0;i<9;i++){g.moveTo(x-s*.5+i*s*.03,fy-s*.7);g.lineTo(x-s*.55+i*s*.04,fy-s*.4+Math.sin(t*3+i)*s*.02)}g.lineWidth=s*.025;g.stroke();
  g.lineWidth=s*.07;g.beginPath();[[-.34,st],[-.2,-st],[.25,-st],[.38,st]].forEach(([dx,o])=>{g.moveTo(x+s*dx,fy-s*.5);g.lineTo(x+s*(dx+o-.04),fy-s*.25);g.lineTo(x+s*(dx+o),fy)});g.stroke();
  g.fillStyle='rgba(235,235,225,.9)';g.fillRect(x-s*.55,fy-s*.65,s*.025,s*.012);g.fillRect(x-s*.5,fy-s*.65,s*.025,s*.012);g.restore()}
function moth(g,x,y,s,t,ph,col=[70,60,52]){const f=.35+.65*Math.abs(Math.sin(t*16+ph));g.save();g.translate(x,y);g.rotate(Math.sin(t*2+ph)*.25);
  [[1,1],[-1,1]].forEach(([sx])=>{g.save();g.scale(sx*f,1);g.fillStyle=rgb(col);g.beginPath();g.moveTo(0,-s*.05);g.quadraticCurveTo(s*.9,-s*.7,s*1.05,-s*.15);g.quadraticCurveTo(s*.8,s*.05,0,s*.05);g.fill();
    g.fillStyle=rgb(col,.75);g.beginPath();g.moveTo(0,s*.05);g.quadraticCurveTo(s*.7,s*.2,s*.55,s*.6);g.quadraticCurveTo(s*.2,s*.5,0,s*.2);g.fill();
    g.fillStyle='rgba(20,16,14,.8)';g.beginPath();g.arc(s*.55,-s*.3,s*.12,0,7);g.fill();g.fillStyle='rgba(200,180,150,.5)';g.beginPath();g.arc(s*.55,-s*.3,s*.05,0,7);g.fill();g.restore()});
  g.fillStyle=rgb(col,.5);g.beginPath();g.ellipse(0,s*.12,s*.09,s*.4,0,0,7);g.fill();g.strokeStyle=rgb(col,.5);g.lineWidth=Math.max(1,s*.03);g.beginPath();g.moveTo(-s*.03,-s*.25);g.quadraticCurveTo(-s*.2,-s*.6,-s*.35,-s*.62);g.moveTo(s*.03,-s*.25);g.quadraticCurveTo(s*.2,-s*.6,s*.35,-s*.62);g.stroke();g.restore()}

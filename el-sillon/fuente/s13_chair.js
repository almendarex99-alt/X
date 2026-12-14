// ================== EL SILLÓN ==================
// Sillón orejero de terciopelo, viejo: patas cortas de madera, faldón, brazos, respaldo con orejas y botones (capitoné) y un cojín suelto.
// Todo se construye en coordenadas del sillón (a = a su derecha, y = arriba, f = hacia delante) y se pasa al mundo con su posición, su giro
// (yaw) y su vuelco hacia delante (tip, girando sobre el borde de las patas de delante). Así el sillón se puede girar, arrastrar o volcar
// sin que ninguna pieza atraviese a otra, y el que se sienta va pegado al asiento.
const CHW=.82,CHD=.86,CH_SEAT=.5;
const CHCOL=[84,80,70];                       // terciopelo verde oliva gastado (en blanco y negro, un gris medio)
function chT(ch){const yw=ch.yaw,F=[Math.sin(yw),0,Math.cos(yw)],R=[Math.cos(yw),0,-Math.sin(yw)],tp=ch.tip||0,ct=Math.cos(tp),st=Math.sin(tp),fp=CHD/2,jx=ch.jx||0,jz=ch.jz||0;
  return (a,y,f)=>{const f0=f-fp,f2=fp+f0*ct+y*st,y2=y*ct-f0*st;return [ch.x+jx+R[0]*a+F[0]*f2,y2,ch.z+jz+R[2]*a+F[2]*f2]}}
const chF=ch=>[Math.sin(ch.yaw),0,Math.cos(ch.yaw)],chR=ch=>[Math.cos(ch.yaw),0,-Math.sin(ch.yaw)];
// recorte de un polígono por un plano (eje ax = v): keep 'lt' o 'gt'
function clipPoly(P,ax,v,keep){const inS=p=>keep==='lt'?p[ax]<=v:p[ax]>=v,o=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],ia=inS(a),ib=inS(b);if(ia)o.push(a);
  if(ia!==ib){const k=(v-a[ax])/(b[ax]-a[ax]);o.push(vM(a,b,k))}}return o}
// las caras van a Q (o, si el sillón está a medias detrás de una pared o de una puerta, lo de detrás va a QB y se pinta antes que la pared)
const FABP=(()=>{const [c,x]=OFF(96,96);const d=x.createImageData(96,96);for(let i=0;i<d.data.length;i+=4){const v=hash(i*.37)*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);
  for(let j=0;j<96;j+=3){x.fillStyle=j%6?'rgba(0,0,0,.12)':'rgba(255,255,255,.1)';x.fillRect(0,j,96,1)}return c})();let FABPAT=null;
function fabF(g,K,it){if(!it.s||it.d>7)return;if(!FABPAT)FABPAT=g.createPattern(FABP,'repeat');g.save();g.beginPath();it.s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.globalAlpha=.13;g.globalCompositeOperation='overlay';g.fillStyle=FABPAT;g.fill();g.restore()}
function chPush(Q,QB,ch,P,col,bias,f){const cut=ch.cut;const ff=f?(g,K,it,q,e)=>{fabF(g,K,it);f(g,K,it,q,e)}:fabF;
  const put=(L,poly,b)=>{if(poly.length<3)return;const it={p:poly,c:col,bias:b,f:ff};L.push(it)};
  if(!cut){put(Q,P,bias);return}
  put(Q,clipPoly(P,cut.ax,cut.v,cut.keep),bias);put(QB,clipPoly(P,cut.ax,cut.v,cut.keep==='lt'?'gt':'lt'),-5.5)}
// sombreado de una cara según hacia dónde mira (arriba más clara; de cara a la cámara, como la luz infrarroja)
function chShade(P,cam){const n=vN(vX(vS(P[1],P[0]),vS(P[3]||P[2],P[0])));const c=P.reduce((s,p)=>vA(s,p),[0,0,0]).map(v=>v/P.length);let nn=n;const tc=vN(vS([cam.x,cam.y,cam.z],c));if(vD(nn,tc)<0)nn=vK(nn,-1);
  return .55+.28*Math.max(0,nn[1])+.3*Math.max(0,vD(nn,tc))}
// una caja del sillón (sin la cara de abajo): a0..a1, y0..y1, f0..f1
function chBox(Q,QB,ch,T,cam,b,col,bias,o={}){const [a0,a1,y0,y1,f0,f1]=b;const C=(a,y,f)=>T(a,y,f);
  const faces={top:[C(a0,y1,f0),C(a1,y1,f0),C(a1,y1,f1),C(a0,y1,f1)],front:[C(a0,y0,f1),C(a0,y1,f1),C(a1,y1,f1),C(a1,y0,f1)],back:[C(a1,y0,f0),C(a1,y1,f0),C(a0,y1,f0),C(a0,y0,f0)],
    left:[C(a0,y0,f0),C(a0,y1,f0),C(a0,y1,f1),C(a0,y0,f1)],right:[C(a1,y0,f1),C(a1,y1,f1),C(a1,y1,f0),C(a1,y0,f0)]};
  if(o.bottom)faces.bottom=[C(a0,y0,f1),C(a1,y0,f1),C(a1,y0,f0),C(a0,y0,f0)];
  for(const k in faces){if(o.skip&&o.skip.includes(k))continue;const P=faces[k];const s=chShade(P,cam);chPush(Q,QB,ch,P,col.map(v=>v*s),bias,o.f&&o.f[k]?o.f[k]:null)}}
// el cojín del asiento: la cara de arriba es una malla que se hunde (dent 0..1) en el centro, como si alguien se sentara
const CUSH={a0:-.29,a1:.29,y0:.37,y1:CH_SEAT,f0:-.25,f1:.42};
function cushY(ch,a,f){const d=ch.dent||0,c=CUSH;const ea=1-Math.pow(Math.abs(a)/((c.a1-c.a0)/2),4),ef=1-Math.pow(Math.abs((f-(c.f0+c.f1)/2)/((c.f1-c.f0)/2)),4);
  const dome=.012*ea*ef,hole=d*.11*Math.exp(-((a/.15)**2+((f-.07)/.17)**2))+d*.02*Math.exp(-((a/.24)**2+((f+.12)/.12)**2));return c.y1+dome-hole}
function cushTop(Q,QB,ch,T,cam,col,lit,bias){const c=CUSH,NA=7,NF=7;const G=[];for(let i=0;i<=NA;i++){G.push([]);for(let j=0;j<=NF;j++){const a=lerp(c.a0,c.a1,i/NA),f=lerp(c.f0,c.f1,j/NF);G[i].push(T(a,cushY(ch,a,f),f))}}
  const P4=[G[0][0],G[NA][0],G[NA][NF],G[0][NF]];
  Q.push({p:P4,c:[0,0,0],a:0,bias,f:(g,K)=>{const P=G.map(r=>r.map(p=>K.P(...p)));const cells=[];
    for(let i=0;i<NA;i++)for(let j=0;j<NF;j++){const m=vM(G[i][j],G[i+1][j+1],.5);cells.push({i,j,m,dd:K.tr(...m)[2]})}cells.sort((x,y)=>y.dd-x.dd);
    const tc0=vN(vS([cam.x,cam.y,cam.z],T(0,c.y1,.1)));
    for(const q of cells){const {i,j,m}=q;const a=P[i][j],b=P[i+1][j],cc=P[i+1][j+1],d=P[i][j+1];if(!a||!b||!cc||!d)continue;
      let n=vN(vX(vS(G[i][j+1],G[i][j]),vS(G[i+1][j],G[i][j])));if(n[1]<0)n=vK(n,-1);const k=(.5+.32*Math.max(0,n[1])+.34*Math.max(0,vD(n,tc0)))*(1-.5*Math.min(1,ch.dent||0)*Math.exp(-((lerp(c.a0,c.a1,(i+.5)/NA)/.16)**2+((lerp(c.f0,c.f1,(j+.5)/NF)-.07)/.18)**2)));
      const f=rgbm(col,k*lit(m));g.fillStyle=f;g.strokeStyle=f;g.lineWidth=1;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.lineTo(cc[0],cc[1]);g.lineTo(d[0],d[1]);g.closePath();g.fill();g.stroke()}
    // vivo (cordón) del borde del cojín
    g.strokeStyle=rgbm(col,.45*lit(T(0,c.y1,c.f1)));g.lineWidth=Math.max(1,K.F*.008/Math.max(.5,K.tr(...T(0,c.y1,c.f1))[2]));g.beginPath();for(let i=0;i<=NA;i++){const p=P[i][NF];if(!p)return;i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}})}
// botones del capitoné sobre la cara de delante del respaldo
function tuftF(T,lit,col){return (g,K)=>{for(let r=0;r<3;r++)for(let c=0;c<(r%2?2:3);c++){const a=(r%2?(c-.5):(c-1))*.17,y=.66+r*.11,p=T(a,y,-.255);const q=K.P(...p);if(!q)continue;const s=K.F/q[2];
  g.fillStyle=rgbm(col,.35*lit(p));g.beginPath();g.arc(q[0],q[1],Math.max(1,s*.011),0,7);g.fill();g.strokeStyle=rgbm(col,.6*lit(p));g.lineWidth=Math.max(.6,s*.004);
  [[.08,.055],[-.08,.055],[.08,-.055],[-.08,-.055]].forEach(([da,dy])=>{const e=K.P(...T(a+da*.5,y+dy*.5,-.255));if(e){g.beginPath();g.moveTo(q[0],q[1]);g.lineTo(e[0],e[1]);g.stroke()}})}}}
// un rollo acolchado (medio cilindro) entre dos puntos del sillón: la parte de arriba de los brazos y del respaldo
function chRoll(Q,QB,ch,T,cam,A,B,r,col,lit,bias,o={}){const ax=vN(vS(B,A)),n1=[0,1,0];let n2=vN(vX(ax,n1));const N=10;
  const ring=c=>{const o2=[];for(let i=0;i<=N;i++){const a=i/N*Math.PI;o2.push(vC(c,n2,Math.cos(a)*r,n1,Math.sin(a)*r))}return o2};const RA=ring(A),RB=ring(B),mid=vM(A,B,.5);
  const P4=[RA[0],RA[N],RB[N],RB[0]],cut=ch.cut;if(cut&&!(cut.keep==='lt'?mid[cut.ax]<=cut.v:mid[cut.ax]>=cut.v)){bias=-5.5}
  (cut&&bias===-5.5?QB:Q).push({p:P4,c:[0,0,0],a:0,bias,f:(g,K)=>{const pa=RA.map(p=>K.P(...p)),pb=RB.map(p=>K.P(...p));if(pa.some(p=>!p)||pb.some(p=>!p))return;const L=lit(mid);
    for(let i=0;i<N;i++){const nm=vN(vC([0,0,0],n2,Math.cos((i+.5)/N*Math.PI),n1,Math.sin((i+.5)/N*Math.PI)));const tc=vN(vS([cam.x,cam.y,cam.z],mid));const k=.5+.3*Math.max(0,nm[1])+.35*Math.max(0,vD(nm,tc));
      g.fillStyle=rgbm(col,k*L);g.strokeStyle=g.fillStyle;g.lineWidth=1;g.beginPath();g.moveTo(pa[i][0],pa[i][1]);g.lineTo(pa[i+1][0],pa[i+1][1]);g.lineTo(pb[i+1][0],pb[i+1][1]);g.lineTo(pb[i][0],pb[i][1]);g.closePath();g.fill();g.stroke()}
    // el vivo (cordón claro) por arriba y la tapa de delante (espiral del brazo)
    const top=[vC(A,n1,r),vC(B,n1,r)].map(p=>K.P(...p));if(top[0]&&top[1]){g.strokeStyle=rgbm(col,1.25*L);g.lineWidth=Math.max(1,K.F*.006/Math.max(.4,K.tr(...mid)[2]));g.beginPath();g.moveTo(top[0][0],top[0][1]);g.lineTo(top[1][0],top[1][1]);g.stroke()}
    if(o.cap){const cp=(o.cap==='B'?RB:RA).map(p=>K.P(...p));g.fillStyle=rgbm(col,.8*L);g.beginPath();cp.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();
      // la costura de la tapa: el mismo contorno, encogido hacia el centro (sigue la orientación real de la tapa)
      if(cp.length>2&&cp.every(p=>p)){const cx=cp.reduce((a,p)=>a+p[0],0)/cp.length,cy=cp.reduce((a,p)=>a+p[1],0)/cp.length,s2=K.F/cp[0][2];g.strokeStyle=rgbm(col,.5*L);g.lineWidth=Math.max(.7,s2*.004);
        [.55,.25].forEach(k=>{g.beginPath();cp.forEach((p,i)=>{const X=cx+(p[0]-cx)*k,Y=cy+(p[1]-cy)*k;i?g.lineTo(X,Y):g.moveTo(X,Y)});g.closePath();g.stroke()})}}}})}
// el sillón entero. o: {lit, cam, sitter (hay alguien sentado: el brazo de delante se pinta después), bias}
// ch: {x,z,yaw,tip,dent,wet,cut,jx,jz}
function chairItems(Q,QB,ch,o){const T=chT(ch),cam=o.cam,lit=o.lit,b0=o.bias||0,wet=ch.wet||0;const col=CHCOL.map(v=>v*(1-.26*wet)),wood=[66,48,34].map(v=>v*(1-.2*wet));
  const R=chR(ch),near=vD(R,vS([cam.x,0,cam.z],[ch.x,0,ch.z]))>0?1:-1;   // 1: el brazo derecho es el que da a la cámara
  const bS=o.sitter?-.6:0,bN=o.sitter?.7:.02;
  // patas
  [[-.36,-.38],[.36,-.38],[-.36,.38],[.36,.38]].forEach(([a,f])=>chBox(Q,QB,ch,T,cam,[a-.025,a+.025,0,.1,f-.025,f+.025],wood,b0+bS-.01));
  // faldón del asiento y el cojín
  chBox(Q,QB,ch,T,cam,[-.41,.41,.1,.37,-.43,.43],col.map(v=>v*.96),b0+bS,{f:{front:(g,K)=>{const p0=T(-.3,.36,.431),p1=T(.3,.36,.431),q0=K.P(...p0),q1=K.P(...p1);if(!q0||!q1)return;
    g.strokeStyle=rgbm(col,.4*lit(p0));g.lineWidth=Math.max(1,K.F*.006/q0[2]);g.beginPath();g.moveTo(q0[0],q0[1]);g.lineTo(q1[0],q1[1]);g.stroke()}}});
  chBox(Q,QB,ch,T,cam,[CUSH.a0,CUSH.a1,CUSH.y0,CUSH.y1-.01,CUSH.f0,CUSH.f1],col,b0+bS+.01,{skip:['top','back']});
  cushTop(Q,QB,ch,T,cam,col,lit,b0+bS+.02);
  // respaldo (con botones) y orejas
  chBox(Q,QB,ch,T,cam,[-.41,.41,.37,1.1,-.43,-.26],col,b0+bS-.02,{f:{front:tuftF(T,lit,col)}});
  [-1,1].forEach(sd=>chBox(Q,QB,ch,T,cam,sd<0?[-.41,-.31,.62,1.04,-.27,-.04]:[.31,.41,.62,1.04,-.27,-.04],col.map(v=>v*.97),b0+(sd===near?bN:bS)-.005));
  // brazos (el que da a la cámara va después del que está sentado)
  [-1,1].forEach(sd=>{const bb=sd<0?[-.41,-.29,.1,.64,-.27,.43]:[.29,.41,.1,.64,-.27,.43];chBox(Q,QB,ch,T,cam,bb,col.map(v=>v*1.02),b0+(sd===near?bN:bS),{f:{front:(g,K)=>{
    const p=T(sd*.35,.56,.431),q=K.P(...p);if(!q)return;const s=K.F/q[2];g.strokeStyle=rgbm(col,.45*lit(p));g.lineWidth=Math.max(.8,s*.006);g.beginPath();g.ellipse(q[0],q[1],s*.035,s*.04,0,0,7);g.stroke()}}})});
  // rollos de arriba (brazos y respaldo)
  [-1,1].forEach(sd=>chRoll(Q,QB,ch,T,cam,T(sd*.35,.64,-.27),T(sd*.35,.64,.45),.062,col.map(v=>v*1.04),lit,b0+(sd===near?bN:bS)+.01,{cap:'B'}));
  chRoll(Q,QB,ch,T,cam,T(-.43,1.1,-.345),T(.43,1.1,-.345),.085,col,lit,b0+bS-.015);
  // mojado: gotas que caen del borde del asiento y de los brazos, y el brillo del agua
  if(wet>0){const tt=o.t||0;Q.push({p:[T(-.4,.1,.44),T(.4,.1,.44),T(0,.6,.44)],c:[0,0,0],a:0,bias:b0+bN+.05,f:(g,K)=>{
    for(let i=0;i<9;i++){const a=-.36+i*.09,f=.43,ph=(tt*(.9+hash(i*3.1)*.5)+hash(i*7.7))%1,y0=i===0||i===8?.12:.1,p=T(a+(hash(i)-.5)*.02,y0*(1-ph),f+.01);const q=K.P(...p);if(!q)continue;const s=K.F/q[2];
      g.fillStyle=`rgba(255,255,255,${.55*wet*(1-ph*.4)*Math.min(1,lit(p))})`;g.beginPath();g.ellipse(q[0],q[1],Math.max(.7,s*.004),Math.max(1.2,s*.012),0,0,7);g.fill()}
    [[-.35,.64,.1],[.35,.64,.1],[0,1.1,-.35],[0,.5,.1]].forEach(([a,y,f],i)=>{const p=T(a,y,f),q=K.P(...p);if(q)glowAt(g,q[0],q[1],K.F*.16/q[2],[255,255,255],.22*wet*Math.min(1,lit(p)))})}})}
  return {T,near}}
// ---------- marcas en el suelo ----------
// las patas de delante (o las cuatro) rayan el parquet: una raya por pata entre dos posiciones del sillón
const legPts=(ch,all)=>(all?[[-.36,-.38],[.36,-.38],[-.36,.38],[.36,.38]]:[[-.36,.38],[.36,.38]]).map(([a,f])=>{const p=chT(Object.assign({},ch,{tip:0}))(a,0,f);return [p[0],p[2]]});
function scratchItem(Q,lines,lit,o={}){Q.push({p:[[0,.003,0],[1,.003,0],[0,.003,1]],c:[0,0,0],a:0,bias:o.bias??-4.2,nocull:1,f:(g,K)=>{g.lineCap='round';
  lines.forEach(L=>{const s=L.map(p=>K.P(p[0],.003,p[1]));if(s.some(p=>!p))return;const m=L[L.length>>1],Lv=Math.min(1.1,lit([m[0],0,m[1]]));const sc=K.F/s[0][2];
    g.strokeStyle=rgbma([226,206,170],Lv,.28);g.lineWidth=Math.max(3,sc*.022);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();   // el roce alrededor
    g.strokeStyle=rgbma([246,228,192],Lv*1.1,.9);g.lineWidth=Math.max(1.3,sc*.008);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    g.strokeStyle=rgbma([40,28,18],Lv,.5);g.lineWidth=Math.max(.6,sc*.002);g.beginPath();s.forEach((p,i)=>i?g.lineTo(p[0]+1,p[1]+1):g.moveTo(p[0]+1,p[1]+1));g.stroke()})}})}
// raya de cada pata a lo largo de un recorrido del sillón (lista de estados)
function scratchLines(states,all){const n=all?4:2,L=[...Array(n)].map(()=>[]);states.forEach(s=>legPts(s,all).forEach((p,i)=>L[i].push(p)));return L}
// la cadena: catenaria entre dos puntos (eslabones); si la distancia llega al largo, queda recta y tensa
function chainItem(Q,A,B,len,lit,o={}){const d=vL(vS(B,A)),sag=Math.sqrt(Math.max(0,len*len-d*d))*.5;const N=Math.max(8,Math.round(len/.028));const pts=[];
  for(let i=0;i<=N;i++){const k=i/N,p=vM(A,B,k);p[1]-=sag*4*k*(1-k)*(o.drop??1);if(o.floor!=null)p[1]=Math.max(o.floor,p[1]);pts.push(p)}
  Q.push({p:[A,B,vA(vM(A,B,.5),[0,-.05,0])],c:[0,0,0],a:0,bias:o.bias??.8,f:(g,K)=>{for(let i=0;i<N;i++){const a=K.P(...pts[i]),b=K.P(...pts[i+1]);if(!a||!b)continue;const s=K.F/a[2],L=Math.min(1.25,lit(pts[i]));
    const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,an=Math.atan2(b[1]-a[1],b[0]-a[0]),r=Math.max(1.4,Math.hypot(b[0]-a[0],b[1]-a[1])*.62);g.save();g.translate(mx,my);g.rotate(an);
    g.strokeStyle=rgbm([70,70,72],L);g.lineWidth=Math.max(1.2,s*.006);g.beginPath();g.ellipse(0,0,r,i%2?Math.max(.6,r*.18):Math.max(1,r*.45),0,0,7);g.stroke();
    g.strokeStyle=rgbm([200,200,204],L);g.lineWidth=Math.max(.5,s*.0022);g.beginPath();g.ellipse(0,-.4,r*.9,i%2?Math.max(.4,r*.12):Math.max(.7,r*.35),0,Math.PI,2*Math.PI);g.stroke();g.restore()}}});
  return pts}
// el candado (cuerpo de latón y arco de acero); open: el arco salta
function padlockItem(Q,P,lit,o={}){Q.push({p:[P,vA(P,[.01,0,0]),vA(P,[0,.01,0])],c:[0,0,0],a:0,bias:o.bias??.9,f:(g,K)=>{const q=K.P(...P);if(!q)return;const s=K.F/q[2],L=Math.min(1.3,lit(P)),an=o.ang||0;
  g.save();g.translate(q[0],q[1]);g.rotate(an);const w=s*.045,h=s*.038;g.strokeStyle=rgbm([190,190,196],L);g.lineWidth=Math.max(1.2,s*.008);g.beginPath();
  if(o.open){g.arc(-w*.18,-h*.55-s*.012,w*.32,Math.PI,2*Math.PI);g.moveTo(w*.14,-h*.55-s*.012);g.lineTo(w*.14,-h*.1)}else g.arc(0,-h*.5,w*.32,Math.PI,2*Math.PI);g.stroke();
  const gr=g.createLinearGradient(-w/2,0,w/2,0);gr.addColorStop(0,rgbm([120,96,40],L));gr.addColorStop(.45,rgbm([226,196,110],L*1.1));gr.addColorStop(1,rgbm([110,86,36],L));g.fillStyle=gr;g.fillRect(-w/2,-h*.5,w,h);
  g.fillStyle=rgbm([40,30,16],L);g.beginPath();g.arc(0,0,Math.max(.8,s*.005),0,7);g.fill();g.restore()}})}

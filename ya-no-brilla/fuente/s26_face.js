// ================== LA CARA, iluminada de verdad: un relieve (altura por píxel) con su luz ==================
// Unidades de la cabeza: u (media anchura = 1), v hacia abajo; origen en el centro de la cabeza. MY = línea de la boca.
// Se pinta: albedo (de qué color es cada cosa, con transparencia = dónde hay cara), brillo húmedo (sangre, labios, ojos),
// lo que brilla (dientes y labios pintados con radio) y luego, píxel a píxel, la luz (puntual, como la de la boca, o de frente).
const MY=.66,FU0=1.3,FV0=1.5,FUW=2.6,FVH=3.0;
const g2=(a,b)=>Math.exp(-(a*a+b*b));
const smt=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)};
function xeV(v){if(v<.1)return Math.sqrt(Math.max(0,1-((v-.1)/1.55)**2));const t=clamp((v-.1)/1.2);return Math.pow(Math.max(0,1-Math.pow(t,1.8)),.6)}
// sin mandíbula: el agujero desgarrado (en forma de U) donde estaba
const JH=[[-.42,0],[-.47,.07],[-.44,.16],[-.48,.25],[-.4,.34],[-.37,.42],[-.29,.5],[-.27,.6],[-.17,.7],[-.08,.6],[0,.82],[.1,.64],[.18,.75],[.27,.57],[.31,.49],[.38,.4],[.41,.31],[.46,.23],[.43,.14],[.47,.06],[.42,0]];
const jhP=(sd,jaw,p)=>{const [u,dv]=p;return [u*(.7+.15*jaw)+(hash(sd+u*13+dv*7)-.5)*.05,MY-.01+dv*jaw+(dv>0?(hash(sd+u*5+dv*11)-.5)*.04:0)]};
function jawHole(x,sd,jaw){const p0=jhP(sd,jaw,JH[0]);x.moveTo(p0[0],p0[1]);for(const p of JH){const q=jhP(sd,jaw,p);x.lineTo(q[0],q[1])}x.closePath()}
function depthV(v){return v<.75?lerp(.72,.98,smt(-1.3,-.15,v)):lerp(.98,.8,smt(.75,1.3,v))}
// la boca: o = abierta (unidades), mw = media anchura
function mouthF(F){const o=clamp(F.mouth||0)*.4,mw=.3*(1+.15*(F.smile||0));return {o,mw,y0:MY}}
function faceZ(u,v,F){const xe=xeV(v);if(Math.abs(u)>=xe||v>1.3)return -1;let z=depthV(v)*Math.sqrt(1-(u/xe)**2);const au=Math.abs(u);
  z-=.16*g2((au-.38)/.24,(v+.12)/.15);z+=.105*g2((au-.38)/.15,(v+.12)/.1);z+=.03*g2((au-.38)/.17,(v+.2)/.045);
  z+=.03*Math.exp(-(((v+.33-.08*au*au)/.07)**2))*(1-smt(.45,.7,au));
  if(v>-.2&&v<.34)z+=.27*Math.exp(-((u/.085)**2))*smt(-.2,.3,v);z+=.09*g2(u/.11,(v-.29)/.09);z+=.07*g2((au-.13)/.07,(v-.33)/.06);z-=.06*g2((au-.07)/.035,(v-.37)/.025);
  z-=.03*g2(u/.12,(v-.43)/.04);z+=.05*g2((au-.52)/.22,(v-.12)/.14);z-=.035*g2((au-.55)/.2,(v-.5)/.2);z+=.02*g2(u/.12,(v-.52)/.08);
  const M=mouthF(F);z+=.05*g2(u/M.mw,(v-(MY-.06))/.045);z+=.06*g2(u/(M.mw*.9),(v-(MY+.07+M.o))/.055);
  if(M.o>.01){const r=(u/(M.mw*.92))**2+((v-MY-M.o/2)/(M.o/2+.02))**2;if(r<1)z-=.3*(1-r)}
  z+=.05*g2(u/.2,(v-1.05)/.13)-.025*g2(u/.2,(v-.92-M.o*.6)/.04);
  if(F.jaw>0&&v>MY+.02)z-=.35*F.jaw*smt(MY,MY+.15,v);return z}
const [FA,fax]=OFF(8,8),[FG,fgx]=OFF(8,8),[FE,fex]=OFF(8,8),[FO,fox]=OFF(8,8);
function faceCanv(R){const w=Math.ceil(FUW*R),h=Math.ceil(FVH*R);[FA,FG,FE,FO].forEach(c=>{if(c.width!==w||c.height!==h){c.width=w;c.height=h}});return [w,h]}
// dientes: arco de arriba (8) y de abajo (8); índices 0..7 arriba, 8..15 abajo
const TW8=[.048,.054,.058,.074,.074,.058,.054,.048];
function teethList(M){const T=[];let x=-TW8.reduce((a,b)=>a+b,0)/2;for(let i=0;i<8;i++){const w=TW8[i],cx=x+w/2,k=Math.abs(cx)/(M.mw*.9);T.push({i,up:1,x:cx,w:w*.96,h:(.115-.04*k*k),y:MY-.01+M.o*0+.012*k*k});T.push({i:i+8,up:0,x:cx*.92,w:w*.86,h:(.08-.03*k*k),y:MY+M.o+.005-.01*k*k});x+=w}return T}
const MISSF=G=>{const g=G.gore||0;return g>=3.5?[0,2,5,7,9,10,11,12,13,14]:g>=2.5?[1,2,6,9,12,13]:g>=1.5?[2,6]:[]};
function facePaint(F,R){const [w,h]=faceCanv(R);const sd=F.seed||3,M=mouthF(F),jaw=F.jaw||0;
  [fax,fgx,fex].forEach(x=>{x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.setTransform(R,0,0,R,FU0*R,FV0*R)});
  // la cara (silueta)
  const outline=x=>{x.beginPath();for(let i=0;i<=60;i++){const v=lerp(-1.45,1.3,i/60);x.lineTo(xeV(v),v)}for(let i=60;i>=0;i--){const v=lerp(-1.45,1.3,i/60);x.lineTo(-xeV(v),v)}x.closePath()};
  fax.save();if(jaw>0){fax.beginPath();fax.rect(-2,-2,4,4);jawHole(fax,sd,jaw);fax.clip('evenodd')}
  outline(fax);fax.fillStyle=gy(F.skin??182);fax.fill();
  // pecas/manchas de la piel (sutiles) y la piel más gris donde hay radio
  for(let i=0;i<90;i++){fax.fillStyle=gy(150,.12);fax.beginPath();fax.arc((hash(sd+i*1.7)-.5)*1.6,(hash(sd+i*2.9)-.5)*2.2,.01+hash(i)*.03,0,TAU);fax.fill()}fax.restore();
  // cejas, ojos
  fax.strokeStyle=gy(55);fax.lineCap='round';fax.lineWidth=.045;[-1,1].forEach(s=>{fax.beginPath();fax.moveTo(s*.18,-.33);fax.quadraticCurveTo(s*.38,-.4,s*.58,-.33);fax.stroke()});
  const eo=F.eyes??1;[-1,1].forEach(s=>{const ex=s*.38,ey=-.12;fax.fillStyle=gy(F.deadEyes?196:206);fax.beginPath();fax.ellipse(ex,ey,.15,.07*eo+.004,0,0,TAU);fax.fill();
    fax.save();fax.beginPath();fax.ellipse(ex,ey,.15,.07*eo+.004,0,0,TAU);fax.clip();const gx=ex+(F.gaze||0)*.03;fax.fillStyle=gy(F.deadEyes?150:46);fax.beginPath();fax.arc(gx,ey+.005,.072,0,TAU);fax.fill();fax.fillStyle=gy(F.deadEyes?128:8);fax.beginPath();fax.arc(gx,ey+.005,.034,0,TAU);fax.fill();fax.restore();
    fax.strokeStyle=gy(30);fax.lineWidth=.03;fax.beginPath();fax.ellipse(ex,ey+.004,.155,.075*eo+.01,0,PI*1.03,PI*1.97);fax.stroke();fax.lineWidth=.012;fax.strokeStyle=gy(110);fax.beginPath();fax.ellipse(ex,ey,.14,.07*eo+.01,0,PI*.1,PI*.9);fax.stroke();
    fgx.fillStyle='rgba(255,255,255,.7)';fgx.beginPath();fgx.ellipse(ex,ey,.15,.07*eo+.004,0,0,TAU);fgx.fill()});
  // fosas nasales
  fax.fillStyle=gy(40);[-1,1].forEach(s=>{fax.beginPath();fax.ellipse(s*.07,.375,.035,.018,s*.3,0,TAU);fax.fill()});
  // la boca: hueco entre los labios (con la sonrisa, las comisuras suben), encías, dientes recortados dentro y los labios encima
  const sm2=F.smile||0,cy0=MY-.03*sm2,top=MY-.006-.025*sm2,bot=MY+M.o;
  const opening=x=>{x.beginPath();x.moveTo(-M.mw*.92,cy0+M.o*.35);x.bezierCurveTo(-M.mw*.5,top-.006,M.mw*.5,top-.006,M.mw*.92,cy0+M.o*.35);x.bezierCurveTo(M.mw*.55,bot+.012,-M.mw*.55,bot+.012,-M.mw*.92,cy0+M.o*.35);x.closePath()};
  const lipU=x=>{x.beginPath();x.moveTo(-M.mw*1.02,cy0);x.bezierCurveTo(-M.mw*.7,MY-.06,-M.mw*.25,MY-.085,-.035,MY-.07);x.quadraticCurveTo(0,MY-.055,.035,MY-.07);x.bezierCurveTo(M.mw*.25,MY-.085,M.mw*.7,MY-.06,M.mw*1.02,cy0);x.bezierCurveTo(M.mw*.5,top-.002,-M.mw*.5,top-.002,-M.mw*1.02,cy0);x.closePath()};
  const lipL=x=>{x.beginPath();x.moveTo(-M.mw*.98,cy0+M.o*.35);x.bezierCurveTo(-M.mw*.55,bot+.012,M.mw*.55,bot+.012,M.mw*.98,cy0+M.o*.35);x.bezierCurveTo(M.mw*.6,bot+.115,-M.mw*.6,bot+.115,-M.mw*.98,cy0+M.o*.35);x.closePath()};
  const gl=F.glow||0;
  if(jaw>0){fax.fillStyle=gy(5);fax.beginPath();jawHole(fax,sd,jaw);fax.fill();const gr=fax.createRadialGradient(0,MY+.22,0,0,MY+.22,.4);gr.addColorStop(0,gy(34,.6));gr.addColorStop(1,gy(0,0));fax.fillStyle=gr;fax.fill()}
  if(M.o>.012||jaw>0){fax.fillStyle=gy(8);opening(fax);fax.fill();
    fax.save();opening(fax);fax.clip();fex.save();opening(fex);fex.clip();fgx.save();opening(fgx);fgx.clip();
    fax.fillStyle=gy(92);fax.fillRect(-1,top-.02,2,.03+.02*sm2);
    const miss=MISSF(F).concat(F.miss||[]);teethList(M).forEach(T=>{if(miss.includes(T.i))return;if(!T.up&&jaw>.3)return;const k=Math.abs(T.x)/(M.mw*.9);
      const tx=T.x-T.w/2,ty=T.up?top+.012+.02*sm2:bot-T.h-.004+.03*k*k,th=T.h*(T.up?1:.9);
      const gr=fax.createLinearGradient(0,ty,0,ty+th);const c0=T.up?150:205,c1=T.up?232:150;gr.addColorStop(0,gy(c0-60*k));gr.addColorStop(1,gy(c1-70*k));fax.fillStyle=gr;fax.beginPath();rr(fax,tx+.003,ty,T.w-.006,th,T.w*.3);fax.fill();
      fgx.fillStyle='rgba(255,255,255,.45)';fgx.fillRect(tx,ty,T.w,th);
      if(gl>0){fex.fillStyle=gy(255,(.95-.4*k)*gl);fex.beginPath();rr(fex,tx+.003,ty,T.w-.006,th,T.w*.3);fex.fill()}});
    fax.restore();fex.restore();fgx.restore()}
  fax.fillStyle=gy(136);lipU(fax);fax.fill();if(jaw<.5){lipL(fax);fax.fill()}
  fgx.fillStyle='rgba(255,255,255,.35)';lipU(fgx);fgx.fill();if(jaw<.5){lipL(fgx);fgx.fill()}
  if(gl>0){const lg=gl*(F.lipGlow??1);
    [lipU,lipL].forEach((fn,j)=>{if(j&&jaw>=.5)return;fex.save();fn(fex);fex.clip();for(let i=0;i<22;i++){const X=(hash(sd+i*3.7+j)-.5)*M.mw*2,Y=(j?bot+.05:MY-.045)+(hash(sd+i*1.9)-.5)*.05,r=.02+hash(i*2.2+j)*.045;const gr=fex.createRadialGradient(X,Y,0,X,Y,r);gr.addColorStop(0,gy(255,.55*lg));gr.addColorStop(1,gy(255,0));fex.fillStyle=gr;fex.fillRect(X-r,Y-r,2*r,2*r)}fex.restore()});
    fex.fillStyle=gy(255,.16*lg);lipU(fex);fex.fill();if(jaw<.5){lipL(fex);fex.fill()}}
  // ojeras y mejillas hundidas (cuanto más enferma)
  const sk=clamp((F.gore||0)/3);[-1,1].forEach(s=>{const gr=fax.createRadialGradient(s*.38,-.02,0,s*.38,-.02,.2);gr.addColorStop(0,gy(110,.35+.35*sk));gr.addColorStop(1,gy(110,0));fax.fillStyle=gr;fax.fillRect(s*.38-.25,-.25,.5,.5)});
  // la sangre negra (encías, entre los dientes, labios, barbilla, cuello)
  const blood=x=>faceBlood(x,F,M,sd);fax.fillStyle=gy(11);blood(fax);fgx.fillStyle='rgba(255,255,255,1)';blood(fgx);fex.save();fex.globalCompositeOperation='destination-out';fex.fillStyle='#000';blood(fex);fex.restore();
  // sin mandíbula: la lengua colgando y jirones
  if(jaw>0){
    // borde en carne viva (gris medio) con coágulos negros
    fax.lineJoin='round';fax.strokeStyle=gy(64);fax.lineWidth=.05;fax.beginPath();jawHole(fax,sd,jaw);fax.stroke();fgx.strokeStyle='rgba(255,255,255,.8)';fgx.lineWidth=.05;fgx.beginPath();jawHole(fgx,sd,jaw);fgx.stroke();
    for(let i=1;i<JH.length-1;i++){if(hash(sd+i*7.1)<.45)continue;const q=jhP(sd,jaw,JH[i]);fax.fillStyle=gy(10);fax.beginPath();fax.ellipse(q[0],q[1],.03+.03*hash(i),.02+.02*hash(i*3),hash(i*9)*3,0,TAU);fax.fill()}
    // jirones de carne colgando de los lados hacia dentro del hueco (claros sobre lo negro)
    [[2,.2,1],[4,.24,1],[5,.15,1],[16,.22,-1],[17,.17,-1],[15,.27,-1],[7,.12,1],[13,.14,-1]].forEach(([k,L,sg],i)=>{const q=jhP(sd,jaw,JH[k]),w=.028+.02*hash(i*1.7),X=q[0],Y=q[1],ex=X+sg*(.05+.06*hash(i*2.3)),ey=Y+L*jaw;
      fax.fillStyle=gy(128+30*hash(i*4.4));fax.beginPath();fax.moveTo(X-w,Y-.02);fax.quadraticCurveTo(X-w*.4+sg*.02,Y+L*.55,ex,ey);fax.quadraticCurveTo(X+w*.7+sg*.03,Y+L*.45,X+w,Y-.02);fax.closePath();fax.fill();fgx.fillStyle='rgba(255,255,255,.55)';fgx.fill();
      fax.fillStyle=gy(14);fax.beginPath();fax.arc(ex,ey,.014,0,TAU);fax.fill();fax.strokeStyle=gy(40);fax.lineWidth=.008;fax.beginPath();fax.moveTo(X,Y);fax.quadraticCurveTo(X+sg*.01,Y+L*.5,ex,ey);fax.stroke()});
    // tendones finos cruzando el hueco
    fax.strokeStyle=gy(112);fax.lineWidth=.007;[[4,15,.22]].forEach(([a,b,sag])=>{const p=jhP(sd,jaw,JH[a]),q=jhP(sd,jaw,JH[b]);fax.beginPath();fax.moveTo(p[0],p[1]);fax.quadraticCurveTo((p[0]+q[0])/2,(p[1]+q[1])/2+sag,q[0],q[1]);fax.stroke()});
    // la lengua, colgando, sin nada debajo
    fax.fillStyle=gy(104);fax.beginPath();fax.moveTo(-.13,MY+.06);fax.bezierCurveTo(-.22,MY+.35*jaw,-.12,MY+.62*jaw,-.01,MY+.7*jaw);fax.bezierCurveTo(.14,MY+.62*jaw,.2,MY+.34*jaw,.13,MY+.06);fax.closePath();fax.fill();fgx.fillStyle='rgba(255,255,255,.75)';fgx.fill();
    fax.strokeStyle=gy(60);fax.lineWidth=.012;fax.beginPath();fax.moveTo(0,MY+.1);fax.lineTo(-.01,MY+.6*jaw);fax.stroke()}
  // polvo de radio en la piel (brilla)
  if(gl>.45){for(let i=0;i<Math.floor(260*(gl-.4));i++){fex.fillStyle=gy(255,(.2+.4*hash(i*5))*(gl-.35));fex.fillRect((hash(sd+i*1.37)-.5)*1.9,(hash(sd+i*2.11)-.5)*2.4,.012,.012)}}}
function faceBlood(x,F,M,sd){const g=F.gore||0;if(g<.6)return;const k=clamp(g-.6),jaw=F.jaw||0;
  // encías y coágulos entre los dientes
  if(M.o>.012){x.beginPath();x.ellipse(0,MY-.004,M.mw*.8,.012+.02*k,0,0,TAU);x.fill();for(let i=0;i<6;i++){const X=(hash(sd+i)-.5)*M.mw*1.4;x.beginPath();x.ellipse(X,MY+.035,.01+.008*k,.045*k+.01,0,0,TAU);x.fill()}}
  // chorretones: salen de la boca y bajan por la barbilla (más largos con «drip»)
  const n=2+Math.floor(k*2+(g>2?3:0)+(g>3?2:0));for(let i=0;i<n;i++){const X=(hash(sd+i*2.3)-.5)*M.mw*1.5,L=(.12+hash(sd+i*1.1)*.5)*Math.min(1.8,g*.5)*(F.drip??1),w0=.022+hash(i)*.02;
    const y0=MY+M.o+.02+(hash(sd+i*.7)*.05);x.beginPath();x.moveTo(X-w0,y0-.02);for(let j=0;j<=8;j++){const a=j/8;x.lineTo(X-w0*(1-.45*a)+Math.sin(a*5+i)*.008,y0+L*a)}x.arc(X+Math.sin(5+i)*.008,y0+L,w0*.8,PI,0,true);for(let j=8;j>=0;j--){const a=j/8;x.lineTo(X+w0*(1-.45*a)+Math.sin(a*5+i)*.008,y0+L*a)}x.closePath();x.fill()}
  // labio de abajo empapado, barbilla, gotas
  if(g>1.2){x.beginPath();x.ellipse(0,MY+M.o+.06,M.mw*.75*clamp(g-1),.035*clamp(g-1)+.008,0,0,TAU);x.fill()}
  if(g>2.2){x.beginPath();x.ellipse(.03,1.02,.28*clamp(g-2.1),.15*clamp(g-2.1),.1,0,TAU);x.fill();for(let i=0;i<8;i++){x.beginPath();x.arc((hash(sd+i*7.7)-.5)*.9,.8+hash(sd+i*5.5)*.45,.012+hash(i)*.02,0,TAU);x.fill()}}
  if(jaw>0){for(let i=0;i<6;i++){const q=jhP(sd,jaw,JH[[7,8,9,11,12,13][i]]),X=q[0],Y=q[1],L=(.2+.45*hash(sd+i*2.1))*jaw,w=.012+.012*hash(i);x.beginPath();x.moveTo(X-w,Y);x.quadraticCurveTo(X-w+(hash(i*3)-.5)*.04,Y+L*.5,X,Y+L);x.quadraticCurveTo(X+w,Y+L*.5,X+w,Y);x.closePath();x.fill();x.beginPath();x.arc(X,Y+L,w*1.3,0,TAU);x.fill()}}}
// la luz, píxel a píxel. L: [{p:[u,v,z], i, k (caída)}], dir: {d:[u,v,z], i} (luz de frente sin caída), amb
function faceLight(F,R,L,o={}){facePaint(F,R);const w=FA.width,h=FA.height;const A=fax.getImageData(0,0,w,h).data,Gd=fgx.getImageData(0,0,w,h).data,Ed=fex.getImageData(0,0,w,h).data;const out=fox.createImageData(w,h),O=out.data;
  const Z=new Float32Array(w*h);for(let j=0;j<h;j++){const v=(j+.5)/R-FV0;for(let i=0;i<w;i++){const u=(i+.5)/R-FU0;Z[j*w+i]=faceZ(u,v,F)}}
  const amb=o.amb??.05,dir=o.dir,eye=[0,0,1];
  for(let j=1;j<h-1;j++){const v=(j+.5)/R-FV0;for(let i=1;i<w-1;i++){const q=j*w+i,a=A[q*4+3];if(a<4)continue;const u=(i+.5)/R-FU0;let z=Z[q];if(z<0)z=0;
      let zx=(Z[q+1]>=0&&Z[q-1]>=0)?(Z[q+1]-Z[q-1])*R/2:0,zy=(Z[q+w]>=0&&Z[q-w]>=0)?(Z[q+w]-Z[q-w])*R/2:0;const nl=Math.hypot(zx,zy,1),nx=-zx/nl,ny=-zy/nl,nz=1/nl;
      let d=amb,sp=0;
      for(const l of L){let lx=l.p[0]-u,ly=l.p[1]-v,lz=l.p[2]-z;const dl=Math.hypot(lx,ly,lz)||1;lx/=dl;ly/=dl;lz/=dl;const nd=nx*lx+ny*ly+nz*lz;if(nd<=0)continue;const att=l.i/(1+(l.k??4)*dl*dl);d+=nd*att;
        const hx=lx,hy=ly,hz=lz+1,hl=Math.hypot(hx,hy,hz);const nh=Math.max(0,(nx*hx+ny*hy+nz*hz)/hl);sp+=Math.pow(nh,36)*att}
      if(dir){const [dx,dy,dz]=dir.d,dl=Math.hypot(dx,dy,dz);const nd=(nx*dx+ny*dy+nz*dz)/dl;if(nd>0)d+=nd*dir.i}
      const alb=A[q*4]/255,gl=Gd[q*4+3]/255*(Gd[q*4]/255),em=Ed[q*4+3]/255*(Ed[q*4]/255);
      let c=alb*d+gl*sp*(o.spec??.9)+em;c=Math.min(1,c);const cv=(c*255)|0;O[q*4]=O[q*4+1]=O[q*4+2]=cv;O[q*4+3]=a}}
  fox.putImageData(out,0,0);return FO}

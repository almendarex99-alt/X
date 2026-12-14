// ================== LA SANGRE EN EL TIEMPO Y LA CÁMARA 1 ==================
// noche del 16 (la cinta): según la hora del grabador; empieza a las 03:07:00
function bleed1(clock){const t=clock-(T307+.64);if(t<=0)return 0;return .55*(1-Math.exp(-t/5))+.04*t}
// noche del 17: solo sangra mientras la cinta está en PLAY en el salón (con unos segundos de retraso)
function playedBy(clock){let p=0;if(clock>V_PLAY0)p+=Math.min(clock,V_STOP)-V_PLAY0;if(clock>V_PLAY1)p+=clock-V_PLAY1;return Math.max(0,p)}
function bleed2(clock){const p=playedBy(clock)-3.9;return p<=0?0:.17*p+.15*(1-Math.exp(-p/1.2))}
// la cinta que se ve en la tele: hora de la grabación del 16 que va por la cinta
function tapeClock(clock){return TAPE0+playedBy(clock)+8}
// 2026: desde las 03:07:00, cuando le dan al play
function bleed26(clock){const t=clock-T307;if(t<=0)return 0;return .5*(1-Math.exp(-t/2.5))+.07*t}
// la tercera noche (u de la línea 10): se levanta; un salto del grabador a u = C_SKIP
const C_SKIP=1.85,C_JUMP=7,C_WALK=[2.15,3.45],C_UP=[3.45,3.9],C_ARM=[3.85,4.35],C_COVER=4.3,C_STATIC=5.8;
// 2026, la última línea: abre los ojos, salto a la cámara, sin señal y la cartela
const L_OPEN=[.25,.6],L_LOOK=[.5,1.2],L_JUMP=2.2,L_STATIC=3.6,L_TITLE=4.0;
function roomState(mo,u){const D=DAYS[mo];const rs={mo,u,mode:D.mode,clock:D.s0+u,cfg:MAR,era:'99',lie:false,sit:false,pose:null,B:0,stain:0,duvet:{edge:ZE},lid:0,look:null,glow:0,hy:-.2,hp:.5};
  const camLook=(k)=>{rs.look=LENS;rs.glow=k};
  if(mo==='setup'){rs.duvet={edge:2.42,body:0,thrown:1};rs.stain=1.3;const P=sitP(.5,1.84,Math.PI,MAR,{py:.66,hp:.55,pitch:.12,hunch:.2});const k=ez(u,5.9,6.6);lookAtP(P,LENS,MAR,k);P.hp=lerp(.55,P.hp,k);
    P.hands=[[.6,.68,1.68],[.42,.66,1.66]];rs.pose=P;rs.lid=1;rs.look=k>.5?LENS:null}
  else if(mo==='cam'||mo==='eyes'||mo==='hook'){rs.lie=true;rs.mode='ir';const B=mo==='hook'?.82+.62*ez(u,4.6,7.2):bleed1(rs.clock);rs.B=B;rs.stain=mo==='hook'?1.6+.4*ez(u,4.6,7.2):B*1.1;rs.palms=B*.7;
    if(mo==='hook')rs.collar=.25;
    if(mo==='eyes'){rs.lid=ez(u,2.45,2.8);const k=ez(u,3.75,4.35);rs.hy=-.2-.22*k;camLook(k);if(k<.3)rs.look=null}}
  else if(mo==='proof'||mo==='realize'){rs.lie=true;rs.mode='ir';const B=bleed2(rs.clock);rs.B=B;rs.stain=B*1.1;rs.palms=B*.7}
  else if(mo==='climax'){rs.mode='ir';rs.B=1.25+.1*u;rs.palms=1.6;rs.eyeB=.85;rs.nose=.6+.2*u;rs.mouthB=.3+.2*u;rs.stain=2.2;rs.collar=.6;
    if(u<C_SKIP){rs.sit=true;rs.duvet={edge:2.5,body:.55,thrown:1};rs.tears=.45+.4*ez(u,.2,1.7);rs.lid=1;const k=ez(u,.75,1.3);rs.hp=lerp(.75,-.05,k);rs.hy=lerp(0,-.35,k);rs.hunch=lerp(.3,.1,k);camLook(k)}
    else{rs.clock+=C_JUMP;rs.duvet={edge:2.45,body:0,thrown:1};rs.tears=1.1+.3*(u-C_SKIP);rs.collar=1.1;rs.lid=1;rs.mouth=.15;
      let P;if(u<C_WALK[0]){P=standP(1.02,2.3,Math.PI+.25)}else if(u<C_WALK[1]){const G=gait(WALK,WALK.L*ez(u,C_WALK[0],C_WALK[1]),MAR,{step:.45});P=walkP16(G,MAR,{slow:1,pitch:.02});rs.drips=WALK.L*ez(u,C_WALK[0],C_WALK[1])}
      else{P=standP(1.0,1.08,Math.PI+.12)}if(rs.drips==null)rs.drips=u<C_WALK[0]?0:WALK.L+.02;
      P.hp=.05;lookAtP(P,LENS,MAR,1);if(u>C_UP[0]){P.pitch=-.04*ez(u,C_UP[0],C_UP[1])}
      if(u>C_ARM[0]){const k=ez(u,C_ARM[0],C_ARM[1]);const J0=skJoints(toP(P),MAR);P.hands=[vM(vC(J0.arms[0].sh,J0.up.U,-.5),vM(J0.arms[0].sh,LENS,.92),k),null];P.elb=[[.3,-.6,.6],null];P.hdir=[vN(vS(LENS,J0.arms[0].sh)),null]}
      rs.pose=P;camLook(1)}}
  else if(mo==='after'){rs.stripped=true;rs.drips=99;rs.smear=1}
  else if(mo==='twist'||mo==='end'||mo==='last'){rs.lie=true;rs.mode='ir';rs.era='26';rs.cfg=MAR26;const B=bleed26(rs.clock);rs.B=B;rs.stain=B*1.2;rs.palms=B*.6;
    if(mo==='last'){rs.lid=ez(u,L_OPEN[0],L_OPEN[1]);const k=ez(u,L_LOOK[0],L_LOOK[1]);rs.hy=-.2-.22*k;camLook(k);rs.tears=.4*ez(u,.6,2.2);
      if(u>=L_JUMP){rs.lie=false;rs.clock+=11;rs.duvet={edge:2.45,body:0,thrown:1};rs.drips=WALK.L+.02;const lean=ez(u,L_JUMP,L_STATIC);const P=standP(lerp(1.0,1.08,lean),lerp(1.08,.95,lean),Math.PI+.12);P.hp=.05;lookAtP(P,LENS,MAR26,1);
        rs.pose=P;rs.lid=1;rs.tears=.9+.4*lean;rs.nose=.5;rs.mouth=.25+.3*lean;rs.collar=.5;camLook(1)}}}
  return rs}
// ---------- encima de la lente: la mano que la tapa y lo que deja ----------
// la mano en la lente: la palma quemada por el infrarrojo, con la sangre de la palma; luego la arrastra hacia abajo y deja los dedos marcados
const FING=[[.27,.2,.075],[.41,.15,.085],[.56,.16,.082],[.7,.22,.07]];
function dragStreak(g,x0,y0,y1,w0,seed,col){if(y1<=y0+4)return;const n=Math.max(3,Math.ceil((y1-y0)/24)),L=[],R=[];
  for(let i=0;i<=n;i++){const y=lerp(y0,y1,i/n),k=i/n;const wob=(hash(seed+i*1.7)-.5)*18+Math.sin(k*5+seed)*10;const w=w0*(.55+.45*hash(seed*3+i*.9))*(1-.55*k*k)*(i===0?.8:1);L.push([x0+wob-w/2,y]);R.push([x0+wob+w/2+(hash(seed+i*2.3)-.5)*12,y])}
  g.fillStyle=col;g.beginPath();L.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));for(let i=R.length-1;i>=0;i--)g.lineTo(R[i][0],R[i][1]);g.closePath();g.fill();
  // el goterón que se escurre del final
  const dl=(y1-y0)*.35*hash(seed*5.1);if(dl>20){g.lineWidth=6+8*hash(seed);g.strokeStyle=col;g.lineCap='round';g.beginPath();g.moveTo(x0+(hash(seed*7)-.5)*w0*.4,y1-10);g.lineTo(x0+(hash(seed*8)-.5)*w0*.5,y1+dl);g.stroke();g.beginPath();g.arc(x0+(hash(seed*8)-.5)*w0*.5,y1+dl,g.lineWidth*.8,0,7);g.fill()}}
// d: cuánto se ha arrastrado (0..1); a: opacidad; dry: seca (por la mañana)
function lensDrag(g,d,a,ir,dry){if(a<=0||d<=0)return;g.save();g.globalAlpha=a;g.filter=`blur(${dry?16:11}px)`;const col=BLD(dry?.62:.85,ir);
  FING.forEach(([fx,fy,fw],i)=>dragStreak(g,W*fx,H*(fy+.06),H*(fy+.06)+H*(.25+.5*d)*(.8+.4*hash(i*3.3)),W*fw*1.2,11+i*7,col));
  // la palma: un borrón ancho que baja
  dragStreak(g,W*.5,H*.42,H*(.42+.55*d),W*.38,77,BLD(dry?.5:.7,ir));
  g.filter='none';g.restore()}
function lensHand(g,k,u,ir){if(k<=0)return;const sl=ez(u,C_COVER+.75,C_STATIC-.1);const dy=sl*H*1.05;const fi=u*8;
  g.save();g.globalAlpha=clamp(k);
  // la palma, pegada a la lente: quemada de luz y desenfocada. Al arrastrarla se va hacia abajo y deja ver la habitación detrás de la sangre
  g.save();g.translate(0,dy);const cx=W*.5+Math.sin(fi*.7)*14,cy=H*.52+Math.cos(fi*.5)*18;
  const gr=g.createRadialGradient(cx,cy,80,cx,cy,H*.72);gr.addColorStop(0,ir?'rgb(252,252,250)':'rgb(236,214,200)');gr.addColorStop(.5,ir?'rgb(226,226,224)':'rgb(206,176,156)');gr.addColorStop(.85,'rgb(120,120,118)');gr.addColorStop(1,'rgb(40,40,40)');
  g.fillStyle=gr;if(dy>2)g.filter="blur(36px)";g.fillRect(-60,0,W+120,H*1.3);g.filter="none";
  // los huecos entre los dedos (arriba), por donde entra algo de oscuridad
  g.filter='blur(26px)';g.fillStyle='rgba(30,30,30,.75)';[.34,.49,.63].forEach((x,i)=>{g.beginPath();g.moveTo(W*x-40,-40);g.lineTo(W*x+40,-40);g.lineTo(W*x+8,H*(.12+.03*i));g.lineTo(W*x-8,H*(.12+.03*i));g.closePath();g.fill()});
  // las líneas de la mano
  g.filter='blur(10px)';g.strokeStyle='rgba(150,150,148,.55)';g.lineWidth=16;[[.18,.6,.84,.48],[.22,.7,.86,.62],[.44,.92,.56,.36]].forEach(([a,b,c2,d])=>{g.beginPath();g.moveTo(W*a,H*b);g.quadraticCurveTo(W*.5,H*.56,W*c2,H*d);g.stroke()});
  // la sangre de la palma y de las yemas: manchas irregulares, no trazos
  g.filter='blur(7px)';const B=BLD(.88,ir);g.fillStyle=B;
  FING.forEach(([fx,fy,fw],i)=>{for(let j=0;j<3;j++){g.beginPath();g.ellipse(W*fx+(hash(i*9+j)-.5)*fw*W*.9,H*(fy+.04)+(hash(i*5+j*3)-.5)*90,fw*W*(.25+.3*hash(j+i*2)),40+50*hash(j*7+i),hash(j)*3,0,7);g.fill()}});
  g.beginPath();for(let j=0;j<=40;j++){const a=j/40*6.283,r=W*(.17+.05*Math.sin(a*3+1)+.035*Math.sin(a*7+2)+.03*(hash(j%40)-.5));const X=W*.5+Math.cos(a)*r,Y=H*.52+Math.sin(a)*r*1.15;j?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath();g.fill();for(let j=0;j<12;j++){const a=hash(j*2.7)*6.28,r=W*(.2+.1*hash(j*4.1));g.beginPath();g.ellipse(W*.5+Math.cos(a)*r,H*.52+Math.sin(a)*r*1.2,10+34*hash(j*1.3),8+26*hash(j*5.9),hash(j*3)*3,0,7);g.fill()}
  // chorretones finos que bajan de la palma
  g.filter='blur(4px)';g.strokeStyle=B;g.lineCap='round';for(let j=0;j<7;j++){const x0=W*(.3+.4*hash(j*6.1)),y0=H*(.45+.15*hash(j*2.9)),L=H*(.08+.22*hash(j*8.3))*ez(u,C_COVER,C_COVER+.7);g.lineWidth=7+9*hash(j);g.beginPath();g.moveTo(x0,y0);g.bezierCurveTo(x0+12,y0+L*.3,x0-10,y0+L*.6,x0+(hash(j*4)-.5)*30,y0+L);g.stroke()}
  g.filter='none';g.restore();
  // lo que deja en la lente al arrastrarla
  if(sl>0)lensDrag(g,sl,1,ir,false);g.restore()}
function cam1Shot(g,t,mo,u,o={}){const rs=roomState(mo,u);let z=o.zoom||1,at=o.at||[.1,.7,2.9];if(at==='face')at=null;if(window.DBGZ){const d=typeof DBGZ==='function'?DBGZ(t):DBGZ;at=d.at;z=d.z}
  if(!at){const J=skJoints(toP(rs.lie?lieP({hy:rs.hy??-.2,hp:rs.hp}):rs.sit?sitBedP({hy:rs.hy,hp:rs.hp}):rs.pose||lieP()),rs.cfg);at=vC(J.head,[0,1,0],o.dy||0)}
  const K=cam3(zoomCam(CAM1,at,z));roomFrame(rc1,rs,K);const ir=rs.mode==='ir';
  if(rs.smear)lensDrag(rc1,1,rs.smear,ir,true);if(mo==='climax'&&u>C_COVER-.05)lensHand(rc1,ez(u,C_COVER-.05,C_COVER+.12),u,ir);
  let sh=0;if(o.shake)sh=o.shake;if(sh>0){g.save();g.translate((hash(Math.floor(t*30))-.5)*sh,(hash(Math.floor(t*30)+.5)-.5)*sh)}
  cctv(g,RC1,t,{soft:ir?.6:.5,con:ir?1.32:1.16,br:ir?1.08:1.04,noise:ir?.2:.13,tint:ir?'rgb(236,238,236)':'rgb(238,236,230)'});if(sh>0)g.restore();
  SHOT={kind:'cctv',cam:1,place:'DORMITORIO',date:DAYS[mo].date,sec:rs.clock,zoom:z,ir};return rs}

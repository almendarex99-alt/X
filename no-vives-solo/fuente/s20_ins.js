// ================== INSERTOS ==================
// jp, jp2, jp3 (RECREACIÓN del caso real de Japón, 2008): el teletipo, el móvil, el croquis del armario.
// El resto es la historia: el plano del piso, las polaroids, la lista, el cartón, la libreta, el atestado, la llamada, la autopsia.
const PEN='rgba(22,24,70,.9)',RED='rgba(170,26,26,.92)',INK='rgba(26,24,22,.9)';
function insEnd(g,t,label,sub,o={}){lamp(ins);vhsPass(g,INS,t,Object.assign({sat:.35,sep:.1,soft:.8,con:1.1},o));SHOT={kind:'ins',label,sub}}
function sheetC(key,w,h,col,seed,fn){const C=sheetC.c||(sheetC.c={});if(C[key])return C[key];const [c,x]=OFF(w,h);x.save();paperClip(x,w,h,col,seed);fn(x);x.restore();return C[key]=c}
function circleOn(x,cx,cy,rx,ry,k,col=RED,lw=5,seed=1){const pts=[];for(let i=0;i<=44;i++){const a=-1.9+i/44*PI*2.15;pts.push([cx+Math.cos(a)*rx*(1+.06*Math.sin(i*.7+seed)),cy+Math.sin(a)*ry*(1+.06*Math.cos(i*.9+seed))])}penPath(x,pts,k,col,lw)}
const ulin=(x,X,Y,w,k,col=RED,lw=4)=>penPath(x,[[X,Y],[X+w*.5,Y+2],[X+w,Y-1]],k,col,lw);
// la cámara del inserto: un punto del papel (fx,fy) en el centro de la pantalla, con escala y giro
function insCam(x,src,list,u,rot=0){const c=mixAt(list.map(([a,s,f])=>[a,[f[0],f[1],s]]),u);x.save();insXf(x,c[0],c[1],W/2,H/2,c[2],rot);x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=40;x.shadowOffsetY=14;x.drawImage(src,0,0);x.shadowColor='transparent';return c}
// ---------- jp: el teletipo ----------
function jpSheet(){return sheetC('jp',1000,1240,'rgb(236,234,226)',211,x=>{x.textAlign='left';x.fillStyle='rgba(30,30,30,.6)';x.font='22px monospace';x.fillText('TELETIPO · INTERNACIONAL · ASIA',60,70);x.fillText('MAYO 2008',780,70);x.fillRect(60,88,880,3);
  x.fillStyle='rgb(22,22,22)';x.font='700 50px Inter';['Un hombre que vivía solo','encuentra a una mujer','escondida en su armario'].forEach((l,i)=>x.fillText(l,60,170+i*62));
  x.font='26px Inter';x.fillStyle='rgba(30,30,30,.86)';JP_LINES.forEach((l,i)=>x.fillText(l,60,420+i*42));fakeText(x,60,800,880,8,42,221,null,'rgba(40,40,40,.3)')})}
const JP_LINES=['KASUYA (FUKUOKA), JAPÓN. — Un hombre de 57 años que vivía','solo empezó a notar que le desaparecía comida de la cocina.','Instaló cámaras que enviaban imágenes a su teléfono móvil.','Desde el trabajo, vio a alguien moverse dentro de la casa','vacía y avisó a la policía. Los agentes registraron toda','la vivienda y encontraron a una mujer de 58 años, sin hogar,','en el compartimento superior de un armario. Llevaba allí','cerca de un año. Fue detenida por allanamiento de morada.'];
function jpShot(g,t){const u=t-LT(3);tableBG(ins);const S=jpSheet();const c=insCam(ins,S,[[0,1.05,[500,300]],[4.3,1.15,[500,330]],[6.5,1.45,[470,450]],[11.5,1.5,[480,480]],[13,1.55,[430,470]],[20,1.6,[430,480]]],u,-.02);
  ulin(ins,60,430,360,seg01(u,5.6,6.6),PEN,4);const kc=seg01(u,12.4,13.2);ins.font='26px Inter';const pre=ins.measureText('solo empezó a notar que le desaparecía ').width,cw=ins.measureText('comida').width;circleOn(ins,60+pre+cw/2,454,cw/2+22,26,kc,RED,5,2);
  const n=['arroz','yogures','zumo'];n.forEach((w,i)=>writeOn(ins,'· '+w,720,150+i*52,seg01(u,13.4+i*1.3,14.2+i*1.3),'700 40px Hand',RED,1,331+i));
  stampTxt(ins,780,1120,.85*ez(u,.3,.6),'RECREACIÓN',-.1);ins.restore();insEnd(g,t,'RECREACIÓN','JAPÓN · MAYO DE 2008')}
// ---------- jp2: el móvil (2008) ----------
function phoneScreen(x,u,calling){x.fillStyle='rgb(14,16,18)';x.fillRect(0,0,480,640);
  if(!calling){// la imagen de la cámara de casa: oscura, a bloques
    x.fillStyle='rgb(58,58,54)';x.fillRect(20,70,440,330);x.fillStyle='rgb(84,84,78)';x.beginPath();x.moveTo(20,400);x.lineTo(120,250);x.lineTo(360,250);x.lineTo(460,400);x.closePath();x.fill();
    x.fillStyle='rgb(30,30,28)';x.fillRect(170,120,90,140);x.fillStyle='rgb(46,46,44)';x.fillRect(300,150,110,100);
    const k=seg01(u,3.0,7.6),fx=lerp(180,300,k);if(u>2.6&&u<7.9){x.fillStyle='rgba(200,198,190,.85)';x.beginPath();x.ellipse(fx,200,12,14,0,0,7);x.fill();x.fillRect(fx-14,214,28,58);x.fillRect(fx-12,272,9,40);x.fillRect(fx+3,272,9,40)}
    for(let i=0;i<60;i++){x.fillStyle=`rgba(${hash(i+Math.floor(u*8))>.5?255:0},${hash(i+Math.floor(u*8))>.5?255:0},${hash(i+Math.floor(u*8))>.5?255:0},.08)`;x.fillRect(20+hash(i*3.3+Math.floor(u*8))*420,70+hash(i*7.1)*310,22,22)}
    x.fillStyle='rgba(230,230,230,.9)';x.font='28px monospace';x.fillText('CÁMARA 1',30,52);x.fillText('13:47',370,52);x.font='24px monospace';x.fillText('◄  ACTUALIZAR  ►',90,460);
    if(u>2.6&&Math.floor(u*2)%2===0){x.fillStyle='rgba(235,60,40,.95)';x.fillText('● MOVIMIENTO',120,520)}}
  else{x.fillStyle='rgba(230,230,230,.92)';x.font='86px monospace';x.textAlign='center';x.fillText('110',240,250);x.font='30px monospace';x.fillText('LLAMANDO'+'.'.repeat(1+Math.floor(u*2)%3),240,330);x.textAlign='left'}}
const [PHS,phx]=OFF(480,640);
function phoneShot(g,t){const u=t-LT(6),call=u>=7.9;tableBG(ins);phoneScreen(phx,u,call);ins.save();const s=lerp(.92,1.02,ez(u,0,15)),sh=Math.sin(u*1.7)*4;ins.translate(W/2+sh,H/2+lerp(30,0,ez(u,0,15)));ins.rotate(-.06+.01*Math.sin(u*.9));ins.scale(s,s);
  ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=50;ins.shadowOffsetY=18;const r=(X,Y,w,h,rr,col)=>{ins.fillStyle=col;ins.beginPath();ins.roundRect(X,Y,w,h,rr);ins.fill()};r(-330,-470,660,940,70,'rgb(52,54,58)');ins.shadowColor='transparent';
  r(-300,-440,600,880,54,'rgb(70,72,78)');r(-270,-400,540,720,18,'rgb(8,8,8)');ins.drawImage(PHS,-240,-370,480,640);ins.fillStyle='rgba(255,255,255,.05)';ins.beginPath();ins.moveTo(-270,-400);ins.lineTo(100,-400);ins.lineTo(-270,160);ins.closePath();ins.fill();
  ins.fillStyle='rgba(200,200,200,.5)';ins.font='26px Inter';ins.textAlign='center';ins.fillText('— — —',0,370);ins.restore();
  stampTxt(ins,1500,900,.85*ez(u,.3,.6),'RECREACIÓN',-.1);insEnd(g,t,'RECREACIÓN','JAPÓN · 2008')}
// ---------- jp3: el croquis del armario; luego, la cinta de mi cocina ----------
function closetSketch(x,k,u){x.lineCap='round';const P='rgba(40,40,44,.85)';penPath(x,[[200,140],[800,140],[800,1040],[200,1040],[200,140]],seg01(k,0,.2),P,5);penPath(x,[[200,420],[800,420]],seg01(k,.2,.28),P,5);
  penPath(x,[[500,420],[500,1040]],seg01(k,.28,.34),P,4);penPath(x,[[500,140],[500,420]],seg01(k,.34,.4),P,3);
  if(k>.42){x.save();x.globalAlpha=seg01(k,.42,.55);x.fillStyle='rgba(60,60,64,.25)';x.fillRect(215,330,570,70);x.strokeStyle='rgba(40,40,44,.75)';x.lineWidth=3;x.strokeRect(215,330,570,70);
    x.fillStyle='rgba(40,40,44,.75)';x.beginPath();x.ellipse(430,300,140,48,-.05,0,7);x.fill();x.beginPath();x.arc(610,282,40,0,7);x.fill();x.beginPath();x.ellipse(330,318,60,24,.2,0,7);x.fill();x.restore()}
  writeOn(x,'aquí dormía',830,300,seg01(k,.56,.68),'700 54px Hand',RED,1,401);penPath(x,[[825,290],[720,295],[660,290]],seg01(k,.6,.7),RED,4);
  writeOn(x,'colchón',830,385,seg01(k,.7,.8),'700 48px Hand',RED,1,411);penPath(x,[[825,372],[785,368]],seg01(k,.75,.8),RED,4);
  writeOn(x,'≈ 1 año',300,1110,seg01(k,.82,.95),'700 64px Hand',RED,1,421);writeOn(x,'mujer, 58 años',560,1110,seg01(k,.88,1),'700 44px Hand',PEN,1,431)}
const [CLS,clx]=OFF(1200,1200);
function tapeLabel(x){x.save();x.translate(W/2,H/2);x.rotate(-.05);x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=50;x.shadowOffsetY=18;x.fillStyle='rgb(22,22,24)';x.fillRect(-560,-320,1120,640);x.shadowColor='transparent';
  x.fillStyle='rgb(36,36,40)';x.fillRect(-520,-280,1040,560);x.fillStyle='rgb(14,14,16)';[-250,250].forEach(cx=>{x.beginPath();x.arc(cx,40,110,0,7);x.fill();x.fillStyle='rgb(60,60,64)';x.beginPath();x.arc(cx,40,40,0,7);x.fill();x.fillStyle='rgb(14,14,16)'});
  x.fillStyle='rgb(30,30,32)';x.fillRect(-150,-30,300,140);x.fillStyle='rgb(226,222,206)';x.fillRect(-470,-250,940,170);x.fillStyle='rgba(180,40,40,.8)';x.fillRect(-470,-250,940,14);
  x.font='700 76px Hand';x.fillStyle=PEN;x.textAlign='left';x.fillText('COCINA · 14-2-98',-440,-150);x.font='700 52px Hand';x.fillStyle=RED;x.fillText('NO BORRAR',140,-106);x.restore()}
function closetShot(g,t){const u=t-LT(8);
  if(u<LT(10)-LT(8)){tableBG(ins);const [,c2]=[0,clx];c2.setTransform(1,0,0,1,0,0);c2.clearRect(0,0,1200,1200);c2.save();paperClip(c2,1200,1200,'rgb(236,232,220)',441);closetSketch(c2,seg01(u,.2,11.5),u);c2.restore();
    const s=lerp(.78,.9,ez(u,0,14.6));ins.save();insXf(ins,600,lerp(560,520,ez(u,0,14.6)),W/2,H/2,s,-.03);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(CLS,0,0);ins.restore();
    stampTxt(ins,1520,930,.85*ez(u,.3,.6),'RECREACIÓN',-.1);insEnd(g,t,'RECREACIÓN','CROQUIS · EL ARMARIO');return}
  const v=t-LT(10);tableBG(ins);ins.save();const s=lerp(1.0,1.12,ez(v,0,12));ins.translate(W/2,H/2);ins.scale(s,s);ins.translate(-W/2,-H/2);tapeLabel(ins);ins.restore();
  const tr=t>LT(11)+LD(11)-.4?1:0;insEnd(g,t,'CINTA 7','VALLADOLID · 1998',{});if(tr){const fi=Math.floor(t*25);g.drawImage(g.canvas,0,(hash(fi)*H)|0,W,90,(hash(fi*2)-.5)*60,(hash(fi*3)*H)|0,W,90)}}
// ---------- polaroids (fotos del piso, de día) ----------
const POLA={};
function polaRender(key,rs,cam,o={}){if(POLA[key])return POLA[key];const [c,x]=OFF(620,560);const K=world3D(null,rs,{cam});x.filter=`grayscale(.75) sepia(.35) contrast(${o.con||1.12}) brightness(${o.br||1.1})`;
  const sw=W*.62,sh=sw*560/620;x.drawImage(RC,(W-sw)/2+(o.dx||0),(H-sh)/2+(o.dy||0),sw,sh,0,0,620,560);x.filter='none';const vg=x.createRadialGradient(310,280,120,310,280,420);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.45)');x.fillStyle=vg;x.fillRect(0,0,620,560);return POLA[key]=c}
function polaroid(x,img,cx,cy,s,rot,cap){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=36;x.shadowOffsetY=12;x.fillStyle='rgb(236,234,226)';x.fillRect(-340,-320,680,780);x.shadowColor='transparent';
  x.drawImage(img,-310,-290,620,560);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(-310,-290,620,3);if(cap){x.font='700 52px Hand';x.fillStyle=PEN;x.textAlign='center';x.fillText(cap,0,380)}x.restore()}
const PCAM_H=Object.assign({x:.25,y:1.62,z:6.6},aimCam({x:.25,y:1.62,z:6.6},[-.45,1.4,2.2],700)),PCAM_K=Object.assign({x:-1.5,y:1.6,z:1.0},aimCam({x:-1.5,y:1.6,z:1.0},[.2,1.0,3.0],620)),PCAM_A=Object.assign({x:.55,y:1.5,z:2.4},aimCam({x:.55,y:1.5,z:2.4},[-.65,1.75,2.35],640)),PCAM_F=Object.assign({x:-.12,y:2.3,z:2.32},aimCam({x:-.12,y:2.3,z:2.32},[-1.0,2.2,2.36],520));
const polaHall=()=>polaRender('h',hBase({ir:0,bdoor:.3,t:0}),PCAM_H),polaKit=()=>polaRender('k',kBase({ir:0,kdoor:1.2,t:0}),PCAM_K),polaAlt=()=>polaRender('a',hBase({ir:0,bdoor:.3,t:0}),PCAM_A,{br:1.0});
// ---------- piso: el plano y las fotos ----------
function planSheet(x,k){const P='rgba(30,30,40,.85)';x.strokeStyle='rgba(90,120,170,.25)';x.lineWidth=1;for(let i=0;i<=1400;i+=40){x.beginPath();x.moveTo(i,0);x.lineTo(i,1000);x.stroke()}for(let j=0;j<=1000;j+=40){x.beginPath();x.moveTo(0,j);x.lineTo(1400,j);x.stroke()}
  penPath(x,[[120,120],[1280,120],[1280,880],[120,880],[120,120]],seg01(k,0,.22),P,6);penPath(x,[[120,440],[1280,440]],seg01(k,.22,.3),P,5);penPath(x,[[120,560],[1280,560]],seg01(k,.3,.38),P,5);
  penPath(x,[[500,120],[500,440]],seg01(k,.38,.42),P,5);penPath(x,[[900,120],[900,440]],seg01(k,.42,.46),P,5);penPath(x,[[640,560],[640,880]],seg01(k,.46,.5),P,5);
  if(k>.52){x.save();x.globalAlpha=seg01(k,.52,.6);x.fillStyle='rgba(30,30,40,.15)';x.fillRect(300,442,200,30);x.strokeStyle=P;x.lineWidth=3;x.strokeRect(300,442,200,30);x.fillRect(760,442,150,30);x.strokeRect(760,442,150,30);x.restore()}
  [['COCINA',190,300,.6],['DORMITORIO',560,300,.64],['BAÑO',990,300,.68],['SALÓN',300,740,.72],['DORMITORIO 2',780,740,.76],['PASILLO',560,520,.8]].forEach(([s,X,Y,a],i)=>writeOn(x,s,X,Y,seg01(k,a,a+.06),'700 44px Hand',PEN,1,500+i));
  writeOn(x,'armario',310,430,seg01(k,.84,.9),'700 34px Hand',PEN,1,520)}
const [PLN,plx]=OFF(1400,1000);
function pisoShot(g,t){const u=t-LT(12);tableBG(ins);plx.setTransform(1,0,0,1,0,0);plx.save();paperClip(plx,1400,1000,'rgb(232,234,230)',611);planSheet(plx,seg01(u,.3,9.5));
  const ka=seg01(u,10.6,12.2);circleOn(plx,400,457,140,46,ka,RED,6,3);writeOn(plx,'ALTILLO (arriba)',260,540,seg01(u,12.2,13.6),'700 46px Hand',RED,1,531);plx.restore();
  const zs=[[0,.95,[700,500]],[9.8,1.0,[700,500]],[11.5,1.75,[420,470]],[17.3,1.8,[420,480]],[19,1.1,[700,500]]];const c=mixAt(zs.map(([a,s,f])=>[a,[f[0],f[1],s]]),u);ins.save();insXf(ins,c[0],c[1],W/2,H/2,c[2],-.02);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(PLN,0,0);ins.restore();
  const sl=(a,from,to)=>vM(from,to,ez(u,a,a+.9));
  if(u>17.3){const p=sl(17.3,[2400,560],[640,520]);polaroid(ins,polaHall(),p[0],p[1],.72,-.06,'piso · oct. 97')}
  if(u>25.4){const p=sl(25.4,[2400,600],[1280,560]);polaroid(ins,polaKit(),p[0],p[1],.68,.05,'la cocina');writeOn(ins,'turno: 23h → 7h',1050,1010,seg01(u,27.2,29),'700 50px Hand','rgba(240,236,220,.9)',1,541)}
  if(u>32.9){const k=ez(u,32.9,33.8),zz=1+.7*ez(u,34,41.8);const p=vM([960,1700],[960,540],k);ins.save();ins.translate(960,540);ins.scale(zz,zz);ins.translate(-960,-540);polaroid(ins,polaAlt(),p[0],p[1],.95,-.015,'el altillo');ins.restore()}
  insEnd(g,t,'VALLADOLID','OCTUBRE DE 1997',{sat:.3,sep:.12})}
// ---------- leche: la lista, el pelo, el cartón ----------
const [PIL,pix]=OFF(620,560);let PILL=0;
function pillowImg(){if(PILL)return PIL;const x=pix;const gr=x.createLinearGradient(0,0,620,560);gr.addColorStop(0,'rgb(214,212,206)');gr.addColorStop(1,'rgb(170,168,162)');x.fillStyle=gr;x.fillRect(0,0,620,560);
  for(let i=0;i<14;i++){x.strokeStyle=`rgba(90,88,84,${.12+hash(i)*.15})`;x.lineWidth=6+hash(i*2)*16;x.beginPath();const y=hash(i*3.3)*560;x.moveTo(-20,y);x.bezierCurveTo(200,y+(hash(i*5)-.5)*120,420,y+(hash(i*7)-.5)*120,640,y+(hash(i*9)-.5)*80);x.stroke()}
  x.strokeStyle='rgba(8,6,6,.95)';x.lineWidth=2.6;x.beginPath();x.moveTo(90,120);x.bezierCurveTo(260,60,330,260,200,300);x.bezierCurveTo(90,340,240,470,470,420);x.bezierCurveTo(560,400,540,330,600,310);x.stroke();
  x.lineWidth=1.6;x.beginPath();x.moveTo(110,130);x.bezierCurveTo(250,90,320,250,215,295);x.stroke();PILL=1;return PIL}
function cartonDraw(x,cx,cy,s,o){x.save();x.translate(cx,cy);x.scale(s,s);x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=40;x.shadowOffsetY=14;x.fillStyle='rgb(238,236,230)';x.beginPath();x.moveTo(-210,-330);x.lineTo(210,-330);x.lineTo(210,470);x.lineTo(-210,470);x.closePath();x.fill();x.shadowColor='transparent';
  x.fillStyle='rgb(224,222,214)';x.beginPath();x.moveTo(-210,-330);x.lineTo(0,-430);x.lineTo(210,-330);x.closePath();x.fill();x.fillStyle='rgb(200,198,190)';x.fillRect(-200,-470,400,40);
  x.fillStyle=o.y26?'rgb(60,90,140)':'rgb(40,80,150)';x.fillRect(-210,-180,420,130);x.font='700 64px Inter';x.fillStyle='rgb(240,240,240)';x.textAlign='center';x.fillText('LECHE',0,-100);x.font='600 32px Inter';x.fillText(o.y26?'ENTERA · 1 L':'ENTERA · 1 LITRO',0,-62);
  x.fillStyle='rgba(40,80,150,.35)';for(let i=0;i<5;i++)x.fillRect(-170,40+i*60,340,4);
  if(o.level!=null){x.fillStyle='rgba(60,60,64,.16)';x.fillRect(-206,o.level,412,466-o.level);x.strokeStyle='rgba(30,30,40,.55)';x.setLineDash([10,8]);x.lineWidth=3;x.beginPath();x.moveTo(-210,o.level);x.lineTo(210,o.level);x.stroke();x.setLineDash([])}
  (o.lines||[]).forEach(([y,txt,k],i)=>{penPath(x,[[-210,y],[-60,y+2],[90,y-1],[210,y+1]],k,'rgba(18,18,22,.95)',7);writeOn(x,txt,225,y+14,seg01(k,.6,1),'700 46px Hand','rgba(240,236,220,.95)',1,700+i)});x.restore()}
function lecheShot(g,t){const u=t-LT(17);tableBG(ins);
  if(u<LT(21)-LT(17)){ins.save();const s=lerp(.95,1.05,ez(u,0,25));ins.translate(W/2,H/2);ins.scale(s,s);ins.translate(-W/2,-H/2);ins.translate(900,110);ins.rotate(-.03);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.fillStyle='rgb(240,238,226)';ins.fillRect(0,0,760,860);ins.shadowColor='transparent';
    ins.strokeStyle='rgba(90,120,170,.35)';ins.lineWidth=2;for(let y=120;y<860;y+=70){ins.beginPath();ins.moveTo(0,y);ins.lineTo(760,y);ins.stroke()}ins.strokeStyle='rgba(190,60,60,.4)';ins.beginPath();ins.moveTo(90,0);ins.lineTo(90,860);ins.stroke();
    writeOn(ins,'lo que falta:',110,100,seg01(u,.2,.9),'700 52px Hand',PEN,1,801);[['- leche (mucha)',1.0],['- yogures (2)',3.6],['- pan',5.6],['- la tapa del váter','caliente ??',7.9]].forEach((e,i)=>{writeOn(ins,e[0],110,180+i*70,seg01(u,e[e.length-1],e[e.length-1]+1.2),'700 52px Hand',PEN,1,810+i)});
    writeOn(ins,'caliente ??',150,460,seg01(u,9.0,10.2),'700 52px Hand',RED,1,820);writeOn(ins,'- un pelo largo, negro',110,530,seg01(u,14.2,15.6),'700 52px Hand',PEN,1,821);writeOn(ins,'(yo lo llevo corto)',150,600,seg01(u,17.6,18.8),'700 46px Hand',PEN,1,822);ins.restore();
    if(u>12.9){const k=ez(u,12.9,13.8),zz=1+.55*ez(u,14,25.7);ins.save();ins.translate(480,560);ins.scale(zz,zz);ins.translate(-480,-560);const p=vM([-500,560],[480,560],k);polaroid(ins,pillowImg(),p[0],p[1],.95,.04,'domingo');ins.restore()}
    insEnd(g,t,'LO QUE FALTA','VALLADOLID · NOVIEMBRE 1997',{sat:.3,sep:.12});return}
  const v=t-LT(21);const L=[[-60,'3-2',seg01(v,1.2,2.4)],[20,'4-2',seg01(v,2.8,3.6)],[100,'5-2',seg01(v,4.0,4.8)],[180,'6-2',seg01(v,5.2,6.0)]];const lv=v>7.0?180+ez(v,7.0,8.2)*75:null;
  const zz=lerp(.92,1.1,ez(v,0,13.7));cartonDraw(ins,W/2-120,H/2+70,zz,{lines:L,level:lv});if(v>8.4){ins.save();ins.translate(W/2-120,H/2+70);ins.scale(zz,zz);penPath(ins,[[-250,180],[-275,185],[-275,250],[-250,255]],seg01(v,8.4,9.2),RED,6);writeOn(ins,'2 dedos',-480,235,seg01(v,9.2,10.2),'700 54px Hand',RED,1,851);ins.restore()}
  insEnd(g,t,'LA RAYA','CADA NOCHE, ANTES DE IRME',{sat:.32,sep:.1})}
function carton26Shot(g,t){const u=t-LT(87)-19;ins.fillStyle='rgb(30,32,36)';ins.fillRect(0,0,W,H);const gl=ins.createRadialGradient(W/2,H*.3,50,W/2,H*.4,H);gl.addColorStop(0,'rgba(230,240,255,.35)');gl.addColorStop(1,'rgba(0,0,0,.5)');ins.fillStyle=gl;ins.fillRect(0,0,W,H);
  ins.fillStyle='rgba(220,230,240,.25)';ins.fillRect(0,H*.78,W,24);const L=[[-60,'28-11',1],[20,'29-11',1],[100,'30-11',1],[180,'1-12',seg01(u,.3,1.2)]];cartonDraw(ins,W/2,H/2+60,lerp(.95,1.08,ez(u,0,4.3)),{y26:1,lines:L,level:180+ez(u,1.4,2.6)*80});
  insEnd(g,t,'CAM 01 · COCINA','2026',{sat:.2,sep:0,soft:.5})}
// ---------- lib: la libreta ----------
const NB_L=[['LUNES',''],['se va a las once menos diez',1],['vuelve 7:05. trae pan',0],['cena huevos. no friega',0],['se ducha a las 7:30. 12 min',0],['deja la luz del baño',0]],NB_R=[['MARTES',''],['llega con pan',1],['se pone la radio',0],['MIÉRCOLES',''],['duerme con la boca abierta',1],['JUEVES',''],['le he tocado el pelo',0]];
const [NBK,nbx]=OFF(1500,1000);let NBKD=0;
function nbBuild(){if(NBKD)return;const x=nbx;x.fillStyle='rgb(30,26,22)';x.fillRect(0,0,1500,1000);[[30,730],[770,730]].forEach(([X])=>{x.fillStyle='rgb(232,228,212)';x.fillRect(X,30,700,940);x.strokeStyle='rgba(90,120,170,.3)';x.lineWidth=2;for(let y=110;y<960;y+=62){x.beginPath();x.moveTo(X+20,y);x.lineTo(X+680,y);x.stroke()}});
  for(let y=60;y<960;y+=40){x.strokeStyle='rgba(150,150,150,.9)';x.lineWidth=6;x.beginPath();x.arc(750,y,14,0,7);x.stroke()}
  const wr=(list,X)=>{let y=100;list.forEach(([s,h],i)=>{x.font=h===''?'700 52px Hand':'700 46px Hand';x.fillStyle=h===''?'rgba(30,30,40,.9)':'rgba(40,40,50,.82)';x.fillText(s,X+(h===''?40:70),y);y+=h===''?70:62})};wr(NB_L,30);wr(NB_R,770);NBKD=1}
function libShot(g,t){const u=t-LT(49);tableBG(ins);
  if(u<18.2){nbBuild();const zs=[[0,.95,[750,500]],[4,1.05,[420,420]],[8.1,1.15,[420,400]],[9.4,1.9,[330,170]],[11.5,1.9,[330,170]],[12.6,1.9,[1000,170]],[14.0,1.9,[1000,170]],[14.9,1.85,[1100,355]],[18.2,1.95,[1100,355]]];
    const c=mixAt(zs.map(([a,s,f])=>[a,[f[0],f[1],s]]),u);ins.save();insXf(ins,c[0],c[1],W/2,H/2,c[2],-.015);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(NBK,0,0);ins.shadowColor='transparent';
    ulin(ins,100,178,560,seg01(u,9.6,10.6),RED,4);ulin(ins,840,178,300,seg01(u,12.8,13.6),RED,4);ulin(ins,840,372,560,seg01(u,15.2,16.4),RED,4);ins.restore()}
  else{const v=u-18.2;const fl=ez(v,0,1.0);ins.save();const zz=lerp(.95,3.1,ez(v,1.5,6.5));ins.translate(W/2,H/2);ins.scale(zz,zz);ins.translate(-W/2,lerp(-H/2,-H/2-420,ez(v,1.5,6.5)));
    ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.fillStyle='rgb(232,228,212)';ins.fillRect(W/2-350,H/2-470,700,940);ins.shadowColor='transparent';ins.strokeStyle='rgba(90,120,170,.3)';ins.lineWidth=2;for(let y=H/2-390;y<H/2+460;y+=62){ins.beginPath();ins.moveTo(W/2-330,y);ins.lineTo(W/2+330,y);ins.stroke()}
    ins.font='700 26px Hand';ins.fillStyle='rgba(40,30,30,.9)';ins.textAlign='left';ins.fillText('él no sabe que somos dos',W/2-120,H/2+425);ins.restore();
    if(fl<1){ins.save();ins.translate(W/2,0);ins.scale(1-fl,1);ins.fillStyle='rgb(220,216,200)';ins.fillRect(0,H/2-470,700,940);ins.restore()}}
  insEnd(g,t,'PRUEBA Nº 3','LIBRETA · ALTILLO DEL PASILLO',{sat:.3,sep:.12})}
// ---------- ates: el atestado ----------
const IDCAM=Object.assign({x:0,y:1.45,z:.9},aimCam({x:0,y:1.45,z:.9},[0,1.42,0],900));
const [IDC,idx]=OFF(420,520);let IDD=0;
function idPhoto(){if(IDD)return IDC;const P=stand(0,0,0,INQ,{hp:.05});const rs={room:'void',ir:0,t:0,env:{mode:'vd',amb:.55,fall:.3,lights:[{x:.6,y:1.9,z:1.4,i:.9,fall:.4}],max:1.3},people:[{pose:P,cfg:INQ,hair:{veil:0,len:.42},f:{lid:1,look:[0,1.45,.9]},bias:0}]};
  rcx.setTransform(1,0,0,1,0,0);rcx.fillStyle='rgb(150,148,142)';rcx.fillRect(0,0,W,H);world3D(null,rs,{cam:IDCAM,noClear:1});idx.filter='grayscale(1) contrast(1.15) brightness(1.05)';idx.drawImage(RC,W/2-300,H/2-372,600,744,0,0,420,520);idx.filter='none';IDD=1;return IDC}
function repSheet(){return sheetC('rep',1000,1300,'rgb(234,232,222)',911,x=>{x.textAlign='left';x.fillStyle='rgba(30,30,30,.85)';x.font='700 40px monospace';x.fillText('ATESTADO Nº 0412/98',60,100);x.font='24px monospace';x.fillStyle='rgba(30,30,30,.65)';x.fillText('Comisaría de distrito · Valladolid',60,140);x.fillRect(60,160,880,3);
  const F=[['Fecha:','16-02-1998, 03:31 h aprox.'],['Lugar:','pasillo de la vivienda, junto a'],['','armario empotrado con altillo'],['Fallecida:',''],['Edad aprox.:','41 años'],['Domicilio:','el mismo inmueble'],['','(inquilina hasta ago. 1997)'],['Lesiones:','11 heridas por arma blanca'],['Pruebas:','2 cintas VHS (CAM 1 y CAM 2)'],['','1 libreta manuscrita']];
  x.font='28px monospace';F.forEach(([a,b],i)=>{x.fillStyle='rgba(30,30,30,.8)';x.fillText(a,60,230+i*52);x.fillText(b,300,230+i*52)});x.fillStyle='rgb(14,14,14)';x.fillRect(300,362,360,34);fakeText(x,60,800,560,8,44,931,null,'rgba(40,40,40,.3)')})}
function atesShot(g,t){const u=t-LT(74);tableBG(ins);const S=repSheet();const zs=[[0,.82,[620,620]],[7,.86,[600,560]],[8.5,1.5,[480,560]],[15,1.55,[480,560]],[16.5,1.05,[600,600]],[32.3,1.0,[600,620]]];
  const c=mixAt(zs.map(([a,s,f])=>[a,[f[0],f[1],s]]),u);ins.save();insXf(ins,c[0],c[1],W/2,H/2,c[2],-.02);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(S,0,0);ins.shadowColor='transparent';
  ins.save();ins.translate(800,1010);ins.rotate(.05);ins.fillStyle='rgb(236,234,226)';ins.shadowColor='rgba(0,0,0,.5)';ins.shadowBlur=14;ins.fillRect(-130,-160,260,320);ins.shadowColor='transparent';ins.drawImage(idPhoto(),-115,-145,230,284);ins.fillStyle='rgba(150,150,150,.8)';ins.fillRect(-20,-172,40,22);ins.restore();
  circleOn(ins,560,553,280,40,seg01(u,9.0,10.2),RED,5,4);writeOn(ins,'nunca se fue',100,775,seg01(u,10.4,11.8),'700 52px Hand',RED,1,941);writeOn(ins,'vivía en el altillo ≈ 1 año',100,845,seg01(u,12.6,14.4),'700 48px Hand',RED,1,942);
  stampTxt(ins,560,1180,.92*ez(u,21.2,21.4),'DEFENSA PROPIA · ARCHIVADO',-.08,700);ins.restore();if(u>26.1){ins.fillStyle=`rgba(0,0,0,${.6*ez(u,26.1,31)})`;ins.fillRect(0,0,W,H)}
  insEnd(g,t,'ARCHIVO','VALLADOLID · FEBRERO DE 1998',{sat:.3,sep:.12})}
// ---------- for: la llamada y la autopsia ----------
function phone26(x,u){x.save();x.translate(W*.36,H/2+20);x.rotate(.04);x.shadowColor='rgba(0,0,0,.75)';x.shadowBlur=50;x.shadowOffsetY=18;x.fillStyle='rgb(18,18,20)';x.beginPath();x.roundRect(-230,-470,460,940,60);x.fill();x.shadowColor='transparent';
  x.fillStyle='rgb(10,12,16)';x.beginPath();x.roundRect(-212,-452,424,904,48);x.fill();const on=u>3.4;const gr=x.createLinearGradient(0,-452,0,452);gr.addColorStop(0,'rgb(30,36,48)');gr.addColorStop(1,'rgb(10,12,16)');x.fillStyle=gr;x.beginPath();x.roundRect(-206,-446,412,892,44);x.fill();
  x.textAlign='center';x.fillStyle='rgba(240,240,244,.95)';x.font='600 40px Inter';x.fillText('Número desconocido',0,-260);x.font='400 28px Inter';x.fillStyle='rgba(220,220,230,.7)';x.fillText(on?'llamada · '+mmss(u-3.4):'Valladolid',0,-210);
  if(!on){[[-110,'rgb(220,50,50)'],[110,'rgb(50,190,90)']].forEach(([X,c],i)=>{x.fillStyle=c;x.beginPath();x.arc(X,300,52+(i&&Math.floor(u*2)%2?6:0),0,7);x.fill()})}else{x.fillStyle='rgb(220,50,50)';x.beginPath();x.arc(0,320,52,0,7);x.fill()}x.restore()}
const mmss=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function autSheet(){return sheetC('aut',1000,1300,'rgb(236,234,226)',977,x=>{x.textAlign='left';x.fillStyle='rgba(30,30,30,.85)';x.font='700 38px monospace';x.fillText('INFORME DE AUTOPSIA (copia)',60,100);x.font='24px monospace';x.fillStyle='rgba(30,30,30,.65)';x.fillText('Ref. 0412/98 · mujer, 41 años aprox.',60,140);x.fillRect(60,160,880,3);
  const F=['Causa: shock hipovolémico.','11 heridas por arma blanca (tórax, abdomen).','Útero: signos de parto reciente','(entre 3 y 6 días antes del fallecimiento).','Placenta: no se localiza.','','Inspección del altillo:','manta, cojín, envases, peine, libreta.','No se hallan restos de recién nacido.'];
  x.font='28px monospace';F.forEach((s,i)=>{x.fillStyle='rgba(30,30,30,.82)';x.fillText(s,60,230+i*56)});fakeText(x,60,820,820,8,44,981,null,'rgba(40,40,40,.3)')})}
function forShot(g,t){const u=t-LT(79);tableBG(ins);
  if(u<LT(82)-LT(79)){phone26(ins,u);if(u>6.2){const k=ez(u,6.2,7.2);ins.save();ins.translate(lerp(2300,1340,k),560);ins.rotate(-.05);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=30;ins.fillStyle='rgb(214,212,206)';ins.fillRect(-330,-440,660,880);ins.shadowColor='transparent';
      ins.fillStyle='rgba(60,60,60,.25)';for(let i=0;i<12;i++)ins.fillRect(-300,-380+i*62,600,2);ins.font='700 40px Hand';ins.fillStyle='rgba(30,26,26,.9)';ins.textAlign='center';ins.fillText('él no sabe que somos dos',0,360);ins.font='22px monospace';ins.fillStyle='rgba(40,40,40,.6)';ins.fillText('FOTOCOPIA · PRUEBA Nº 3',0,-400);ins.restore()}
    insEnd(g,t,'01-11-2026','LA LLAMADA',{sat:.25,sep:.08});return}
  const v=t-LT(82);const S=autSheet();const zs=[[0,.82,[540,600]],[1.6,1.35,[400,400]],[6.5,1.4,[400,420]],[7.6,1.35,[420,690]],[11.4,1.45,[420,700]]];const c=mixAt(zs.map(([a,s,f])=>[a,[f[0],f[1],s]]),v);ins.save();insXf(ins,c[0],c[1],W/2,H/2,c[2],-.02);ins.shadowColor='rgba(0,0,0,.7)';ins.shadowBlur=40;ins.shadowOffsetY=14;ins.drawImage(S,0,0);ins.shadowColor='transparent';
  ulin(ins,60,348,560,seg01(v,1.9,3.0),RED,5);ulin(ins,60,404,700,seg01(v,3.0,4.2),RED,5);circleOn(ins,380,678,350,36,seg01(v,7.6,8.8),RED,5,6);writeOn(ins,'¿y el bebé?',640,560,seg01(v,9.0,10.4),'700 58px Hand',RED,1,991);ins.restore();
  insEnd(g,t,'ARCHIVO','INFORME DE AUTOPSIA · 1998',{sat:.3,sep:.12})}

// ---------- alt: foto con flash del interior del altillo ----------
const polaFlash=()=>{const rs=hBase({ir:0,t:0,altStuff:1});rs.altA=1.5;rs.torch=1.2;return polaRender('f',rs,PCAM_F,{con:1.3,br:1.05})};
function altInsert(g,u){const a=ez(u,6.0,6.5)*(1-ez(u,15.0,15.4));if(a<=0)return;g.save();g.globalAlpha=a;g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,W,H);
  if(u<6.25){g.fillStyle=`rgba(255,255,255,${1-ez(u,6.0,6.25)})`;g.fillRect(0,0,W,H)}
  const k=ez(u,6.0,7.0);polaroid(g,polaFlash(),W/2+lerp(80,0,k),H/2+50+lerp(40,0,k),lerp(.8,.84,ez(u,6,15.4)),lerp(.06,-.03,k),'altillo');
  writeOn(g,'PRUEBA Nº 1',1300,420,seg01(u,7.2,8.4),'700 50px Hand',RED,1,611);g.restore()}

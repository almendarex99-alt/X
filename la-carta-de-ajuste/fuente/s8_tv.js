// ================== LA IMAGEN DE LA TELE ==================
const TVW=1080,TVH=810,CROPY=VPH-TVH/2;
const [TVC,tvx]=OFF(TVW,TVH),[CARD,cdx]=OFF(TVW,TVH),[RC,rcx]=OFF(W,H),[CB,cbx]=OFF(W,H),[LASTC,lcx]=OFF(TVW,TVH);
// ruido analógico precalculado (cuatro cuadros, semilla fija: todos los procesos de render dan lo mismo)
const NZF=[0,1,2,3].map(i=>{const [c,x]=OFF(540,405),d=x.createImageData(540,405);let sd=1234+i*7777;
  for(let j=0;j<d.data.length;j+=4){sd=(sd*1103515245+12345)&0x7fffffff;const v=(sd>>8)&255;d.data[j]=d.data[j+1]=d.data[j+2]=v;d.data[j+3]=255}x.putImageData(d,0,0);return c});
// ---- la carta de ajuste: genérica (sin logotipos ni cadenas reales) ----
let cardOK=0;
function buildCard(){const x=cdx;x.save();x.scale(TVW/800,TVH/600);const cx=400,cy=300,R=252,Wt='#ececec',Bk='#121212';
  x.fillStyle='#7b7b7b';x.fillRect(0,0,800,600);
  x.strokeStyle=Wt;x.lineWidth=2.5;
  for(let k=-8;k<=8;k++){x.beginPath();x.moveTo(cx+k*50,0);x.lineTo(cx+k*50,600);x.stroke()}
  for(let k=-6;k<=6;k++){x.beginPath();x.moveTo(0,cy+k*50);x.lineTo(800,cy+k*50);x.stroke()}
  for(let k=0;k<12;k++){x.fillStyle=k%2?Wt:Bk;x.fillRect(0,k*50,25,50);x.fillRect(775,k*50,25,50)}
  for(let k=0;k<16;k++){x.fillStyle=k%2?Bk:Wt;x.fillRect(k*50,0,50,25);x.fillRect(k*50,575,50,25)}
  [[75,125,'#cdbd22'],[675,125,'#22b4c4'],[75,425,'#c23c2c'],[675,425,'#3040b2']].forEach(([X,Y,c])=>{x.fillStyle=c;x.fillRect(X,Y,50,50)});
  x.save();x.beginPath();x.arc(cx,cy,R,0,7);x.clip();
  x.fillStyle='#7b7b7b';x.fillRect(0,0,800,600);
  x.fillStyle=Wt;x.fillRect(0,40,800,70);x.fillStyle=Bk;for(let k=-6;k<6;k+=2)x.fillRect(cx+k*42,58,42,52);                     // almenas
  ['#d4cc22','#22c4cc','#22b444','#c032c0','#cc3222','#2a36c4'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(148+i*84,110,84,66)}); // barras de color
  x.fillStyle=Bk;x.fillRect(0,176,800,64);[14,10,7,5,3.5,2.5].forEach((w,i)=>{const x0=148+i*84;x.fillStyle=Wt;for(let X=x0;X<x0+84;X+=2*w)x.fillRect(X,180,w,56)}); // rejillas de frecuencia
  x.fillStyle='#7b7b7b';x.fillRect(0,240,800,120);
  for(let i=0;i<6;i++){const v=18+i*46;x.fillStyle=`rgb(${v},${v},${v})`;x.fillRect(148+i*84,360,84,58)}                         // escalera de grises
  x.fillStyle=Wt;x.fillRect(0,418,800,66);x.fillStyle=Bk;x.fillRect(236,424,328,54);                                          // caja de identificación
  x.font='44px VT';x.textAlign='center';x.textBaseline='middle';x.fillStyle=Wt;x.fillText('FIN DE EMISIÓN',400,453);
  x.fillStyle='#b8a422';x.fillRect(0,484,400,80);x.fillStyle='#bc3a26';x.fillRect(400,484,400,80);
  x.fillStyle=Bk;for(let k=-5;k<5;k+=2)x.fillRect(cx+k*42,500,42,64);
  x.restore();
  x.strokeStyle=Wt;x.lineWidth=2.5;x.beginPath();x.moveTo(cx-R+4,cy);x.lineTo(cx+R-4,cy);x.moveTo(cx,240);x.lineTo(cx,360);x.stroke();
  for(let k=-10;k<=10;k++){if(!k)continue;x.beginPath();x.moveTo(cx+k*22,cy-6);x.lineTo(cx+k*22,cy+6);x.stroke()}
  x.lineWidth=4;x.beginPath();x.arc(cx,cy,R,0,7);x.stroke();x.restore();cardOK=document.fonts.check("44px VT")?1:0;if(!cardOK)document.fonts.load("44px VT")}
// la silueta del círculo: altísima, de traje, brazos que le cuelgan hasta media pierna
function sil(x,cx,by,h,a,t,o={}){if(a<=0||h<2)return;const u=h/8,top=by-h,br=1+Math.sin(t*1.7)*.01;x.save();x.globalAlpha=a;x.fillStyle='#0a0a0b';
  x.translate(cx,by);x.scale(1+Math.sin(t*1.7+1)*.006,br);x.translate(-cx,-by);x.filter=`blur(${Math.max(.6,h*.006).toFixed(1)}px)`;
  x.beginPath();x.ellipse(cx,top+u*.55,u*.4,u*.56,0,0,7);x.fill();
  x.fillRect(cx-u*.13,top+u*1.0,u*.26,u*.55);
  x.beginPath();x.moveTo(cx-u*.95,top+u*1.58);x.quadraticCurveTo(cx,top+u*1.28,cx+u*.95,top+u*1.58);x.lineTo(cx+u*.68,top+u*4.1);x.lineTo(cx-u*.68,top+u*4.1);x.closePath();x.fill();
  [-1,1].forEach(s=>{x.beginPath();x.moveTo(cx+s*u*.95,top+u*1.6);x.quadraticCurveTo(cx+s*u*1.16,top+u*3.2,cx+s*u*1.02,top+u*4.95);x.lineTo(cx+s*u*.8,top+u*4.95);x.quadraticCurveTo(cx+s*u*.9,top+u*3.2,cx+s*u*.72,top+u*1.95);x.closePath();x.fill();
    x.beginPath();x.ellipse(cx+s*u*.92,top+u*5.2,u*.12,u*.3,0,0,7);x.fill();
    x.fillRect(s<0?cx-u*.5:cx+u*.08,top+u*4.0,u*.42,h-u*4.0)});
  x.filter='none';
  if(o.eyes){x.globalAlpha=a*o.eyes;x.fillStyle='rgba(235,240,235,.9)';[-1,1].forEach(s=>{x.beginPath();x.arc(cx+s*u*.15,top+u*.5,Math.max(.8,u*.045),0,7);x.fill()})}
  x.restore()}
const silH=n=>n===1?66:n===2?205:0;
// ---- la cámara de la tele: desde el centro de la pantalla, mirando al sofá ----
const TVCAM=(()=>{const p=tvPt(0,SCY,.03);return {x:p[0],y:p[1],z:p[2],yaw:Math.atan2(TVN[0],TVN[2]),pitch:.1,F:760}})();
const feedPt=(x,y,z)=>{const p=cam3(TVCAM).P(x,y,z);return p?[p[0],p[1]-CROPY]:[TVW/2,TVH/2]};
function aimCam(base,P,F){const dx=P[0]-base.x,dy=P[1]-base.y,dz=P[2]-base.z;return Object.assign({},base,{yaw:Math.atan2(dx,dz),pitch:Math.atan2(dy,Math.hypot(dx,dz)),F})}
function manState(t){const st=charState(MAN,t,{breath:1});st.scared=(t>T_FIG+.5&&t<LT(15)+2.4)||t>T_ON+.05;if(t>=LT(17)-.05&&t<T_ON+.05)st.blink=true;return st}
// el salón visto desde la tele (también es lo que refleja el cristal cuando está apagada)
function tvCamRender(t,o={}){const x=rcx;x.setTransform(1,0,0,1,0,0);x.fillStyle='#000';x.fillRect(0,0,W,H);
  const K=cam3(o.cam||TVCAM),r=roomWorld(t,{tvL:o.tvL??.6,day:o.day,remote:!remHeld(t),vcr:true});
  if(o.amb)r.env.amb+=o.amb;
  drawWorld(x,K,r.QB,r.env);drawWorld(x,K,r.QD,r.env);drawWorld(x,K,r.Q,r.env);
  const L3=p=>clamp(lightAt(r.env,p[0],p[1],p[2])*(o.litK||2.0),.07,1.15);
  if(o.fig){const F=o.fig;figFront(x,K,F,{lit:L3(F.head),a:o.figA??1,shine:o.shine??1})}
  drawWorld(x,K,r.QS,r.env);drawWorld(x,K,r.QSA,r.env);
  const st=manState(t),J=manJoints(st);manFront(x,K,st,{lit:L3(J.head),remote:remHeld(t),scared:st.scared});
  drawWorld(x,K,r.QF,r.env);return K}
// ---- luz y piloto de la tele ----
function tvLight(t){const s=tvState(t),fl=1+.04*Math.sin(t*13)+.03*Math.sin(t*31);
  if(s==='card')return .9*fl;if(s==='snow')return .7*(1+.15*Math.sin(t*47));if(s==='room')return .55*fl;
  if(s==='off'){const k=t-T_OFF;return k<.09?.55+.5*k/.09:Math.max(0,.3*Math.exp(-(k-.09)*7))}
  if(s==='on'){const k=t-T_ON;return k<.12?.6*k/.12:.9*fl}return 0}
const ledOf=t=>{const s=tvState(t);return s==='off'||s==='glass'?'r':'g'};
// ---- efectos analógicos sobre la imagen ----
function analog(x,t,a=1){const fi=Math.floor(t*30);x.save();
  x.globalAlpha=.07*a;x.globalCompositeOperation='overlay';x.drawImage(NZF[fi%4],(hash(fi)*80)|0,(hash(fi+.5)*60)|0,540,405,-40,-30,TVW+80,TVH+60);x.globalCompositeOperation='source-over';
  for(let i=0;i<3;i++){const y=(hash(fi*3+i)*TVH)|0,h=4+(hash(fi*7+i)*20)|0,dx=(hash(fi*5+i)-.5)*16*a;if(hash(fi*11+i)<.55)x.drawImage(TVC,0,y,TVW,h,dx,y,TVW,h)}
  const ty=((t*90)%(TVH+120))-60;const tg=x.createLinearGradient(0,ty-14,0,ty+14);tg.addColorStop(0,'rgba(255,255,255,0)');tg.addColorStop(.5,`rgba(255,255,255,${.06*a})`);tg.addColorStop(1,'rgba(255,255,255,0)');x.globalAlpha=1;x.fillStyle=tg;x.fillRect(0,ty-14,TVW,28);
  x.restore()}
function snow(x,t,a=1){const fi=Math.floor(t*30);x.save();x.globalAlpha=a;x.drawImage(NZF[fi%4],(hash(fi)*60)|0,(hash(fi+.3)*40)|0,480,360,0,0,TVW,TVH);x.globalAlpha=a*.35;x.drawImage(NZF[(fi+2)%4],0,0,270,203,0,0,TVW,TVH);x.restore()}
function cardFrame(x,t,n){if(!cardOK)buildCard();x.drawImage(CARD,0,0);const h=silH(n)*TVH/600;
  if(h>0)sil(x,TVW/2+Math.sin(t*.7)*1.5,TVH/2+h*.5,h,.93,t,{eyes:n===2?.8*(.6+.4*Math.sin(t*2.1)):0})}
// el salón tal y como sale en la tele: encuadre de la cámara de la tele, tono azulado y la figura cuando toca
function roomFeed(x,t,tt){const vis=figVisTV(tt);tvCamRender(tt,{tvL:.6,fig:vis?figPose(tt):null,figA:vis?clamp((tt-T_FIG)/.08):0});
  x.save();x.filter='saturate(.55) contrast(1.12) brightness(1.5)';x.drawImage(RC,0,CROPY,TVW,TVH,0,0,TVW,TVH);x.filter='none';
  x.globalCompositeOperation='multiply';x.fillStyle='rgb(170,195,255)';x.fillRect(0,0,TVW,TVH);x.globalCompositeOperation='source-over';x.restore()}
// el reflejo del cristal apagado: el salón, al revés, oscuro; de día, claro
function reflImage(x,t,a){const day=dayK(t),vis=figVisRef(t);tvCamRender(t,{tvL:0,day,amb:.03,litK:2.4,fig:vis?figPose(t):null,figA:vis?figRefA(t):0,shine:.6});
  x.save();x.globalAlpha=a;x.translate(TVW,0);x.scale(-1,1);x.filter=`blur(1.2px) saturate(.5) contrast(1.1) brightness(${lerp(2.1,1.05,day)})`;x.drawImage(RC,0,CROPY,TVW,TVH,0,0,TVW,TVH);x.filter='none';x.restore()}
function glassBase(x,t){const day=dayK(t),g=x.createRadialGradient(TVW*.45,TVH*.4,40,TVW/2,TVH/2,TVW*.75);g.addColorStop(0,lerpC([22,28,26],[70,78,74],day));g.addColorStop(1,lerpC([6,8,8],[36,40,38],day));x.fillStyle=g;x.fillRect(0,0,TVW,TVH)}
// compone la imagen de la tele del instante t en TVC (una vez por fotograma)
let feedT=-1;
function feed(t){if(t===feedT)return;feedT=t;const x=tvx,s=tvState(t);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.fillStyle='#000';x.fillRect(0,0,TVW,TVH);
  if(s==='card'){cardFrame(x,t,nightOf(t));analog(x,t,1)}
  else if(s==='snow'){const k=clamp((t-(T_DISS-.45))/.45);if(k>0){roomFeed(x,t,t);snow(x,t,1-k*.55)}else snow(x,t,1)}
  else if(s==='room'){const k=t-T_DISS;roomFeed(x,t,t);
    if(k<.9){const off=Math.pow(1-k/.9,2)*TVH*1.6%TVH;x.save();x.drawImage(TVC,0,0,TVW,TVH,0,off,TVW,TVH);x.drawImage(TVC,0,0,TVW,TVH,0,off-TVH-36,TVW,TVH);x.fillStyle='#000';x.fillRect(0,off-36,TVW,36);x.restore();snow(x,t,(1-k/.9)*.55)}
    analog(x,t,1.2)}
  else if(s==='off'){const k=t-T_OFF;glassBase(x,t);reflImage(x,t,clamp((k-.3)/1.0)*.8);
    if(!LASTC.ok){const sv=tvx;roomFeed(lcx,T_OFF-.02,T_OFF-.02);LASTC.ok=1}
    // el tubo se apaga: la imagen se aplasta en una línea, la línea en un punto, y el punto se va apagando
    x.save();x.globalCompositeOperation='lighter';
    if(k<.09){const e=k/.09,hh=Math.max(4,TVH*(1-e));x.filter=`brightness(${1+e*2})`;x.drawImage(LASTC,0,TVH/2-hh/2,TVW,hh);x.filter='none'}
    else if(k<.22){const e=(k-.09)/.13,ww=Math.max(10,TVW*(1-e)*.98);x.fillStyle='rgba(235,245,255,.95)';x.fillRect(TVW/2-ww/2,TVH/2-3,ww,6);glowAt(x,TVW/2,TVH/2,ww*.4,[200,225,255],.5)}
    else{const e=Math.exp(-(k-.22)*2.6);glowAt(x,TVW/2,TVH/2,60*e+8,[210,230,255],.9*e);x.fillStyle=`rgba(255,255,255,${.95*e})`;x.beginPath();x.arc(TVW/2,TVH/2,5*e+1,0,7);x.fill()}
    x.restore()}
  else if(s==='glass'){glassBase(x,t);reflImage(x,t,lerp(.8,.6,dayK(t)))}
  else if(s==='on'){const k=t-T_ON;
    if(k<.12){glassBase(x,t);const e=k/.12;x.save();x.globalCompositeOperation='lighter';x.fillStyle='rgba(240,248,255,.95)';x.fillRect(TVW/2-TVW*e/2,TVH/2-3,TVW*e,6);glowAt(x,TVW/2,TVH/2,200,[200,225,255],.6);x.restore()}
    else{const e=clamp((k-.12)/.18),hh=Math.max(6,TVH*e);cardFrame(x,t,4);const ww=1+.05*Math.sin(k*40)*Math.exp(-k*4);
      // desmagnetizado: la imagen se abre de golpe y tiembla con manchas de color que se van
      x.save();x.drawImage(TVC,0,TVH/2-hh/2,TVW,hh);x.fillStyle='#000';x.fillRect(0,0,TVW,TVH/2-hh/2);x.fillRect(0,TVH/2+hh/2,TVW,TVH);x.restore();
      x.save();x.translate(TVW/2,TVH/2);x.scale(ww,1);x.translate(-TVW/2,-TVH/2);x.drawImage(TVC,0,0);x.restore();
      const dg=Math.exp(-(k-.12)*3.5);x.save();x.globalCompositeOperation='overlay';[[200,60,200],[60,220,120],[240,120,40]].forEach((c,i)=>{const gx=TVW*(.25+.25*i)+Math.sin(k*9+i)*90,gy=TVH*(.4+.2*Math.sin(k*7+i*2));const gr=x.createRadialGradient(gx,gy,10,gx,gy,TVW*.45);gr.addColorStop(0,rgba(c,.75*dg));gr.addColorStop(1,rgba(c,0));x.fillStyle=gr;x.fillRect(0,0,TVW,TVH)});x.restore();
      x.globalAlpha=Math.exp(-(k-.12)*12);x.fillStyle='#fff';x.fillRect(0,0,TVW,TVH);x.globalAlpha=1;analog(x,t,1.6)}}}
// la pantalla dentro del salón 3D
function scr3D(t){return (g2,K,SQ)=>{feed(t);texQuad(g2,K,SQ,TVW,TVH,x=>{x.drawImage(TVC,0,0);x.fillStyle='rgba(0,0,0,.16)';for(let y=0;y<TVH;y+=6)x.fillRect(0,y,TVW,2)},{L:1,fk:0,fc:[0,0,0]});
  const c=K.P(...tvPt(0,SCY,.02)),L=tvLight(t);if(c&&L>0)glowAt(g2,c[0],c[1],K.F*.42/c[2],[160,185,255],.3*L)}}
// ================== PLANOS DEL SALÓN (de perfil) ==================
function sofaClip(g,K){const a=K.P(SOFA.x0,SOFA.back,SOFA.z0+.02),b=K.P(SOFA.x0,SOFA.back,SOFA.z1-.02);if(!a||!b)return;const m=(b[1]-a[1])/((b[0]-a[0])||1e-3),yl=a[1]+(-4000-a[0])*m,yr=a[1]+(4000-a[0])*m;
  g.beginPath();g.moveTo(-4000,-4000);g.lineTo(4000,-4000);g.lineTo(4000,yr);g.lineTo(-4000,yl);g.closePath();
  const q=[[SOFA.x0,SOFA.z0+.02],[SOFA.xb,SOFA.z0+.02],[SOFA.xb,SOFA.z1-.02],[SOFA.x0,SOFA.z1-.02]].map(([x,z])=>K.P(x,SOFA.back,z));if(q.every(Boolean)){g.moveTo(q[0][0],q[0][1]);q.slice(1).forEach(p=>g.lineTo(p[0],p[1]));g.closePath()}
  g.clip('nonzero')}
function roomFrame(t,cam,o={}){feed(t);cbx.setTransform(1,0,0,1,0,0);cbx.fillStyle='#000';cbx.fillRect(0,0,W,H);const K=cam3(hh(t,cam,o.hhA??.2));
  const tvL=tvLight(t),day=dayK(t);const r=roomWorld(t,{tvL,day,remote:!remHeld(t),led:ledOf(t),scr:scr3D(t)});
  drawWorld(cbx,K,r.QB,r.env);drawWorld(cbx,K,r.QD,r.env);drawWorld(cbx,K,r.Q,r.env);drawWorld(cbx,K,r.QS,r.env);
  const tvs=tvPt(0,SCY,.15),tvc=[150,178,255];
  // la figura (solo al final): detrás del sofá, doblada sobre él; el respaldo le tapa las piernas, las manos se apoyan encima
  if(figVisRoom(t)){const sf=charState(FIG,t,{breath:1});cbx.save();sofaClip(cbx,K);drawPerson(cbx,K,sf,FIGC,{dark:.5,src:lsrc(K,[[...tvs,tvc,.4*tvL]])},t);figProfileFace(cbx,K,sf);cbx.restore()}
  drawWorld(cbx,K,r.QF,r.env);
  const st=manState(t);drawPerson(cbx,K,st,MANC,{dark:lerp(.48,.14,day),src:lsrc(K,[[...tvs,tvc,.5*tvL],[.15,1.6,3.6,[255,190,120],.08*(1-day)],[.15,1.8,3.8,[255,236,205],.3*day]])},t);
  if(remHeld(t))drawRemote(cbx,K,st);
  drawWorld(cbx,K,r.QSA,r.env);
  return K}
function camLook(g,o={}){g.save();g.translate(W/2,H/2);const z=o.zoom||1;g.scale(z,z);const cx=clamp(o.cx??W/2,W/(2*z),W-W/(2*z)),cy=clamp(o.cy??H/2,H/(2*z),H-H/(2*z));g.translate(-cx,-cy);g.filter=`contrast(1.08) saturate(.95) brightness(${o.br??1.2})`;g.drawImage(CB,0,0);g.filter='none';g.restore()}
function zshot(g,t,ks,cam,P0,z0,z1,dur,P1,o={}){const K=roomFrame(t,cam,o),k=ease(clamp(ks/dur)),P=P1?P0.map((v,i)=>lerp(v,P1[i],k)):P0,p=K.P(...P);g.fillStyle='#000';g.fillRect(0,0,W,H);camLook(g,{zoom:lerp(z0,z1,k),cx:p?p[0]:W/2,cy:p?p[1]:H/2,br:o.br})}
// ================== PLANO DE LA TELE (de frente) ==================
const SX0=160,SY0=560,SWD=760,SHD=570;     // la pantalla en coordenadas del dibujo
const fd=p=>[SX0+p[0]/TVW*SWD,SY0+p[1]/TVH*SHD];
function scrPath(g,b=10,r=34){const x0=SX0,y0=SY0,x1=SX0+SWD,y1=SY0+SHD,cx=(x0+x1)/2,cy=(y0+y1)/2;g.beginPath();g.moveTo(x0+r,y0);g.quadraticCurveTo(cx,y0-b,x1-r,y0);g.quadraticCurveTo(x1,y0,x1,y0+r);g.quadraticCurveTo(x1+b,cy,x1,y1-r);g.quadraticCurveTo(x1,y1,x1-r,y1);g.quadraticCurveTo(cx,y1+b,x0+r,y1);g.quadraticCurveTo(x0,y1,x0,y1-r);g.quadraticCurveTo(x0-b,cy,x0,y0+r);g.quadraticCurveTo(x0,y0,x0+r,y0);g.closePath()}
function drawTVFront(g,t,o={}){const L=tvLight(t),day=dayK(t),tc=[150,178,255];
  // pared del fondo y mueble, iluminados por la pantalla (o por la mañana)
  const wl=lerp(.05,.32,day);g.fillStyle=rgbm([176,166,142],wl+L*.08);g.fillRect(-2000,-2000,5000,3340+2000);
  const gw=g.createRadialGradient(540,845,100,540,845,900);gw.addColorStop(0,rgba(tc,.22*L));gw.addColorStop(1,rgba(tc,0));g.fillStyle=gw;g.fillRect(-2000,-2000,5000,5000);
  const wd=[96,66,44],lw=lerp(.12,.55,day)+L*.25;g.fillStyle=rgbm(wd,lw*1.15);g.fillRect(-2000,1336,5000,40);g.fillStyle=rgbm(wd,lw*.62);g.fillRect(-2000,1376,5000,3000);
  // sombra de la tele sobre el mueble
  g.save();g.filter='blur(14px)';g.fillStyle='rgba(0,0,0,.55)';g.fillRect(90,1330,900,22);g.restore();
  // vídeo VHS en el hueco del mueble: ranura, botones y reloj azul
  g.fillStyle=rgbm([20,14,12],1);g.fillRect(70,1400,940,190);g.fillStyle=rgbm([34,34,38],.6+lw*.6);rr(g,110,1418,860,132,8);g.fill();
  g.fillStyle='#0a0a0c';rr(g,160,1448,330,30,4);g.fill();g.fillStyle=rgbm([60,60,64],.5+lw*.5);[0,1,2,3,4].forEach(i=>{rr(g,180+i*62,1498,46,20,4);g.fill()});
  g.fillStyle='#050a0a';rr(g,640,1440,280,84,6);g.fill();g.save();g.font='74px VT';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#86ecff';g.shadowColor='#5fd8ff';g.shadowBlur=16;g.fillText(clockStr(t).replace(' AM',''),780,1484);g.restore();
  glowAt(g,780,1484,200,[110,220,255],.12);
  // carcasa de la tele
  const bg=g.createLinearGradient(0,470,0,1340);bg.addColorStop(0,rgbm([46,46,50],.55+L*.25+day*.5));bg.addColorStop(1,rgbm([26,26,29],.6+L*.15+day*.5));g.fillStyle=bg;rr(g,80,470,920,870,46);g.fill();
  g.strokeStyle=rgba([200,210,230],.08+L*.06);g.lineWidth=3;rr(g,82,472,916,866,46);g.stroke();
  g.fillStyle='#0b0b0d';rr(g,SX0-36,SY0-36,SWD+72,SHD+72,44);g.fill();
  g.strokeStyle='rgba(255,255,255,.06)';g.lineWidth=2;rr(g,SX0-36,SY0-36,SWD+72,SHD+72,44);g.stroke();
  // panel de abajo: rejilla del altavoz, botones, piloto y número de canal
  g.fillStyle=rgbm([14,14,16],1);for(let i=0;i<9;i++)g.fillRect(130,1192+i*13,330,6);
  g.fillStyle=rgbm([52,52,56],.6+L*.3+day*.4);[0,1,2,3].forEach(i=>{rr(g,620+i*58,1222,42,30,5);g.fill()});
  const on=ledOf(t)==='g';g.fillStyle=on?'#5dff8a':'#ff3a2a';g.beginPath();g.arc(905,1237,7,0,7);g.fill();glowAt(g,905,1237,40,on?[90,255,140]:[255,60,40],.55);
  if(on){g.save();g.font='40px VT';g.fillStyle='#ff4a30';g.shadowColor='#ff3020';g.shadowBlur=8;g.fillText('01',520,1252);g.restore()}
  // la pantalla: imagen, curvatura, líneas de barrido, viñeta y brillo del cristal
  feed(t);g.save();scrPath(g);g.clip();g.drawImage(TVC,SX0-6,SY0-5,SWD+12,SHD+10);
  g.fillStyle='rgba(0,0,0,.2)';for(let y=SY0;y<SY0+SHD;y+=3)g.fillRect(SX0,y,SWD,1.2);
  const vg=g.createRadialGradient(540,845,150,540,845,520);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=vg;g.fillRect(SX0,SY0,SWD,SHD);
  const hl=g.createLinearGradient(SX0,SY0,SX0+SWD*.6,SY0+SHD*.6);hl.addColorStop(0,`rgba(255,255,255,${.07+.08*day})`);hl.addColorStop(.5,'rgba(255,255,255,.015)');hl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hl;g.fillRect(SX0,SY0,SWD,SHD);
  if(o.over)o.over(g,t);g.restore();
  // la luz de la pantalla se derrama un poco fuera del cristal
  if(L>0){g.save();g.globalCompositeOperation='lighter';g.filter='blur(30px)';g.globalAlpha=.22*L;g.drawImage(TVC,SX0,SY0,SWD,SHD);g.restore()}}
function tvShot(g,t,ks,o={}){const k=ease(clamp(ks/(o.dur||4)));const s=lerp(o.s0||1,o.s1??o.s0??1,k);
  const f0=o.f0?o.f0(t):[TVW/2,TVH/2],f1=o.f1?o.f1(t):f0,fp=fd([lerp(f0[0],f1[0],k),lerp(f0[1],f1[1],k)]),m=clamp((s-1)/1.0);
  const cx=o.cx??lerp(540,fp[0],m),cy=o.cy??lerp(900,fp[1],m),sh=o.shake||0;
  g.fillStyle='#030305';g.fillRect(0,0,W,H);g.save();g.translate(540+Math.sin(t*41)*sh,960+Math.sin(t*37+1)*sh);g.scale(s,s);g.translate(-cx,-cy);drawTVFront(g,t,o);g.restore()}
// ================== EL REFLEJO DE CERCA ==================
// el cristal negro llena el plano: el salón al revés, y las dos cabezas
function reflShot(g,t,ks,o={}){const k=ease(clamp(ks/(o.dur||4))),day=dayK(t),vis=figVisRef(t);
  const P=o.P||[-1.42,1.2,2.57],cam=aimCam(TVCAM,P,lerp(o.F0||1800,o.F1??o.F0??1800,k));
  tvCamRender(t,{cam,tvL:0,day,amb:.03,litK:2.4,fig:vis?figPose(t):null,figA:vis?figRefA(t):0,shine:.6});
  g.fillStyle='#000';g.fillRect(0,0,W,H);
  const gb=g.createRadialGradient(W*.45,H*.42,80,W/2,H/2,H*.75);gb.addColorStop(0,lerpC([20,26,24],[66,74,70],day));gb.addColorStop(1,lerpC([4,6,6],[30,34,32],day));g.fillStyle=gb;g.fillRect(0,0,W,H);
  g.save();g.globalAlpha=lerp(.8,.62,day);g.translate(W,0);g.scale(-1,1);g.filter=`blur(${lerp(1.6,2.2,day)}px) saturate(${lerp(.45,.35,day)}) contrast(${lerp(1.1,.9,day)}) brightness(${lerp(1.45,.95,day)})`;g.drawImage(RC,0,0);g.filter='none';g.restore();
  if(day>0){g.save();g.globalCompositeOperation='screen';g.fillStyle=`rgba(120,128,122,${.22*day})`;g.fillRect(0,0,W,H);g.restore()}
  // la máscara de fósforo del tubo (rejilla muy fina) y el polvo sobre el cristal
  g.save();g.globalAlpha=.07;g.fillStyle='#000';for(let x=0;x<W;x+=4)g.fillRect(x,0,1.5,H);g.restore();
  for(let i=0;i<70;i++){const x=hash(i*3.1)*W,y=hash(i*5.7)*H,r=.6+hash(i*1.3)*1.8;g.fillStyle=`rgba(210,215,210,${.05+.08*hash(i*9.1)})`;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
  const hl=g.createLinearGradient(0,0,W*.8,H*.5);hl.addColorStop(0,`rgba(255,255,255,${.08+.1*day})`);hl.addColorStop(.45,'rgba(255,255,255,.02)');hl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hl;g.fillRect(0,0,W,H);
  const vg=g.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.72);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.6)');g.fillStyle=vg;g.fillRect(0,0,W,H)}

// ================== LOS VÍDEOS DEL MÓVIL ==================
// un plano: el mundo (canvas), la cámara en la mano y lo que se mueve encima; o.rec = {sec0,date,bat}
function phoneShot(g,t,key,t0,o){heldShot(g,t,key,(x,th)=>{const v=th-t0;rcx.setTransform(1,0,0,1,0,0);rcx.globalAlpha=1;rcx.globalCompositeOperation='source-over';rcx.filter='none';rcx.fillStyle='#000';rcx.fillRect(0,0,W,H);
    const c=o.cam(v);if(!o.free){const m=60,hw=W/2*WSC/c.z+m,hh=H/2*WSC/c.z+m;c.x=clamp(c.x,Math.min(hw,WW/2),Math.max(WW-hw,WW/2));c.y=clamp(c.y,Math.min(hh,WH/2),Math.max(WH-hh,WH/2))}rcx.save();handCam(rcx,c,v+(o.shT||0));if(o.world)rcx.drawImage(o.world(v),0,0);if(o.draw)o.draw(rcx,v,c);rcx.restore();if(o.post)o.post(rcx,v,c);phoneCam(x,RC,th,o.look?o.look(v):{})});
  const u=t-t0;SHOT={kind:'rec',sec:(o.rec.sec0||0)+u,date:o.rec.date,bat:o.rec.bat??.5}}
// la linterna del móvil: el centro iluminado y lo de alrededor más oscuro
function torch(x,k=1,cx=W*.5,cy=H*.47,r=H*.62){x.save();x.globalCompositeOperation='multiply';const gr=x.createRadialGradient(cx,cy,r*.08,cx,cy,r);gr.addColorStop(0,'#fff');gr.addColorStop(.5,`rgb(${lerp(255,214,k)|0},${lerp(255,210,k)|0},${lerp(255,206,k)|0})`);gr.addColorStop(1,`rgb(${lerp(255,70,k)|0},${lerp(255,66,k)|0},${lerp(255,66,k)|0})`);x.fillStyle=gr;x.fillRect(0,0,W,H);
  x.globalCompositeOperation='screen';const g2=x.createRadialGradient(cx,cy,0,cx,cy,r*.45);g2.addColorStop(0,`rgba(255,255,255,${.1*k})`);g2.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g2;x.fillRect(0,0,W,H);x.restore()}
const D_14=dstr(6,14,10,2026,23,12),D_16=dstr(1,16,10,2026,2,51),D_18a=dstr(3,18,10,2026,7,40),D_18b=dstr(3,18,10,2026,11,26),D_18c=dstr(3,18,10,2026,21,4),D_27=dstr(5,27,10,2026,19,33),D_27b=dstr(5,27,10,2026,19,36),D_27c=dstr(5,27,10,2026,19,38),D_12=dstr(6,12,11,2026,8,2);
// ---------- el gancho: el quinto día, la herida llena de larvas; aprieta con los dedos y se meten más ----------
const WND={cx:800,cy:1720,R:150,q:1.25,seed:3.3};
const LV_CR=larvaeIn(WND,96,13.5,11,{pow:.45,gap:.5,spread:.8,tl0:.1,tl1:.6});
let W_CR=null;
function sheetLayer(o){const [s,sx]=OFF(WW,WH);sheetBG(sx,o);return s}
function worldCrater(){if(W_CR)return W_CR;const [c,x]=OFF(WW,WH);x.filter='blur(7px)';x.drawImage(sheetLayer({seed:2,weave:1,stains:[[560,2500,170,1],[260,2700,90,2],[1180,2760,70,3],[420,2280,60,4]]}),0,0);x.filter='none';
  drawLeg(x);woundBase(x,WND,{halo:1,depth:1,fat:1,crust:1,slough:.8,tunnels:16,pool:1,trails:6});W_CR=dofWorld(c,WND.cx,WND.cy+60,260,820,5);return W_CR}
function crawler(x,v,o){const k=clamp((v-o.t0)/o.d),bx=lerp(o.a[0],o.b[0],k),by=lerp(o.a[1],o.b[1],k);larvaFull(x,wrigglePts(bx,by,o.ang,o.L,v,{ph:o.ph,amp:.14,sp:4.5,curl:o.curl||0}),o.r,{blood:o.blood??.6})}
function hookShot(g,t){const {cx,cy,R}=WND;phoneShot(g,t,'hook',0,{world:worldCrater,rec:{sec0:9,date:D_18a,bat:.41},
  cam:v=>({x:lerp(cx+20,cx+5,ez(v,0,5.9)),y:lerp(cy+50,cy+20,ez(v,0,5.9)),z:lerp(1.95,2.45,ez(v,.3,5.9)),r:-.04,sh:1.1}),
  draw:(x,v)=>{const a=ez(v,1.6,2.3)*(1-ez(v,4.5,5.2)),p=ez(v,2.25,2.6)*(1-ez(v,3.9,4.5));
    dimple(x,cx-R*1.55,cy+R*.45,70,p);dimple(x,cx+R*1.6,cy+R*.25,70,p);
    bloodPool(x,cx+R*.05,cy+R*.58,R*(.48+.22*ez(v,2.5,4)),R*.2*(1+.45*ez(v,2.5,4)),1);
    LV_CR.forEach(L=>larvaRear(x,L,v,{press:p*(.6+.4*hash(L.i*1.7)),blood:.55}));
    crawler(x,v,{t0:0,d:6,a:[cx+R*.25,cy+R*.6],b:[cx+R*.4,cy+R*1.05],ang:PI*.42,L:R*.62,r:19,ph:1.1});
    crawler(x,v,{t0:0,d:6,a:[cx-R*.35,cy-R*.1],b:[cx-R*.5,cy-R*.3],ang:-PI*.75,L:R*.55,r:17,ph:2.6,curl:.4});
    bloodRun(x,cx+R*.3,cy+R*1.12,R*1.9,seg01(v,2.6,5.4),15,4.4);bloodRun(x,cx-R*.25,cy+R*1.18,R*1.3,seg01(v,3.0,5.8),10,7.7);
    if(a>0){finger(x,cx-R*3.4,cy+R*4.4,lerp(cx-R*2.6,cx-R*1.55,a),lerp(cy+R*3.2,cy+R*(.45+.08*(1-p)),a),62,{});finger(x,cx+R*2.9,cy+R*4.8,lerp(cx+R*2.4,cx+R*1.6,a),lerp(cy+R*3.4,cy+R*(.25+.08*(1-p)),a),58,{})}},
  post:(x,v)=>torch(x,.9),look:v=>({wb:'flash',exp:1.05,focus:.25*Math.max(0,Math.sin(v*1.7))})})}
// ---------- costa: el primer día, el arañazo (y la etiqueta de la maleta en la sábana); se rasca ----------
let W_SC=null;
function worldScratch(){if(W_SC)return W_SC;const [c,x]=OFF(WW,WH);const sh=sheetLayer({seed:5,weave:1,col:[204,210,222]}),tg=OFF(WW,WH);bagTag(tg[1],1420,1380,.32);sh.getContext('2d').drawImage(tg[0],0,0);
  x.filter='blur(6px)';x.drawImage(sh,0,0);x.filter='none';drawLeg(x);scratchMark(x,WND.cx,WND.cy,0,1);W_SC=dofWorld(c,WND.cx,WND.cy-60,300,900,4);return W_SC}
function costaShot(g,t){const t0=LT(1),{cx,cy}=WND,A=[cx-26,cy-120];phoneShot(g,t,'costa',t0,{world:worldScratch,rec:{sec0:3,date:D_14,bat:.78},
  cam:v=>({x:lerp(cx+170,cx+10,ez(v,.2,5.2)),y:lerp(cy-40,cy-110,ez(v,.2,5.2)),z:lerp(1.32,1.95,ez(v,.2,5.6)),r:.03,sh:.9}),
  draw:(x,v)=>{const a=ez(v,2.0,2.5)*(1-ez(v,4.4,4.9)),sc=seg01(v,2.5,4.3);if(sc>0)scratchMark(x,cx,cy,sc,0);
    if(a>0){const ph=Math.sin((v-2.5)*17)*(v>2.5&&v<4.4?1:0);finger(x,cx+760,cy+700,lerp(cx+420,A[0]+40,a)+ph*8,lerp(cy+380,A[1]+20,a)+ph*46,60,{sx:16,sy:22})}},
  look:v=>({wb:'lamp',exp:.97,noise:.12,focus:1.2*(1-ez(v,0,.8))})})}
// ---------- agujero: el tercer día, el agujero con los puntos negros (de noche, con la linterna) ----------
const WHO={cx:782,cy:1640,R:64,q:1.15,seed:7.1};
const LV_HO=larvaeIn(WHO,26,8,21,{pow:.5,gap:.55,spread:.72,tl0:.05,tl1:.35});
let W_HO=null;
function worldHole(){if(W_HO)return W_HO;const [c,x]=OFF(WW,WH);x.filter='blur(7px)';x.drawImage(sheetLayer({seed:9,weave:1,col:[200,206,218],stains:[[700,2520,60,5]]}),0,0);x.filter='none';
  drawLeg(x);woundBase(x,WHO,{halo:1,depth:.9,fat:.35,crust:.8,slough:.5,tunnels:3,pool:.5,trails:2});W_HO=dofWorld(c,WHO.cx,WHO.cy,200,700,5);return W_HO}
function holeShot(g,t){const t0=LT(2),{cx,cy,R}=WHO;phoneShot(g,t,'hole',t0,{world:worldHole,rec:{sec0:14,date:D_16,bat:.63},
  cam:v=>({x:cx+lerp(30,0,ez(v,0,3)),y:cy+lerp(60,8,ez(v,0,3)),z:lerp(1.7,3.3,ez(v,.6,4.2))+.25*ez(v,5,7.5),r:.02,sh:1.2}),
  draw:(x,v)=>{bloodPool(x,cx+R*.1,cy+R*.55,R*.45,R*.18,.9);LV_HO.forEach(L=>larvaRear(x,L,v,{blood:.4,lv:1.1}));
    bloodRun(x,cx+R*.2,cy+R*1.1,R*2.2,seg01(v,1.5,6.5),7,3.3);
    // el líquido que rezuma (amarillento) alrededor
    x.save();x.globalAlpha=.35+.1*Math.sin(v*2);rgrad(x,cx-R*.7,cy+R*.6,R*.45,[[0,'rgba(240,210,140,.7)'],[1,'rgba(240,210,140,0)']]);x.restore()},
  post:(x,v)=>torch(x,1),look:v=>({wb:'flash',exp:1.04,focus:2.6*(1-ez(v,0,1.1))+1.2*pulseF(v,3.2,3.6)})})}
const pulseF=(v,a,b)=>Math.max(0,Math.sin(PI*seg01(v,a,b)));
// ---------- urgencias: con pinzas, una a una; luego la batea con 42 ----------
const ER_CUT=4.1,LV_ER=LV_CR.filter((L,i)=>i%3!==0);
const LX={x:WND.cx+18,y:WND.cy+30,a:-PI*.62,r:18};
let W_ER=null,W_DI=null;
function worldER(){if(W_ER)return W_ER;const [c,x]=OFF(WW,WH);x.filter='blur(6px)';x.drawImage(sheetLayer({seed:13,col:[74,128,176],stains:[[640,2480,120,7],[980,2620,70,8]]}),0,0);x.filter='none';
  drawLeg(x);woundBase(x,WND,{halo:1,depth:1,fat:1,crust:.6,slough:.9,tunnels:22,pool:.7,trails:3,iod:1});W_ER=dofWorld(c,WND.cx,WND.cy,300,900,5);return W_ER}
function worldDish(){if(W_DI)return W_DI;const [c,x]=OFF(WW,WH);const sh=sheetLayer({seed:17,col:[70,122,170]});x.filter='blur(3px)';x.drawImage(sh,0,0);x.filter='none';
  // una gasa con sangre al lado
  gauze(x,330,700,300,300,.3,{stain:1,mx:20,my:-10});kidneyDish(x,WW/2,WH/2+40,560,-.12);
  // el esparadrapo con el número escrito con rotulador
  x.save();x.translate(WW/2+250,WH/2-330);x.rotate(.16);x.fillStyle='rgba(248,246,240,.95)';x.fillRect(-120,-44,240,88);x.fillStyle='rgba(20,20,30,.92)';x.font='700 84px Hand';x.textAlign='center';x.fillText('42',0,28);x.restore();W_DI=c;return c}
const DISH=Array.from({length:34},(_,i)=>({x:WW/2+(hash(i*3.1)-.5)*700,y:WH/2+60+(hash(i*4.7)-.5)*300+((hash(i*3.1)-.5)*700)*.1,a:hash(i*5.3)*TAU,L:70+hash(i*6.1)*40,r:13+hash(i*7.7)*5,ph:hash(i*8.9)*TAU,i}));
function erShot(g,t){const t0=LT(7),u=t-t0,{cx,cy,R}=WND;
  if(u<ER_CUT){phoneShot(g,t,'er',t0,{world:worldER,rec:{sec0:47,date:D_18b,bat:.35},
    cam:v=>({x:cx+lerp(40,0,ez(v,0,4)),y:cy+lerp(-60,-20,ez(v,0,4)),z:lerp(2.3,2.75,ez(v,0,4)),r:-.05,sh:1.0}),
    draw:(x,v)=>{const pull=ez(v,1.3,2.9),out=v>2.9,lift=ez(v,2.9,4.0);
      bloodPool(x,cx+R*.05,cy+R*.55,R*(.4+.25*ez(v,2.9,3.6)),R*.18,1);LV_ER.forEach(L=>{if(Math.hypot(L.x-LX.x,L.y-LX.y)<20)return;larvaRear(x,L,v,{blood:.5,press:.3})});
      // la carne se levanta al tirar
      if(!out&&pull>0)rgrad(x,LX.x,LX.y,40+30*pull,[[0,`rgba(230,90,90,${.5*pull})`],[.6,`rgba(200,40,40,${.3*pull})`],[1,'rgba(200,40,40,0)']]);
      // la larva que sale: la cola en la pinza, la cabeza todavía dentro (o ya fuera, colgando)
      const dx=Math.cos(LX.a),dy=Math.sin(LX.a);let tip;
      if(!out){const Lv=LX.r*(1.2+5.2*pull);tip=[LX.x+dx*Lv,LX.y+dy*Lv];const pts=[];for(let i=0;i<14;i++){const f=i/13;pts.push([lerp(tip[0],LX.x,f)+Math.sin(f*PI)*8*Math.sin(v*9),lerp(tip[1],LX.y,f)])}larvaFull(x,pts,LX.r*(1-.12*pull),{blood:.9,shadow:0});
        rgrad(x,LX.x,LX.y,LX.r*1.2,[[0,'rgba(60,0,6,.9)'],[1,'rgba(60,0,6,0)']])}
      else{tip=[LX.x+dx*LX.r*7.4+lift*260,LX.y+dy*LX.r*7.4-lift*380];larvaFull(x,wrigglePts(tip[0],tip[1],LX.a+PI+.3*Math.sin(v*6),LX.r*6,v,{amp:.22,sp:8,ph:1}),LX.r*.9,{blood:1,shadow:1});
        // las gotas que salpican al salir
        const k=seg01(v,2.9,3.4);for(let i=0;i<14;i++){const a=-PI*.5+(hash(i*2.2)-.5)*2.2,d=k*(40+hash(i*3.3)*140);x.fillStyle='rgb(150,4,16)';x.beginPath();x.arc(LX.x+Math.cos(a)*d,LX.y+Math.sin(a)*d+k*k*60,3+hash(i)*5,0,TAU);x.fill()}
        bloodRun(x,LX.x+6,LX.y+10,R*1.6,seg01(v,3.0,4.1),12,9.1)}
      // la mano con guante que estira la piel y las pinzas
      finger(x,cx-R*3.2,cy+R*3.6,cx-R*1.5,cy+R*.6,58,{glove:1,blood:.4,seed:2});finger(x,cx-R*3.6,cy+R*2.6,cx-R*1.75,cy-R*.15,54,{glove:1,blood:.2,seed:5});
      const fo=v<1.0?1-ez(v,.2,1.0):0,ap=v<1.0?lerp(1,0,ez(v,0,1.0)):0,ft=[tip[0]+fo*500,tip[1]-fo*700];forceps(x,ft[0],ft[1],-PI*.32,v<1.15?1-ez(v,.85,1.15):0,1100);
      finger(x,ft[0]+780,ft[1]-560,ft[0]+520,ft[1]-360,56,{glove:1,seed:8})},
    post:(x,v)=>{x.save();x.globalCompositeOperation='screen';x.fillStyle='rgba(30,40,40,.12)';x.fillRect(0,0,W,H);x.restore()},look:v=>({wb:'fluo',exp:1.06,con:1.12})});return}
  phoneShot(g,t,'dish',t0+ER_CUT,{world:worldDish,rec:{sec0:47+ER_CUT+1.3,date:D_18b,bat:.35},
    cam:v=>({x:WW/2+lerp(-40,30,ez(v,0,3)),y:WH/2+lerp(40,-30,ez(v,0,3)),z:lerp(1.18,1.42,ez(v,0,3.1)),r:.06,sh:1}),
    draw:(x,v)=>{// el líquido con sangre en el fondo de la batea
      x.save();smoothPath(x,beanPts(WW/2,WH/2+40,560,-.12,.86));x.clip();bloodPool(x,WW/2+60,WH/2+150,520,150,.92);bloodPool(x,WW/2-260,WH/2+90,200,70,.8);
      DISH.forEach(d=>{const k=d.i<3?ez(v,.4+d.i*.2,.8+d.i*.2):1;if(k<=0)return;larvaFull(x,wrigglePts(d.x,d.y-(1-k)*300,d.a+.4*Math.sin(v*1.3+d.ph),d.L,v+d.ph,{amp:.24,sp:5+d.ph,ph:d.ph,curl:(hash(d.i)-.5)*2}),d.r,{blood:.5+.4*hash(d.i),shadow:1})});x.restore();
      if(v<1.1){const k=ez(v,0,.5)*(1-ez(v,.7,1.1));forceps(x,WW/2+60+(1-k)*400,WH/2-120-(1-k)*500,-PI*.3,v>.45?ez(v,.45,.6):0,1100)}},
    look:v=>({wb:'fluo',exp:1.04,con:1.12})})}
// ---------- la venda (hoy): la levanta; debajo, huevos en el borde y larvas nuevas ----------
const WHE={cx:800,cy:1700,R:118,q:1.2,seed:23.3};
const EGGS=[[WHE.cx-WHE.R*1.02,WHE.cy-WHE.R*.5,-.5,4,7],[WHE.cx+WHE.R*.55,WHE.cy-WHE.R*1.1,.3,3,8],[WHE.cx+WHE.R*.95,WHE.cy+WHE.R*.4,1.4,4,6],[WHE.cx-WHE.R*.6,WHE.cy+WHE.R*1.05,2.6,3,7]];
const LV_NEW=larvaeIn(WHE,40,6.5,31,{pow:.6,gap:.6,spread:.85,tl0:.2,tl1:.6});
const CRAWL=Array.from({length:14},(_,i)=>({a:hash(i*3.9)*TAU,d:.2+.6*hash(i*2.7),ang:hash(i*5.1)*TAU,ph:hash(i*6.3)*TAU,i}));
let W_HE=null;
function worldHeal(){if(W_HE)return W_HE;const [c,x]=OFF(WW,WH);x.filter='blur(6px)';x.drawImage(sheetLayer({seed:29,weave:1,col:[210,214,222],stains:[[640,2500,110,9],[360,2660,70,10],[1100,2700,50,11]]}),0,0);x.filter='none';
  drawLeg(x);woundBase(x,WHE,{halo:.7,depth:.35,fat:.4,crust:.6,slough:.5,tunnels:6,pool:.4,trails:3,gran:1});
  EGGS.forEach(e=>eggCluster(x,e[0],e[1],e[2],e[3]-1,e[4]-2,30,{hatch:.35,seed:e[0]}));W_HE=dofWorld(c,WHE.cx,WHE.cy,240,820,5);return W_HE}
function newLarvae(x,v){const {cx,cy,R,q}=WHE;LV_NEW.forEach(L=>larvaRear(x,L,v,{blood:.3,lv:2.2}));
  CRAWL.forEach(c=>{const px=cx+Math.cos(c.a)*R*c.d+Math.cos(c.ang)*v*6,py=cy+Math.sin(c.a)*R*q*c.d+Math.sin(c.ang)*v*6;larvaFull(x,wrigglePts(px,py,c.ang+.5*Math.sin(v*2+c.ph),40,v+c.ph,{amp:.3,sp:7,ph:c.ph,n:10}),6.5,{blood:.3,shadow:1,gut:.25})})}
const BAND={peel:[.45,2.5]};
function bandShot(g,t){const t0=LT(12),{cx,cy,R}=WHE;phoneShot(g,t,'band',t0,{world:worldHeal,rec:{sec0:6,date:D_12,bat:.88},
  cam:v=>({x:cx+lerp(60,0,ez(v,0,4.5)),y:cy+lerp(40,0,ez(v,0,4.5)),z:lerp(1.55,2.1,ez(v,1.8,4.6)),r:-.02,sh:.9}),
  draw:(x,v)=>{newLarvae(x,v);const p=ez(v,BAND.peel[0],BAND.peel[1]),gw=360,gh=400,top=cy-gh/2-10;
    // la gasa gira hacia arriba sobre su borde de arriba (el esparadrapo de arriba hace de bisagra)
    const th=p*PI*.92,c=Math.cos(th),sc=1+.35*Math.sin(th),hgt=gh*c*sc;
    if(p<.999){x.save();x.translate(cx,top);x.scale(sc,1);if(c>=0){gauze(x,0,hgt/2,gw,Math.max(2,hgt),0,{stain:.25+.25*p,mx:10,my:0,sx:10+40*p,sy:16+60*p,sa:.3+.2*p});tape(x,0,hgt-12*c,gw+120,60*c,0)}
      else{gauze(x,0,hgt/2,gw,Math.max(2,-hgt),PI,{stain:1,mx:-10,my:10,back:1,sx:30,sy:40,sa:.45});for(let i=0;i<6;i++)larvaFull(x,wrigglePts((hash(i*3.3)-.5)*gw*.5,hgt*(.3+.5*hash(i*4.4)),hash(i)*TAU,22,v+i,{amp:.3,sp:7,n:9}),4.2,{blood:.5,shadow:0});tape(x,0,hgt+12,gw+120,60,0)}
      x.restore()}
    tape(x,cx,top,gw+120,60,0);
    // los dedos que tiran del borde de abajo
    if(p<.999&&v<BAND.peel[1]+.2){const ey=top+hgt;finger(x,cx+720,ey+620,cx+80,ey+(c>=0?-8:8),58,{sx:20,sy:26});finger(x,cx+660,ey+760,cx-20,ey+(c>=0?14:-14)+30,56,{sx:20,sy:26})}},
  look:v=>({wb:'day',exp:1.06,noise:.08})})}
// ---------- la última: más cerca; una mosca se posa en el objetivo; el móvil se cae ----------
const LASTT={land:4.4,drop:6.0,black:6.55,title:7.2};
function flyOnLens(x,v,k){if(k<=0)return;const cx=lerp(W*1.3,W*.66,ez(k,0,1)),cy=lerp(-H*.25,H*.3,ez(k,0,1)),s=lerp(1700,1300,ez(k,0,1)),al=clamp(k*3);
  x.save();x.globalAlpha=al;x.filter='blur(26px)';x.fillStyle='rgb(8,10,12)';x.beginPath();x.ellipse(cx,cy,s*.2,s*.36,.35,0,TAU);x.fill();x.restore();
  x.save();x.globalAlpha=al*.85;x.filter='blur(18px)';x.translate(cx,cy);x.rotate(.35+.03*Math.sin(v*3));
  x.fillStyle='rgba(30,120,110,.55)';x.beginPath();x.ellipse(-s*.04,-s*.12,s*.1,s*.16,0,0,TAU);x.fill();x.fillStyle='rgba(20,60,110,.6)';x.beginPath();x.ellipse(s*.02,s*.12,s*.12,s*.18,0,0,TAU);x.fill();
  [-1,1].forEach(sd=>{x.fillStyle='rgba(170,50,20,.85)';x.beginPath();x.ellipse(sd*s*.09,-s*.3,s*.08,s*.09,0,0,TAU);x.fill()});x.fillStyle='rgba(230,140,50,.7)';x.beginPath();x.ellipse(0,-s*.33,s*.05,s*.05,0,0,TAU);x.fill();x.restore();
  x.save();x.globalAlpha=al*.95;x.filter='blur(7px)';x.strokeStyle='rgb(6,6,8)';x.lineCap='round';x.translate(cx,cy);x.rotate(.35);
  [[-1,-.15],[-1,.05],[-1,.25],[1,-.15],[1,.05],[1,.25]].forEach(([sd,yy],i)=>{const a=sd*(PI*.5+yy*1.4)+.04*Math.sin(v*5+i),k1=[sd*s*.14,yy*s*.4],k2=[k1[0]+Math.cos(a)*s*.25,k1[1]+Math.sin(a)*s*.12+yy*s*.2],k3=[k2[0]+Math.cos(a+sd*.6)*s*.22,k2[1]+s*.16*(yy+.1)];
    x.lineWidth=s*.03;x.beginPath();x.moveTo(...k1);x.lineTo(...k2);x.stroke();x.lineWidth=s*.02;x.beginPath();x.moveTo(...k2);x.lineTo(...k3);x.stroke();x.fillStyle='rgb(4,4,6)';x.beginPath();x.arc(k3[0],k3[1],s*.018,0,TAU);x.fill()});x.restore()}
function lastShot(g,t){const t0=LT(13),u=t-t0,{cx,cy,R}=WHE;if(u>=LASTT.title){titleCard(g,t,u-LASTT.title);return}if(u>=LASTT.black){brokenV(g,t,(u-LASTT.black)/.6);return}
  phoneShot(g,t,'last',t0,{world:worldHeal,rec:{sec0:11,date:D_12,bat:.87},free:u>LASTT.drop,
    cam:v=>{const d=ez(v,LASTT.drop,LASTT.black);return {x:cx+lerp(0,-12,ez(v,0,4))+d*900,y:cy+lerp(0,10,ez(v,0,4))+d*1600,z:lerp(2.1,3.1,ez(v,0,4.4))*(1-.55*d),r:-.02+d*2.4,sh:1+3*d}},
    draw:(x,v)=>{newLarvae(x,v);bloodRun(x,cx+R*.3,cy+R*1.1,R*1.6,seg01(v,1,5),8,12.1)},
    post:(x,v)=>{flyOnLens(x,v,seg01(v,LASTT.land,LASTT.land+.35));if(v>LASTT.drop){x.save();x.globalAlpha=.6*ez(v,LASTT.drop,LASTT.black);x.filter='blur(20px)';x.drawImage(x.canvas,0,0);x.restore()}},
    look:v=>({wb:'day',exp:1.06-.4*ez(v,LASTT.drop,LASTT.black),noise:.08,focus:v>LASTT.land?2.2:0})})}

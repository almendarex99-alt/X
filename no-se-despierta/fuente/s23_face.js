// ================== EL FINAL: la cara baja del revés delante del objetivo, abre los ojos, la boca, lame la lente y la tapa un ala ==================
// la cara de cerca, derecha (y hacia abajo); unidad = media anchura de la cabeza. o: {eyes 0..1, mouth 0..1, bl 0..1 la sangre que corre}
function bigFace(g,o,c){g.lineCap='round';g.lineJoin='round';const P=(x,y)=>[x,y];
  // el cuerpo colgado y las alas envueltas (por debajo de la barbilla: en pantalla queda arriba)
  let gr=g.createLinearGradient(0,.8,0,4);gr.addColorStop(0,c(.34));gr.addColorStop(1,c(.1));g.fillStyle=gr;g.beginPath();g.moveTo(-.75,.8);g.bezierCurveTo(-1.1,1.8,-1.4,2.8,-1.5,4.4);g.lineTo(1.5,4.4);g.bezierCurveTo(1.4,2.8,1.1,1.8,.75,.8);g.closePath();g.fill();
  g.strokeStyle=c(.16,.7);g.lineWidth=.012;for(let i=0;i<40;i++){const x=(hash(i*2.1)-.5)*2.2,y=1+hash(i*3.3)*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+(hash(i)-.5)*.06,y+.12);g.stroke()}
  [-1,1].forEach(sd=>{gr=g.createLinearGradient(sd*.9,1,sd*1.9,3);gr.addColorStop(0,c(.2));gr.addColorStop(1,c(.07));g.fillStyle=gr;g.beginPath();g.moveTo(sd*.85,.75);g.bezierCurveTo(sd*1.5,1.1,sd*1.95,2.2,sd*2.1,4.4);g.lineTo(sd*1.25,4.4);g.bezierCurveTo(sd*1.2,2.6,sd*1.05,1.6,sd*.7,.95);g.closePath();g.fill();
    g.strokeStyle=c(.42,.75);g.lineWidth=.03;[[.9,.8,1.75,4.4],[.95,.9,1.5,4.4],[1.0,1.0,1.3,4.4]].forEach(([a,b,cx,d])=>{g.beginPath();g.moveTo(sd*a,b);g.quadraticCurveTo(sd*(cx+.15),(b+d)/2,sd*cx,d);g.stroke()});
    g.strokeStyle=c(.04,.6);g.lineWidth=.014;for(let i=0;i<5;i++){g.beginPath();g.moveTo(sd*(1.0+i*.15),1.1+i*.2);g.quadraticCurveTo(sd*(1.25+i*.12),2.2,sd*(1.3+i*.14),3.5);g.stroke()}});
  // las orejas
  g.save();g.translate(0,.22);[-1,1].forEach(sd=>{const ear=()=>{g.beginPath();g.moveTo(sd*.26,-.8);g.bezierCurveTo(sd*.42,-1.22,sd*.92,-1.55,sd*1.42,-1.66);g.bezierCurveTo(sd*1.4,-1.12,sd*1.27,-.6,sd*.97,-.22);g.closePath()};
    gr=g.createLinearGradient(sd*.5,-.5,sd*1.4,-1.6);gr.addColorStop(0,c(.46));gr.addColorStop(1,c(.26));g.fillStyle=gr;ear();g.fill();
    g.save();ear();g.clip();gr=g.createLinearGradient(sd*.5,-.6,sd*1.2,-1.4);gr.addColorStop(0,c(.04));gr.addColorStop(1,c(.13));g.fillStyle=gr;g.beginPath();g.moveTo(sd*.42,-.78);g.bezierCurveTo(sd*.58,-1.12,sd*.98,-1.4,sd*1.3,-1.5);g.bezierCurveTo(sd*1.27,-1.08,sd*1.14,-.66,sd*.9,-.36);g.closePath();g.fill();
      g.strokeStyle=c(.3,.45);g.lineWidth=.018;for(let i=0;i<6;i++){const k=(i+.7)/6.5,a=[sd*lerp(.55,1.22,k),lerp(-.72,-1.42,k)],b=[sd*lerp(.92,1.3,k),lerp(-.42,-1.3,k)];g.beginPath();g.moveTo(a[0],a[1]);g.quadraticCurveTo((a[0]+b[0])/2+sd*.05,(a[1]+b[1])/2+.07,b[0],b[1]);g.stroke()}
      g.strokeStyle=c(.12,.6);g.lineWidth=.012;for(let i=0;i<5;i++){const y0=-.5-i*.22;g.beginPath();g.moveTo(sd*(1.0+i*.07),y0);g.quadraticCurveTo(sd*(1.15+i*.05),y0-.12,sd*(1.25+i*.04),y0-.08);g.stroke()}
      g.restore();g.strokeStyle=c(.6,.35);g.lineWidth=.02;ear();g.stroke();
    g.fillStyle=c(.4);g.beginPath();g.moveTo(sd*.5,-.62);g.quadraticCurveTo(sd*.56,-.9,sd*.66,-.98);g.quadraticCurveTo(sd*.7,-.78,sd*.66,-.6);g.closePath();g.fill()});g.restore();
  // la cabeza
  const head=()=>{g.beginPath();g.moveTo(0,-.72);g.bezierCurveTo(.7,-.75,1.08,-.45,1.04,-.1);g.bezierCurveTo(1.0,.35,.75,.7,.42,.9);g.quadraticCurveTo(.2,1.04,0,1.05);g.quadraticCurveTo(-.2,1.04,-.42,.9);g.bezierCurveTo(-.75,.7,-1.0,.35,-1.04,-.1);g.bezierCurveTo(-1.08,-.45,-.7,-.75,0,-.72);g.closePath()};
  gr=g.createRadialGradient(0,.15,.05,0,.05,1.15);gr.addColorStop(0,c(.58));gr.addColorStop(.45,c(.38));gr.addColorStop(.8,c(.2));gr.addColorStop(1,c(.09));g.fillStyle=gr;head();g.fill();
  g.save();head();g.clip();
  g.lineWidth=.009;for(let i=0;i<300;i++){const a=hash(i*1.7)*7,r=.72+hash(i*2.9)*.34,x=Math.cos(a)*r,y=Math.sin(a)*r,an=a+(hash(i*4.1)-.5)*1.2,l=.035+.07*hash(i*5.3);g.strokeStyle=c(hash(i*6.1)>.55?.55:.1,.35);g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(an)*l,y+Math.sin(an)*l);g.stroke()}
  g.fillStyle=c(.16,.3);for(let i=0;i<300;i++){const a=hash(i*1.3+.2)*7,r=Math.sqrt(hash(i*2.7+.5))*.95;g.beginPath();g.arc(Math.cos(a)*r,Math.sin(a)*r,.004+.005*hash(i),0,7);g.fill()}
  // la frente: el surco del medio y las arrugas
  g.strokeStyle=c(.14,.75);g.lineWidth=.03;g.beginPath();g.moveTo(0,-.62);g.quadraticCurveTo(.02,-.42,0,-.26);g.stroke();
  g.strokeStyle=c(.2,.55);g.lineWidth=.016;for(let i=0;i<4;i++){const y=-.6+i*.075;g.beginPath();g.moveTo(-.55+i*.04,y+.05);g.quadraticCurveTo(-.2,y-.04,-.03,y+.04);g.moveTo(.55-i*.04,y+.05);g.quadraticCurveTo(.2,y-.04,.03,y+.04);g.stroke()}
  // las cuencas hundidas, el hueso de la ceja en V, los ojos almendrados
  [-1,1].forEach(sd=>{const ex=sd*.42,ey=-.08;gr=g.createRadialGradient(ex,ey,.04,ex,ey,.34);gr.addColorStop(0,c(.03,.97));gr.addColorStop(.55,c(.08,.75));gr.addColorStop(1,c(.2,0));g.fillStyle=gr;g.beginPath();g.ellipse(ex,ey,.34,.27,sd*.3,0,7);g.fill();
    g.fillStyle=c(.6,.75);g.beginPath();g.moveTo(sd*.07,-.17);g.quadraticCurveTo(sd*.38,-.46,sd*.82,-.38);g.quadraticCurveTo(sd*.42,-.36,sd*.1,-.12);g.closePath();g.fill();
    g.strokeStyle=c(.05,.92);g.lineWidth=.045;g.beginPath();g.moveTo(sd*.1,-.12);g.quadraticCurveTo(sd*.4,-.32,sd*.76,-.3);g.stroke();
    const e=o.eyes||0,al=(ry)=>{g.beginPath();g.moveTo(ex-sd*.17,ey+.035);g.quadraticCurveTo(ex,ey-ry*1.3,ex+sd*.17,ey-.035);g.quadraticCurveTo(ex,ey+ry*1.15,ex-sd*.17,ey+.035);g.closePath()};
    g.fillStyle=c(.24);al(.11);g.fill();if(e>0){g.fillStyle='rgb(252,252,252)';al(.1*e);g.fill()}g.strokeStyle=c(.04,.95);g.lineWidth=.024;al(.11*Math.max(e,.12));g.stroke();
    g.strokeStyle=c(.18,.6);g.lineWidth=.012;for(let i=0;i<3;i++){g.beginPath();g.moveTo(ex+sd*(.16+i*.04),ey-.02+i*.05);g.quadraticCurveTo(ex+sd*(.22+i*.05),ey+.08+i*.04,ex+sd*(.12+i*.05),ey+.16+i*.04);g.stroke()}});
  g.strokeStyle=c(.12,.7);g.lineWidth=.018;for(let i=0;i<4;i++){const y=-.06+i*.055;g.beginPath();g.moveTo(-.16+i*.02,y);g.quadraticCurveTo(0,y+.05,.16-i*.02,y);g.stroke()}
  // el hocico: más claro, con los pliegues hacia las mejillas
  gr=g.createRadialGradient(0,.3,.05,0,.3,.6);gr.addColorStop(0,c(.78,.9));gr.addColorStop(1,c(.5,0));g.fillStyle=gr;g.beginPath();g.ellipse(0,.3,.6,.5,0,0,7);g.fill();
  g.strokeStyle=c(.18,.7);g.lineWidth=.018;[-1,1].forEach(sd=>{for(let i=0;i<4;i++){g.beginPath();g.moveTo(sd*(.2+i*.05),.05+i*.05);g.quadraticCurveTo(sd*(.45+i*.07),.2+i*.06,sd*(.5+i*.06),.45+i*.05);g.stroke()}});
  g.strokeStyle=c(.1,.75);g.lineWidth=.02;[-1,1].forEach(sd=>{for(let i=0;i<3;i++){g.beginPath();g.moveTo(sd*(.1+i*.03),.02-i*.05);g.quadraticCurveTo(sd*(.2+i*.05),.1-i*.04,sd*(.3+i*.06),.06-i*.07);g.stroke()}});
  // la nariz en herradura, húmeda; los agujeros
  g.fillStyle=c(.36);g.beginPath();g.ellipse(0,.2,.19,.14,0,0,7);g.fill();g.strokeStyle=c(.6);g.lineWidth=.035;g.beginPath();g.arc(0,.17,.16,.15*Math.PI,.85*Math.PI);g.stroke();
  g.fillStyle=c(.5);g.beginPath();g.ellipse(0,.16,.12,.09,0,0,7);g.fill();
  g.fillStyle='rgb(6,6,6)';[-1,1].forEach(sd=>{g.beginPath();g.ellipse(sd*.055,.17,.034,.05,sd*.5,0,7);g.fill()});
  g.fillStyle='rgba(255,255,255,.6)';[-1,1].forEach(sd=>{g.beginPath();g.ellipse(sd*.08,.12,.018,.009,sd*.4,0,7);g.fill()});
  g.strokeStyle=c(.15,.8);g.lineWidth=.02;g.beginPath();g.moveTo(0,.24);g.lineTo(0,.42);g.stroke();
  // la boca: el labio de arriba recogido, encías, los incisivos como cuchillas, los colmillos
  const m=o.mouth||0,my=.47,mh=.06+.34*m;
  g.fillStyle='rgb(5,5,5)';g.beginPath();g.moveTo(-.46,my+.02);g.bezierCurveTo(-.3,my-.06,.3,my-.06,.46,my+.02);g.bezierCurveTo(.32,my+mh*.9,.15,my+mh,0,my+mh);g.bezierCurveTo(-.15,my+mh,-.32,my+mh*.9,-.46,my+.02);g.fill();
  if(m>.3){g.fillStyle=c(.4,clamp((m-.3)*2));g.beginPath();g.ellipse(0,my+mh*.78,.2,.07*m,0,0,7);g.fill()}
  g.fillStyle=c(.3);g.beginPath();g.moveTo(-.4,my-.01);g.bezierCurveTo(-.25,my-.07,.25,my-.07,.4,my-.01);g.lineTo(.36,my+.03);g.bezierCurveTo(.2,my-.01,-.2,my-.01,-.36,my+.03);g.closePath();g.fill();
  const tooth=(x0,x1,tx,ty)=>{gr=g.createLinearGradient(0,my,0,ty);gr.addColorStop(0,c(.92));gr.addColorStop(1,c(1.2));g.fillStyle=gr;g.beginPath();g.moveTo(x0,my-.01);g.quadraticCurveTo((x0+tx)/2-.01,(my+ty)/2,tx,ty);g.quadraticCurveTo((x1+tx)/2+.01,(my+ty)/2,x1,my-.01);g.closePath();g.fill();g.strokeStyle=c(.15,.7);g.lineWidth=.008;g.stroke()};
  const tl=.12+.22*m;tooth(-.15,-.02,-.06,my+tl);tooth(.02,.15,.06,my+tl);tooth(-.31,-.23,-.26,my+tl*.85);tooth(.23,.31,.26,my+tl*.85);
  g.fillStyle=c(.85);[-.36,-.19,.19,.36].forEach(x=>{g.beginPath();g.moveTo(x-.025,my+mh*.92);g.lineTo(x,my+mh*.92-.07*m);g.lineTo(x+.025,my+mh*.92);g.closePath();g.fill()});
  g.strokeStyle=c(.85,.6);g.lineWidth=.016;g.beginPath();g.moveTo(-.42,my);g.bezierCurveTo(-.25,my-.08,.25,my-.08,.42,my);g.stroke();
  // el labio de abajo partido en V
  g.fillStyle=c(.46);g.beginPath();g.moveTo(-.3,my+mh+.01);g.quadraticCurveTo(0,my+mh+.16,.3,my+mh+.01);g.quadraticCurveTo(0,my+mh+.06,-.3,my+mh+.01);g.fill();g.fillStyle='rgb(6,6,6)';g.beginPath();g.moveTo(-.05,my+mh+.03);g.lineTo(0,my+mh+.13);g.lineTo(.05,my+mh+.03);g.closePath();g.fill();
  // la sangre: en los labios y los dientes; y la que corre (del revés: hacia la frente)
  const bl=o.bl||0;g.fillStyle='rgba(10,9,9,.88)';g.beginPath();g.ellipse(-.12,my+.03,.2,.05,.1,0,7);g.ellipse(.2,my+.02,.14,.04,-.1,0,7);g.fill();g.fillStyle='rgba(10,9,9,.8)';g.beginPath();g.ellipse(.06,my+tl*.7,.03,.06,0,0,7);g.fill();
  [[-.08,0,1.1],[.05,.12,1.35],[.17,.25,.9],[-.22,.18,.8],[.3,.4,.6]].forEach(([x,d0,len])=>{const e=clamp(bl*1.4-d0)*len;if(e<=0)return;const y1=my-.02-e;g.strokeStyle='rgba(10,9,9,.9)';g.lineWidth=.045;g.beginPath();g.moveTo(x,my);g.bezierCurveTo(x+.03,my-e*.3,x-.03,my-e*.7,x+.01,y1);g.stroke();g.fillStyle='rgba(10,9,9,.92)';g.beginPath();g.ellipse(x+.01,y1,.032,.045,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(x+.0,y1+.01,.01,0,7);g.fill()});
  g.restore()}
function faceDraw(g,K,f){const W=g.canvas.width,H=g.canvas.height,k=f.k;if(!(k>0))return;const t=f.t||0;
  const L=.95,c=(q,a=1)=>{const v=clamp(q*L*255,0,255)|0;return a<1?`rgba(${v},${v},${v},${a})`:`rgb(${v},${v},${v})`};
  const U=W*.31*(1+.012*Math.sin(t*2.4)),lkp=(f.lick>0&&f.lick<1)?Math.sin(f.lick*Math.PI):0,cx=W*.5+Math.sin(t*1.1)*16-(1-k)*W*.18,cy=lerp(-H*.4,H*.5,ez(k,0,1))+(window.FACE_DY||0)+Math.sin(t*1.7)*8-lkp*50;
  g.save();g.filter='blur(1.8px)';g.translate(cx,cy);g.rotate(Math.PI+.05*Math.sin(t*.9)+(1-k)*.25);g.scale(U*(1+lkp*.08),U*(1+lkp*.08));
  bigFace(g,{eyes:f.eyes,mouth:f.mouth,bl:clamp((t-6.0)/1.3)},c);g.restore();
  // los ojos: el infrarrojo los quema
  const rot=Math.PI+.05*Math.sin(t*.9)+(1-k)*.25,ep=sd=>{const x=sd*.42,y=-.08;return [cx+U*(x*Math.cos(rot)-y*Math.sin(rot)),cy+U*(x*Math.sin(rot)+y*Math.cos(rot))]};
  if(f.eyes>0){g.save();g.filter='none';[-1,1].forEach(sd=>{const [x,y]=ep(sd);glowAt(g,x,y,170,[255,255,255],.9*f.eyes);glowAt(g,x,y,55,[255,255,255],.95*f.eyes)});g.restore()}
  g.save();
  // la lengua: sale hacia el cristal, lo lame y vuelve
  const mp=[cx-U*.47*Math.sin(rot)*-1,cy+U*.47*Math.cos(rot)];const lk=f.lick;
  if(lk>0&&lk<1){const p=Math.sin(lk*Math.PI),an=lerp(-.7,.7,lk),len=H*.62*p,w=W*.75*(.35+.65*p);g.filter='blur(15px)';g.translate(mp[0],mp[1]);g.rotate(an);
    let tg=g.createLinearGradient(0,0,0,len);tg.addColorStop(0,c(.45));tg.addColorStop(.55,c(.8));tg.addColorStop(1,c(.68));g.fillStyle=tg;g.beginPath();g.moveTo(-w*.3,0);g.bezierCurveTo(-w*.62,len*.45,-w*.5,len*.95,0,len);g.bezierCurveTo(w*.5,len*.95,w*.62,len*.45,w*.3,0);g.closePath();g.fill();
    g.strokeStyle=c(.25,.8);g.lineWidth=22;g.beginPath();g.moveTo(0,len*.08);g.lineTo(0,len*.88);g.stroke();g.fillStyle='rgba(255,255,255,.45)';for(let i=0;i<6;i++){g.beginPath();g.ellipse((hash(i*3.1)-.5)*w*.6,len*(.3+.6*hash(i*1.7)),26,12,0,0,7);g.fill()}
    g.setTransform(1,0,0,1,0,0)}
  // lo que deja en la lente: babas y sangre
  const sm=ez(lk||0,.4,.75);if(sm>0){g.filter='blur(9px)';g.globalAlpha=sm;g.translate(mp[0],mp[1]);
    for(let i=0;i<4;i++){g.save();g.rotate(lerp(-.45,.55,i/3));g.fillStyle=i%2?'rgba(12,10,10,.6)':'rgba(40,38,38,.4)';g.beginPath();g.ellipse(0,H*.38,W*.11,H*.37,0,0,7);g.fill();g.restore()}
    g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=8;for(let i=0;i<5;i++){g.beginPath();g.moveTo(-90+i*45,H*.1+i*50);g.quadraticCurveTo(60+i*35,H*.42,-30+i*55,H*.72);g.stroke()}
    g.setTransform(1,0,0,1,0,0);g.globalAlpha=1}
  // el ala: entra desde la esquina de arriba a la izquierda y tapa el objetivo
  const wg=f.wing;if(wg>0){const e=ez(wg,0,1),R=lerp(0,H*1.6,e);g.filter='blur(4px)';g.translate(-60,-60);g.fillStyle='rgb(7,7,7)';g.beginPath();g.moveTo(0,0);
    const n=6;for(let i=0;i<=n;i++){const a=lerp(-.15,Math.PI/2+.15,i/n),r=R*(i%2?.86:1.0);i?g.quadraticCurveTo(Math.cos(a-.13)*R*.78,Math.sin(a-.13)*R*.78,Math.cos(a)*r,Math.sin(a)*r):g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath();g.fill();
    g.strokeStyle='rgba(66,64,62,.85)';g.lineWidth=14;for(let i=0;i<=n;i+=2){const a=lerp(-.15,Math.PI/2+.15,i/n);g.beginPath();g.moveTo(0,0);g.lineTo(Math.cos(a)*R*.97,Math.sin(a)*R*.97);g.stroke()}
    g.setTransform(1,0,0,1,0,0);if(wg>.8){g.filter='none';g.fillStyle=`rgba(0,0,0,${(wg-.8)/.2})`;g.fillRect(0,0,W,H)}}
  g.filter='none';g.restore()}

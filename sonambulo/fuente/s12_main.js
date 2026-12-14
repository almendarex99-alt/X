// ================== PLANOS ==================
const mixAt=(list,u)=>{// [[u0,valor],...] con transiciones suaves entre valores (números o puntos)
  if(u<=list[0][0])return list[0][1];for(let i=0;i<list.length-1;i++){const [a,va]=list[i],[b,vb]=list[i+1];if(u<b){const k=ease((u-a)/(b-a));return typeof va==='number'?lerp(va,vb,k):vM(va,vb,k)}}return list[list.length-1][1]};
// el dormitorio a las 04:40 (gancho y líneas 12-13): misma grabación, distintos zooms
function n3bShot(g,t,u,mode){const bs0=bState('n3b',u);const JS=skJoints(bs0.sleeper,MANC),JO=bs0.other?skJoints(bs0.other,MANM):null;const hS=JS.head,hO=JO?JO.head:[.85,1.6,3.5],mid=[.3,1.0,2.5];
  let zoom,at;
  if(mode==='hook'){zoom=mixAt([[0,1.25],[2.6,1.3],[2.95,2.5],[3.85,2.5],[4.2,2.0],[5.6,2.0],[6.2,2.3]],u);
    at=mixAt([[0,mid],[2.6,mid],[2.95,hS],[3.85,hS],[4.2,hO],[5.6,hO],[6.2,vM(hS,hO,.5)]],u)}
  else{zoom=mixAt([[0,1],[2.1,1.1],[2.5,2.2],[4.7,2.2],[5.0,2.0],[5.9,2.0],[6.4,2.5],[6.85,2.5],[7.15,3.1]],u);
    at=mixAt([[0,mid],[2.1,mid],[2.5,hO],[4.7,hO],[5.9,hO],[6.4,vM(hS,hO,.5)],[6.85,vM(hS,hO,.5)],[7.15,hO]],u)}
  cam2Shot(g,t,'n3b',u,{zoom,at})}
const SC={
  hook:(g,t)=>{const u=t-LT(0);if(u<HK_J){n3bShot(g,t,u,'hook');return}const u2=u-HK_J+HK_TO;if(u2>=B3_CUT){lostSignal(g,t,2);return}n3bShot(g,t,u2,'tape')},
  news:(g,t)=>clip87Shot(g,t),
  court:(g,t)=>courtShot(g,t),
  photos:(g,t)=>polaShot(g,t),
  cams:(g,t)=>{if(t<T_SET1){cam2Shot(g,t,'set2',t-LT(4),{zoom:lerp(1.1,1.35,ez(t,LT(4),T_SET1)),at:[.7,1.4,1.3]});return}
    if(t<T_N1){cam1Shot(g,t,'set1',t-T_SET1,{zoom:1.25,at:[.05,1.3,1.7]});return}
    cam2Shot(g,t,'n1',t-T_N1,{zoom:lerp(1,1.7,ez(t,WT(4,4.6),WT(4,5.7))),at:'sleeper'})},
  out:(g,t)=>{if(t<T_N1H){cam2Shot(g,t,'n1',t-T_N1,{zoom:lerp(1.7,3.0,ez(t,LT(5)-.1,LT(5)+.45)),at:'sleeper'});return}
    const u=t-T_N1H;cam1Shot(g,t,'n1h',u,{zoom:mixAt([[0,2.1],[.9,2.1],[2.0,1.4]],u),at:[.12,1.1,3.35]})},
  back:(g,t)=>{const u=t-LT(6);cam1Shot(g,t,'n1b',u,{zoom:mixAt([[0,1.9],[1.3,1.9],[1.6,2.6],[2.75,2.6],[3.05,2.4],[3.95,2.4],[4.6,1.4]],u),at:u<1.45?[.05,1.0,3.6]:u<2.9?'feet':'head'})},
  lock:(g,t)=>{const u=t-LT(7);cam1Shot(g,t,'lock',u,{zoom:mixAt([[0,2.0],[3.1,2.0],[3.45,2.7],[4.6,2.7],[5.2,2.1]],u),at:mixAt([[0,[.22,1.15,3.3]],[1.3,[.25,.95,3.05]],[2.8,[.25,.95,3.05]],[3.3,[.32,1.0,3.62]],[4.6,[.32,1.0,3.62]],[5.2,[.2,1.1,3.4]]],u)})},
  door:(g,t)=>{const u=t-LT(8);cam1Shot(g,t,'n2',u,{zoom:mixAt([[0,1.2],[1.5,1.6],[1.9,2.3],[2.7,2.3],[3.2,2.0]],u),at:mixAt([[0,[.1,1.1,2.6]],[1.6,[.18,1.2,3.4]]],u)})},
  slept:(g,t)=>{const u=t-LT(9);cam2Shot(g,t,'n3s',u,{zoom:lerp(1,1.6,ez(t,LT(9)+.4,LT(9)+1.4)),at:'sleeper'})},
  bell:(g,t)=>{const u=t-LT(10);cam1Shot(g,t,'n3h',u,{zoom:mixAt([[0,1.0],[1.2,1.5],[1.45,2.8],[2.55,2.8],[2.75,3.4],[4.15,3.4],[4.45,1.8]],u),
    at:mixAt([[0,[.05,1.0,3.5]],[1.2,[.05,1.0,3.5]],[1.45,[.33,.98,3.62]],[2.55,[.33,.98,3.62]],[2.75,[.38,1.2,3.64]],[4.15,[.38,1.2,3.64]],[4.45,[.05,1.0,3.6]]],u)})},
  enter:(g,t)=>{if(t<T_MD){const u=t-LT(10);cam1Shot(g,t,'n3h',u,{zoom:mixAt([[5.36,1.8],[6.1,2.2],[6.5,2.5],[7.3,2.5]],u),at:u<6.4?'head':'feet'});return}
    const u=t-T_MD;cam1Shot(g,t,'md',u,{zoom:mixAt([[0,2.0],[.6,2.4],[1.2,2.7]],u),at:mixAt([[0,[.25,.85,2.9]],[.9,[.25,1.25,2.9]]],u)})},
  watch:(g,t)=>n3bShot(g,t,U3B(t),'tape'),
  lean:(g,t)=>{const u=U3B(t);if(u<B3_CUT){n3bShot(g,t,u,'tape');return}lostSignal(g,t,2)},
  morning:(g,t)=>{const u=t-LT(14);cam2Shot(g,t,'mw',u,{zoom:u<W_JUMP?mixAt([[0,1.3],[1.2,1.5]],u):mixAt([[W_JUMP,1.45],[2.2,1.6],[3.8,1.95]],u),at:u<W_JUMP?'sleeper':'body'})},
  end:(g,t)=>{if(t<T_MF){const u=t-LT(15);cam1Shot(g,t,'mp',u,{zoom:mixAt([[0,2.3],[.5,2.3],[1.9,1.35]],u),at:mixAt([[0,[.1,0,3.15]],[.5,[.12,0,3.0]],[1.9,[.25,.45,2.3]]],u)});return}
    const u=t-T_MF;if(u>=F_STATIC){lostSignal(g,t,2);return}
    cam2Shot(g,t,'mf',u,{zoom:mixAt([[0,1.7],[1.0,1.75],[1.4,1.0],[1.6,1.0],[2.1,1.3],[2.85,1.55]],u),at:mixAt([[0,[-.25,.95,1.0]],[1.0,[-.25,.95,1.0]],[1.4,[-.25,.8,2.3]],[1.6,[-.25,.8,2.3]],[2.1,[.3,.95,2.8]],[2.85,[.55,1.05,3.1]]],u)})}};
window.COVER_AT=LT(12)+7.22;
window.DATE=()=>'';
const CUTS=[...[1,2,3,4,5,6,7,8,9,10,11,12,14,15].map(LT),LT(0)+HK_J,LT(0)+HK_J-HK_TO+B3_CUT,T_SET1,T_N1,T_N1H,T_MD,LT(12)+B3_CUT,LT(14)+W_JUMP,T_MF,T_MF+F_STATIC];
window.GLITCH=(t,L,k)=>{let a=0;CUTS.forEach(c=>{const d=t-c;if(d>-.04&&d<.16)a=Math.max(a,(1-Math.abs(d-.03)/.13)*.45)});return a};
window.TEXT_OFF=WT(15,1.9);

// portada: oscurece alrededor y deja la cara (y los ojos) más clara
COVER=function(g){const [a,b]=window.COVER_TEXT;const rg=g.createRadialGradient(524,956,90,524,956,520);rg.addColorStop(0,'rgba(0,0,0,0)');rg.addColorStop(1,'rgba(0,0,0,.42)');g.fillStyle=rg;g.fillRect(0,0,W,H);
  big(g,a,560,a.length>8?190:240,1);big(g,b,800,b.length>9?190:240,1)};

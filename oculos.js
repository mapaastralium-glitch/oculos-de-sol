// Modelos de óculos: catálogo e construção em 3D (medidas em milímetros)
import * as T from './three.module.min.js';

// Contornos da lente direita da imagem: x de -1 (nariz) a 1 (lado de fora), y para cima
const SE=n=>Array.from({length:40},(_,i)=>{const a=i/40*2*Math.PI,c=Math.cos(a),s=Math.sin(a);return[Math.sign(c)*Math.abs(c)**(2/n),Math.sign(s)*Math.abs(s)**(2/n)]});
const FORMAS={
 'Aviador':{p:[[-.92,.55],[-.5,.94],[.3,1],[.88,.8],[1,.25],[.88,-.42],[.48,-.9],[0,-1],[-.46,-.78],[-.8,-.18]],hinge:.7,dy:-5},
 'Quadrado clássico':{p:[[-.98,.5],[-.82,.88],[-.35,.96],[.4,1],[.9,.97],[1.02,.66],[.94,-.2],[.8,-.74],[.4,-.98],[-.2,-1],[-.66,-.84],[-.9,-.3]],hinge:.68,dy:-2},
 'Redondo':{p:SE(2),hinge:.35,dy:-3},
 'Oval':{p:SE(2.3),hinge:.3,dy:-2},
 'Gatinho':{p:[[-.97,.3],[-.55,.62],[.2,.74],[.86,1.06],[1.04,.84],[.86,-.3],[.4,-.9],[-.2,-1],[-.75,-.66]],hinge:.74,dy:-2},
 'Borboleta':{p:[[-.92,.4],[-.5,.78],[.3,.96],[.92,.98],[1.03,.4],[.86,-.6],[.4,-.98],[-.2,-.92],[-.72,-.42]],hinge:.66,dy:-5},
 'Quadradão':{p:SE(4.2),hinge:.62,dy:-5},
 'Retangular':{p:SE(4.6),hinge:.4,dy:-1},
 'Hexagonal':{p:[[-1,.12],[-.56,1],[.56,1],[1,.12],[.55,-1],[-.55,-1]],poly:1,hinge:.3,dy:-3},
 'Navegador':{p:[[-.9,.72],[-.45,.98],[.5,1],[.94,.86],[1,.2],[.8,-.66],[.35,-.98],[-.3,-.95],[-.75,-.45]],hinge:.7,dy:-4},
 'Meia-armação':{p:[[-.98,.45],[-.8,.86],[-.35,.95],[.4,1],[.9,.96],[1.01,.6],[.9,-.3],[.6,-.86],[0,-1],[-.55,-.86],[-.88,-.25]],hinge:.68,dy:-2},
 'Esportivo':{p:[[-.96,.45],[-.4,.85],[.4,.92],[.95,.62],[1.08,.2],[.75,-.5],[.15,-.95],[-.45,-.98],[-.82,-.5]],hinge:.45,dy:-2,wrap:.0036},
 'Máscara':{mask:1,p:[[0,.86],[.45,.95],[.9,.8],[1,.25],[.86,-.55],[.5,-.98],[.24,-.8],[.1,-.18],[0,-.02]],hinge:.5,dy:-3,wrap:.003}
};
// Acabamentos: cor, tipo (a acetato, m metal, c cristal, t tartaruga)
const COR={preto:['Preto','a','#0d0d10'],fosco:['Preto fosco','f','#1a1a1d'],tart:['Tartaruga','t','#7a3f14'],mel:['Tartaruga mel','t2','#c98534'],marrom:['Marrom','a','#4a2413'],vinho:['Vinho','a','#560b20'],vermelho:['Vermelho','a','#c4122b'],rosa:['Rosa-claro','c','#f29ab0'],branco:['Branco','a','#f3f0ea'],azul:['Azul-marinho','a','#13244f'],verde:['Verde-garrafa','a','#0f3a2b'],cristal:['Cristal','c','#dfe9ec'],champ:['Champanhe','c','#e2b98c'],cinza:['Grafite','a','#3b3f46'],ouro:['Dourado','m','#e3b04e'],rose:['Ouro rosé','m','#dd9a7f'],prata:['Prata','m','#ced2d8'],chumbo:['Chumbo','m','#5b5e66'],negro:['Metal preto','m','#1b1b1f']};
// Lentes: nome, cor de cima, opacidade de cima, cor de baixo, opacidade de baixo, espelhada
const LENTE={fume:['Fumê','#15161a',.88,'#15161a',.88],g15:['Verde G','#1c2b1e',.86,'#1c2b1e',.86],marrom:['Marrom','#3b1f0f',.84,'#3b1f0f',.84],dfume:['Degradê fumê','#121318',.93,'#6d6f78',.38],dmarrom:['Degradê marrom','#33190b',.92,'#b98050',.36],drosa:['Degradê rosa','#8f2f55',.85,'#f2a7b8',.35],dazul:['Degradê azul','#15305e',.88,'#7fa8d6',.36],amarela:['Amarela','#e8a50e',.5,'#f3c33b',.42],eazul:['Espelhada azul','#1f6df0',.96,'#16b6e8',.95,1],eouro:['Espelhada dourada','#f0a21c',.96,'#ffcf57',.95,1],eprata:['Espelhada prata','#aab4c2',.96,'#e4e9ef',.95,1],erosa:['Espelhada rosa','#ee4f86',.95,'#ffae8c',.94,1],everde:['Espelhada verde','#0fa56c',.96,'#8fd14a',.95,1],evermelha:['Espelhada vermelha','#e02a1c',.96,'#ff9a24',.95,1]};

// nome | gênero (F, M ou U = os dois) | formato | largura e altura da lente, ponte | armação | lente | preço
export const MODELOS=`Cassino|U|Aviador|58,50,14|ouro|g15|189
Torres|M|Aviador|60,52,14|prata|fume|189
Itapuã|M|Aviador|60,52,14|negro|eazul|219
Trancoso|F|Aviador|56,48,14|rose|drosa|209
Jurerê|U|Aviador|58,50,14|ouro|eouro|219
Ipanema|U|Quadrado clássico|51,41,20|preto|g15|179
Laranjal|M|Quadrado clássico|53,43,19|tart|marrom|179
Garopaba|M|Quadrado clássico|53,43,19|fosco|eprata|189
Maragogi|F|Quadrado clássico|50,40,20|rosa|drosa|169
Itacaré|U|Quadrado clássico|52,42,19|cristal|eazul|189
Tambaba|M|Quadrado clássico|53,43,19|verde|dfume|179
Boipeba|U|Redondo|49,47,20|ouro|g15|169
Pipa|F|Redondo|50,48,20|rose|erosa|179
Caraíva|U|Redondo|48,46,21|tart|dmarrom|179
Arpoador|M|Redondo|49,47,20|negro|fume|169
Farol|U|Redondo|49,47,20|prata|amarela|159
Lopes Mendes|F|Oval|54,32,18|preto|fume|159
Matadeiro|F|Oval|53,32,18|ouro|dmarrom|159
Guarda|U|Oval|54,33,18|vermelho|dfume|159
Moçambique|F|Oval|53,33,18|branco|fume|159
Búzios|F|Gatinho|54,41,18|preto|dfume|199
Joatinga|F|Gatinho|54,41,18|vermelho|fume|199
Leblon|F|Gatinho|55,42,17|mel|dmarrom|209
Trindade|F|Gatinho|54,41,18|champ|drosa|199
Praia do Rosa|F|Gatinho|55,42,17|vinho|dfume|209
Ferradura|F|Gatinho|54,40,18|ouro|eouro|219
Carneiros|F|Borboleta|61,52,15|preto|dfume|229
Taipu|F|Borboleta|61,52,15|tart|dmarrom|229
Espelho|F|Borboleta|60,51,15|rosa|drosa|229
Mole|F|Borboleta|61,52,15|vinho|dmarrom|239
Copacabana|F|Quadradão|58,50,16|preto|dfume|219
Guarujá|F|Quadradão|58,50,16|champ|dmarrom|219
Camburi|F|Quadradão|57,49,16|branco|dfume|219
Atalaia|F|Quadradão|58,49,16|tart|marrom|219
Barra|M|Retangular|56,37,17|fosco|fume|169
Capão|M|Retangular|56,37,17|azul|dazul|169
Tramandaí|M|Retangular|55,36,18|cinza|eprata|179
Ubatuba|M|Retangular|56,37,17|marrom|marrom|169
Noronha|U|Hexagonal|53,47,18|ouro|dmarrom|199
Sancho|F|Hexagonal|52,46,18|rose|drosa|199
Bombinhas|M|Hexagonal|53,47,18|negro|g15|199
Maresias|M|Navegador|58,46,16|chumbo|dfume|209
Joaquina|M|Navegador|58,46,16|ouro|marrom|209
Taíba|M|Navegador|58,46,16|negro|everde|219
Tibau|M|Meia-armação|51,41,20|preto|g15|199
Mariscal|U|Meia-armação|51,41,20|tart|dmarrom|199
Pontal|M|Esportivo|63,40,15|fosco|evermelha|249
Cumbuco|M|Esportivo|63,40,15|branco|eazul|249
Jericoacoara|U|Máscara|142,50,0|fosco|eouro|269
Ponta Negra|F|Máscara|140,54,0|cristal|erosa|269`.split('\n').map((l,id)=>{const[nome,g,forma,d,cor,lente,preco]=l.split('|'),[w,h,b]=d.split(',').map(Number);
 return{id,nome,g,forma,w,h,b,cor,lente,preco:+preco,corNome:COR[cor][0],lenteNome:LENTE[lente][0],metal:COR[cor][1]==='m'}});
export const NOMES_FORMAS=Object.keys(FORMAS);

const N=96;
function contorno(f,w,h){
  let p=f.p;
  if(f.mask)p=[...p,...p.slice(1,-1).reverse().map(([x,y])=>[-x,y])];
  if(f.poly){for(let k=0;k<3;k++)p=p.flatMap((a,i)=>{const b=p[(i+1)%p.length],q=k?.25:.16;return[[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q],[b[0]+(a[0]-b[0])*q,b[1]+(a[1]-b[1])*q]]})}
  const pts=p.map(([x,y])=>new T.Vector3(x*w/2,y*h/2,0));
  const c=new T.CatmullRomCurve3(pts,true,f.poly?'catmullrom':'centripetal',.5);
  c.arcLengthDivisions=600;
  let o=c.getSpacedPoints(N).slice(0,N).map(v=>[v.x,v.y]);
  const area=o.reduce((s,a,i)=>{const b=o[(i+1)%N];return s+a[0]*b[1]-b[0]*a[1]},0);
  return area<0?o.reverse():o;           // sempre anti-horário
}
const normais=o=>o.map((_,i)=>{const a=o[(i+N-1)%N],b=o[(i+1)%N],x=b[1]-a[1],y=a[0]-b[0],l=Math.hypot(x,y)||1;return[x/l,y/l]});
const SEC=14,secao=Array.from({length:SEC},(_,j)=>{const a=j/SEC*2*Math.PI,c=Math.cos(a),s=Math.sin(a),e=.56;return[Math.sign(c)*Math.abs(c)**e,Math.sign(s)*Math.abs(s)**e]});

function malha(pos,idx,uv,cor){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));if(uv)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));if(cor)g.setAttribute('color',new T.Float32BufferAttribute(cor,4));g.setIndex(idx);return g}
// Aro: varre uma seção arredondada ao redor do contorno. esp(i,ny,nx) devolve a espessura
function aro(o,esp,prof,curva,cx){
  const n=normais(o),pos=[],idx=[],uv=[];
  o.forEach(([x,y],i)=>{const e=esp(n[i][0],n[i][1],y);secao.forEach(([a,b])=>{const r=(a+1)/2*e-.4,X=x+n[i][0]*r+cx,Y=y+n[i][1]*r;pos.push(X,Y,b*prof/2+curva(X));uv.push(X/70,Y/70)})});
  for(let i=0;i<N;i++)for(let j=0;j<SEC;j++){const a=i*SEC+j,b=i*SEC+(j+1)%SEC,c=((i+1)%N)*SEC+j,d=((i+1)%N)*SEC+(j+1)%SEC;idx.push(a,c,b,b,c,d)}
  return malha(pos,idx,uv);
}
// Haste, ponte e ponteira: varre a seção por um caminho aberto, com eixos fixos
function barra(cam,A,B,ta,tb,uvEixo){
  const pos=[],idx=[],uv=[],m=cam.length;
  cam.forEach((p,i)=>{const t=i/(m-1);secao.forEach(([a,b])=>{const u=a*ta(t)/2,v=b*tb(t)/2,q=[0,1,2].map(k=>p[k]+A[k]*u+B[k]*v);pos.push(...q);uv.push(q[uvEixo]/70,q[1]/70)})});
  for(let i=0;i<m-1;i++)for(let j=0;j<SEC;j++){const a=i*SEC+j,b=i*SEC+(j+1)%SEC,c=a+SEC,d=b+SEC;idx.push(a,c,b,b,c,d)}
  for(const[i,s]of[[0,1],[m-1,0]]){const k=pos.length/3;pos.push(...cam[i]);uv.push(0,0);for(let j=0;j<SEC;j++){const a=i*SEC+j,b=i*SEC+(j+1)%SEC;s?idx.push(k,a,b):idx.push(k,b,a)}}
  return malha(pos,idx,uv);
}
function lente(o,L,curva,cx,h){
  const R=9,pos=[],idx=[],cor=[],c1=new T.Color(L[1]),c2=new T.Color(L[3]),c=new T.Color();
  const mx=o.reduce((s,p)=>s+p[0],0)/N,my=o.reduce((s,p)=>s+p[1],0)/N;
  for(let r=0;r<=R;r++)for(const[x,y]of o){const k=r/R,X=mx+(x-mx)*k+cx,Y=my+(y-my)*k;
    pos.push(X,Y,curva(X)+1.6*(1-k*k)-Y*Y*.0008);
    const t=Math.min(1,Math.max(0,(.32-Y/h)/.72));c.copy(c1).lerp(c2,t);cor.push(c.r,c.g,c.b,L[2]+(L[4]-L[2])*t)}
  for(let r=0;r<R;r++)for(let i=0;i<N;i++){const a=r*N+i,b=r*N+(i+1)%N;idx.push(a,a+N,b,b,a+N,b+N)}
  return malha(pos,idx,null,cor);
}
let texs={};
function textura(tipo){
  if(texs[tipo])return texs[tipo];
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),mel=tipo==='t2';
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  x.fillStyle=mel?'#d9983f':'#a3591c';x.fillRect(0,0,512,512);
  x.filter='blur(7px)';
  for(let i=0;i<(mel?70:150);i++){x.fillStyle=mel?`rgba(${90+r()*40},${42+r()*20},12,.6)`:`rgba(${22+r()*22},${9+r()*10},4,.82)`;const X=r()*512,Y=r()*512,a=14+r()*40,b=9+r()*24,g=r()*3;for(const dx of[-512,0,512])for(const dy of[-512,0,512]){x.beginPath();x.ellipse(X+dx,Y+dy,a,b,g,0,7);x.fill()}}
  const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.colorSpace=T.SRGBColorSpace;return texs[tipo]=t;
}
// uSome: 1 no rosto (a haste some perto da orelha), 0 na vitrine
export const uSome={value:0};
// Perspectiva: o que está atrás do rosto encolhe um pouco, como numa câmera a uns 55 cm (uDist 0 desliga)
export const uDist={value:0},uCentro={value:new T.Vector3()};
export function perspectiva(m,extra){m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uDist,uCentro});
  s.vertexShader='uniform float uDist;uniform vec3 uCentro;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nif(uDist>0.){mvPosition.xy=uCentro.xy+(mvPosition.xy-uCentro.xy)/max(.4,1.-(mvPosition.z-uCentro.z)/uDist);gl_Position=projectionMatrix*mvPosition;}');
  extra&&extra(s)};return m}
function material(cor,some){
  const[,k,hex]=COR[cor];let m;
  if(k==='m')m=new T.MeshStandardMaterial({color:hex,metalness:1,roughness:.2});
  else if(k==='c')m=new T.MeshPhysicalMaterial({color:hex,roughness:.12,clearcoat:1,transparent:true,opacity:.62});
  else if(k==='f')m=new T.MeshStandardMaterial({color:hex,roughness:.62});
  else m=new T.MeshPhysicalMaterial({color:k[0]==='t'?'#fff':hex,map:k[0]==='t'?textura(k):null,roughness:.3,clearcoat:.9,clearcoatRoughness:.08});
  m.side=T.DoubleSide;
  if(some)m.transparent=true;m.customProgramCacheKey=()=>some?'haste':'frente';
  return perspectiva(m,some&&(s=>{s.uniforms.uSome=uSome;
    s.vertexShader=s.vertexShader.replace('void main() {','varying float vZ;void main() {vZ=position.z;');
    s.fragmentShader=s.fragmentShader.replace('void main() {','uniform float uSome;varying float vZ;void main() {').replace('#include <opaque_fragment>','#include <opaque_fragment>\ngl_FragColor.a*=mix(1.,smoothstep(-92.,-66.,vZ),uSome);if(gl_FragColor.a<.02)discard;')}));
}
export function construir(m){
  const f=FORMAS[m.forma],G=new T.Group(),k=f.wrap||.0016,curva=x=>-k*x*x,o=contorno(f,m.w,m.h);
  const metal=m.metal,esporte=!!f.wrap,meia=m.forma==='Meia-armação',mat=material(m.cor),matH=material(m.cor,1);
  const add=(g,mt,ord=0)=>{if(mt!==matH){const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+p.getY(i)*.09)}g.computeVertexNormals();const x=new T.Mesh(g,mt);x.renderOrder=ord;G.add(x);return x};
  const L=LENTE[m.lente],esp=L[5];
  const matL=new T.MeshPhysicalMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,roughness:esp?.1:.05,metalness:esp?.82:0,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:esp?1.25:1});
  perspectiva(matL);
  const grande=/Gatinho|Borboleta|Quadradão/.test(m.forma),prof=metal?1.7:esporte?2.6:4.2;
  const e=metal?()=>1.7:meia?(nx,ny,y)=>y>m.h*.02?5.6:.9:esporte?(nx,ny)=>1.6+Math.max(0,ny)*2.2:(nx,ny)=>(grande?4:3.8)+Math.max(0,ny)*1.4+(m.forma==='Gatinho'?Math.max(0,nx)*Math.max(0,ny)*4:0);
  const cxs=f.mask?[0]:[-1,1],cx=(m.w+m.b)/2;
  for(const s of cxs){
    const q=s<0?o.map(([x,y])=>[-x,y]).reverse():o;
    add(lente(q,L,curva,s*cx,m.h),matL,3);
    add(aro(q,e,prof,curva,s*cx),mat,1);
  }
  const xf=(f.mask?m.w/2:cx+m.w/2),yh=f.hinge*m.h/2,ee=metal?1.7:3.4;
  if(!f.mask){
    const yb=metal?m.h*.16:m.h*.2,xi=(()=>{let b=0,d=9e9;for(const[x,y]of o)if(x<0&&Math.abs(y-yb)<d){d=Math.abs(y-yb);b=x}return cx+b})();
    const ponte=(y,arc,ta,tb,x0=xi)=>{const c=[];for(let i=0;i<=16;i++){const t=i/8-1,x=x0*t;c.push([x,y+arc*(1-t*t),curva(x)+(1-t*t)*1.2])}add(barra(c,[0,1,0],[0,0,1],()=>ta,()=>tb,0),mat,1)};
    if(metal||meia){ponte(yb,2.4,1.9,1.9);
      if(/Aviador|Navegador/.test(m.forma)){let b=0,d=9e9,y2=m.h*.4;for(const[x,y]of o)if(x<0&&Math.abs(y-y2)<d){d=Math.abs(y-y2);b=x}ponte(y2+.8,1,1.7,1.7,cx+b)}
      const mp=new T.MeshPhysicalMaterial({color:'#efe7df',transparent:true,opacity:.55,roughness:.3});perspectiva(mp);
      for(const s of[-1,1]){const g=new T.SphereGeometry(1,14,10);g.scale(1.5,4.4,2.6);g.rotateZ(s*.32);g.translate(s*(xi+.4),-m.h*.06,-4.5);add(g,mp,1)}}
    else ponte(yb,1.6,esporte?4:6.2,prof*.95,xi+1);
  }
  const xh=xf+(metal?3:meia?5:4.2),z0=curva(xf),alt=metal?1.9:esporte?7:grande?8.5:6.6;
  for(const s of[-1,1]){
    let x1=0;for(const[x,y]of o)if(Math.abs(y-yh)<2.5)x1=Math.max(x1,x);if(!x1)x1=m.w/2-2;
    x1+=(f.mask?0:cx);
    const c=[];for(let i=0;i<=6;i++){const t=i/6;c.push([s*(x1+(xh-x1)*t),yh,z0+(curva(x1)-z0)*(1-t)-t*t*1.5])}
    add(barra(c,[0,1,0],[0,0,1],()=>metal?2.4:alt*.92,()=>metal?1.7:prof*.95,0),mat,1);
    const h=[],xe=74;for(let i=0;i<=30;i++){const t=i/30,z=z0-.5+yh*.09-t*137,u=Math.max(0,(t-.66)/.34);h.push([s*(xh-ee*.2+(xe-xh)*Math.sin(Math.min(1,t*1.5)*Math.PI/2)-u*u*7),yh-u*u*27-u*5,z+u*u*9])}
    add(barra(h,[1,0,0],[0,1,0],()=>metal?1.5:3,t=>metal?(t>.7?4.6:1.9):alt*(1-.38*Math.min(1,t*1.4)),2),matH,2);
  }
  G.userData.dy=f.dy;
  return G;
}
export function descartar(G){G.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
export function ambiente(renderer){
  const s=new T.Scene(),b=(c,i,w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i),side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
  const g=new T.SphereGeometry(20,24,16),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const t=p.getY(i)/20,k=new T.Color('#8f8a86').lerp(new T.Color('#cfe0ee'),Math.max(0,Math.min(1,t*1.4+.4)));if(t<-.15)k.set('#6f5f52');c.push(k.r*.75,k.g*.75,k.b*.75)}
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));s.add(new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide})));
  b('#fff',7,9,5,-7,9,9);b('#fff',4,4,9,12,3,6);b('#ffe9cf',2.5,14,2,0,-3,15);b('#fff',3,8,4,0,10,-9);
  const pm=new T.PMREMGenerator(renderer),t=pm.fromScene(s,.025).texture;pm.dispose();return t;
}

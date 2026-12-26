// Provador: segue o rosto e desenha os óculos por cima da imagem
import * as T from './three.module.min.js';
import {construir,descartar,ambiente,uSome,uDist,uCentro,perspectiva} from './oculos.js?v=2';

const PB='CmIKJENvbnN0YW50U2lkZVBhY2tldENhbGN1bGF0b3JOdW1GYWNlcxIcQ29uc3RhbnRTaWRlUGFja2V0Q2FsY3VsYXRvcjIQUEFDS0VUOm51bV9mYWNlczoKqtDy1ggECgIIAQpwCitDb25zdGFudFNpZGVQYWNrZXRDYWxjdWxhdG9yUmVmaW5lTGFuZG1hcmtzEhxDb25zdGFudFNpZGVQYWNrZXRDYWxjdWxhdG9yMhdQQUNLRVQ6cmVmaW5lX2xhbmRtYXJrczoKqtDy1ggECgIYAApPEhJHbFNjYWxlckNhbGN1bGF0b3IaFlZJREVPOmlucHV0X2ZyYW1lc19ncHUiF1ZJREVPOmltYWdlX3RyYW5zZm9ybWVkOgiy6dT6BAIoAAqFARIURmFjZUxhbmRtYXJrRnJvbnRHcHUaF0lNQUdFOmltYWdlX3RyYW5zZm9ybWVkIh5MQU5ETUFSS1M6bXVsdGlfZmFjZV9sYW5kbWFya3MqE05VTV9GQUNFUzpudW1fZmFjZXMqH1dJVEhfQVRURU5USU9OOnJlZmluZV9sYW5kbWFya3MKlgESIUZhY2VHZW9tZXRyeUZyb21MYW5kbWFya3NBbmRJbWFnZRoXSU1BR0U6aW1hZ2VfdHJhbnNmb3JtZWQaL01VTFRJX0ZBQ0VfTEFORE1BUktTOm11bHRpX2ZhY2VfbGFuZG1hcmtzX2dhdGVkIidNVUxUSV9GQUNFX0dFT01FVFJZOm11bHRpX2ZhY2VfZ2VvbWV0cnkKZgoaRW5hYmxlRmFjZUdlb21ldHJ5Q29uc3RhbnQSHENvbnN0YW50U2lkZVBhY2tldENhbGN1bGF0b3IyHlBBQ0tFVDpmYWNlX2dlb21ldHJ5X29uX3BhY2tldDoKqtDy1ggECgIYAApsEhxTaWRlUGFja2V0VG9TdHJlYW1DYWxjdWxhdG9yGhlUSUNLOm11bHRpX2ZhY2VfbGFuZG1hcmtzIhhBVF9USUNLOmZhY2VfZ2VvbWV0cnlfb24qF2ZhY2VfZ2VvbWV0cnlfb25fcGFja2V0CloSDkdhdGVDYWxjdWxhdG9yGhRtdWx0aV9mYWNlX2xhbmRtYXJrcxoWQUxMT1c6ZmFjZV9nZW9tZXRyeV9vbiIabXVsdGlfZmFjZV9sYW5kbWFya3NfZ2F0ZWRSEGlucHV0X2ZyYW1lc19ncHVYZHIbEhlBcHBsaWNhdGlvblRocmVhZEV4ZWN1dG9y';
// Partes grandes do reconhecimento facial vêm da rede pública jsDelivr
const CDN='https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4.1633559619/';
const TOTAL=3986256+6161697;let baixado=0,aoBaixar=()=>{};
const original=window.fetch.bind(window);
async function baixar(u){const r=await original(u);if(!r.ok)throw Error('download '+r.status);if(!r.body)return r.blob();const rd=r.body.getReader(),p=[];for(;;){const{done,value}=await rd.read();if(done)break;p.push(value);baixado+=value.length;aoBaixar(Math.min(1,baixado/TOTAL))}return new Blob(p)}
window.fetch=async(u,o)=>{const s=String(u&&u.url||u);
  if(s.endsWith('face_mesh.binarypb'))return new Response(Uint8Array.from(atob(PB),c=>c.charCodeAt(0)));
  if(s.endsWith('.wasm'))return new Response(await baixar(s),{headers:{'Content-Type':'application/wasm'}});
  return original(u,o)};
const script=s=>new Promise((ok,ko)=>{const e=document.createElement('script');e.src=s;e.onload=ok;e.onerror=()=>ko(Error(s));document.head.append(e)});
let pronto;
function carregar(){return pronto||=(async()=>{
  baixado=0;
  const[dados]=await Promise.all([baixar(CDN+'face_mesh_solution_packed_assets.data').then(b=>b.arrayBuffer()),script('face_mesh.js')]);
  self.__fmPkg=()=>dados;
  const fm=new window.FaceMesh({locateFile:f=>(f.endsWith('.wasm')?CDN:'')+f});
  fm.setOptions({maxNumFaces:1,refineLandmarks:true,useCpuInference:true,minDetectionConfidence:.5,minTrackingConfidence:.5});
  await fm.initialize();return fm})().catch(e=>{pronto=null;throw e})}

export function criarProvador({palco,video,avisar}){
  const quadro=palco.querySelector('#quadro'),vis=palco.querySelector('#vis'),gl=palco.querySelector('#gl'),vx=vis.getContext('2d');
  const cap=document.createElement('canvas'),cx=cap.getContext('2d'),mini=document.createElement('canvas');mini.width=mini.height=8;const mx=mini.getContext('2d',{willReadFrequently:true});
  const R=new T.WebGLRenderer({canvas:gl,alpha:true,antialias:true});R.toneMapping=T.LinearToneMapping;
  const cena=new T.Scene();cena.environment=ambiente(R);
  const sol=new T.DirectionalLight('#fff',1.4);sol.position.set(-.4,1,1);cena.add(sol);
  const persp=new T.PerspectiveCamera(24,1,10,2000),orto=new T.OrthographicCamera(0,1,0,-1,-4000,4000);
  const pose=new T.Group(),ajuste=new T.Group();pose.add(ajuste);cena.add(pose);pose.matrixAutoUpdate=false;
  // Molde invisível do rosto e da cabeça: esconde a parte da haste que fica atrás
  const oculta=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide}),rosto=new T.Mesh(new T.BufferGeometry(),oculta);
  rosto.geometry.setAttribute('position',new T.BufferAttribute(new Float32Array(468*3),3));rosto.renderOrder=-2;rosto.frustumCulled=false;cena.add(rosto);
  const cabeca=new T.Mesh(new T.SphereGeometry(1,32,24),perspectiva(new T.MeshBasicMaterial({colorWrite:false})));cabeca.renderOrder=-2;pose.add(cabeca);
  let modo='vitrine',oc=null,fm=null,vez=0,suave=null,W=1,H=1,tam=1,altura=0,giro=.5,arraste=0,pares=[],semRosto=0,conta=0,quadros=0,achados=0,invalidos=0,simples=false,relogio=0,parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
  function modelo(m){if(oc){ajuste.remove(oc);descartar(oc)}oc=construir(m);ajuste.add(oc);ajustar();if(modo!=='vitrine'&&suave)desenhar()}
  function ajustar(){if(!oc)return;const ar=modo!=='vitrine';ajuste.scale.setScalar(ar?tam:1);ajuste.position.set(0,ar?oc.userData.dy+altura:0,ar?3.5:0)}
  function medidas(){
    const r=palco.getBoundingClientRect();let w=r.width,h=r.height;
    if(modo!=='vitrine'){const s=(modo==='foto'?Math.min:Math.max)(w/W,h/H);w=W*s;h=H*s;orto.right=W;orto.bottom=-H;orto.updateProjectionMatrix()}
    else{persp.aspect=w/h;persp.position.z=Math.max(470,640/persp.aspect);persp.updateProjectionMatrix()}
    quadro.style.width=w+'px';quadro.style.height=h+'px';
    R.setPixelRatio(Math.min(2,devicePixelRatio||1));R.setSize(w,h,false);
  }
  const ro=new ResizeObserver(()=>{medidas();if(modo==='foto')desenhar()});ro.observe(palco);
  // Vitrine giratória
  function vitrine(t){if(modo!=='vitrine')return;requestAnimationFrame(vitrine);if(!oc||document.hidden)return;
    const y=giro+arraste+(parado||arraste?0:Math.sin(t/2600)*.42-.35);pose.matrix.makeRotationFromEuler(new T.Euler(.14,y,0,'XYZ')).setPosition(0,4,30);pose.matrixWorldNeedsUpdate=true;R.toneMappingExposure=1;R.render(cena,persp)}
  let px=null;palco.addEventListener('pointerdown',e=>{if(modo==='vitrine'&&!e.target.closest('button,label')){px=e.clientX;palco.setPointerCapture(e.pointerId)}});
  palco.addEventListener('pointermove',e=>{if(px!=null){arraste+=(e.clientX-px)/140;px=e.clientX}});for(const n of['pointerup','pointercancel'])palco.addEventListener(n,()=>px=null);
  function entrar(m){modo=m;const v=m==='vitrine';uSome.value=v?0:1;uDist.value=0;rosto.visible=cabeca.visible=!v;vis.hidden=v;quadro.classList.toggle('espelho',m==='ao-vivo');palco.dataset.modo=m;suave=null;pares=[];ajustar();medidas();if(v){pose.visible=true;requestAnimationFrame(vitrine)}else{pose.visible=false;R.render(cena,orto)}}
  const v3=i=>new T.Vector3(suave[i*3],suave[i*3+1],suave[i*3+2]);
  function posicionar(){
    const m=(...a)=>a.reduce((s,i)=>s.add(v3(i)),new T.Vector3()).divideScalar(a.length);
    const X=m(263,356,454).sub(m(33,127,234)).normalize(),Y0=v3(10).sub(v3(152)).normalize(),Z=new T.Vector3().crossVectors(X,Y0).normalize(),Y=new T.Vector3().crossVectors(Z,X);
    const olhoE=v3(468),olhoD=v3(473),dp=olhoE.distanceTo(olhoD);
    // Escala real: a íris humana tem cerca de 11,7 mm; a mediana estabiliza e a faixa evita absurdos
    const iris=(v3(469).distanceTo(v3(471))+v3(474).distanceTo(v3(476)))/2;
    pares.push(dp/iris*11.7);if(pares.length>90)pares.shift();
    const med=[...pares].sort((a,b)=>a-b)[pares.length>>1],mm=dp/Math.min(68,Math.max(58,med*.5+31.5));
    const n=v3(168),alvo=olhoE.clone().add(olhoD).multiplyScalar(.5),O=n.clone().add(Y.clone().multiplyScalar(alvo.sub(n).dot(Y)));
    pose.matrix.makeBasis(X,Y,Z).scale(new T.Vector3(mm,mm,mm)).setPosition(O);uCentro.value.copy(O);uDist.value=550*mm;pose.matrixWorldNeedsUpdate=true;
    const meia=v3(127).distanceTo(v3(356))/2/mm,rx=Math.min(69,meia-2),kx=Math.min(1,68/meia);
    cabeca.scale.set(rx,95,88);cabeca.position.set(0,12,-98);
    const p=rosto.geometry.attributes.position,q=new T.Vector3();
    for(let i=0;i<468;i++){q.set(suave[i*3],suave[i*3+1],suave[i*3+2]);const d=q.clone().sub(O).dot(X);q.addScaledVector(X,d*(kx-1)).addScaledVector(Z,-6*mm);const f=q.clone().sub(O).dot(Z)+4.5*mm;if(f>0)q.addScaledVector(Z,-f);p.setXYZ(i,q.x,q.y,q.z)}
    p.needsUpdate=true;
  }
  // Sem os pontos da íris, estima as pupilas pelos cantos dos olhos (íris = DP de 63 mm)
  function completar(l){const m=(a,b)=>({x:(l[a].x+l[b].x)/2,y:(l[a].y+l[b].y)/2,z:(l[a].z+l[b].z)/2}),e=m(33,133),d=m(362,263),q=[...l],r=Math.hypot((d.x-e.x)*W,(d.y-e.y)*H)/63*11.7/2/W,s=(p,k)=>({x:p.x+k*r,y:p.y,z:p.z});q.push(e,s(e,1),e,s(e,-1),e,d,s(d,1),d,s(d,-1),d);return q}
  function desenhar(){if(suave){posicionar();pose.visible=true}else pose.visible=false;R.render(cena,orto)}
  function resultado(r){
    if(modo==='vitrine')return;
    let lm=r.multiFaceLandmarks&&r.multiFaceLandmarks[0];quadros++;
    if(lm&&![1,10,33,152,168,263].every(i=>Number.isFinite(lm[i].x+lm[i].y+lm[i].z))){lm=null;invalidos++}
    if(lm){achados++;if(lm.length<478)lm=completar(lm)}
    // Plano B: se o modelo completo não acha ninguém, tenta o modelo simples
    else if(modo==='ao-vivo'&&!achados&&quadros===45&&!simples){simples=true;fm.setOptions({refineLandmarks:false})}
    if(modo==='ao-vivo'&&quadros%15===0){const t=performance.now();avisar('estado',{rosto:!!lm,fps:Math.round(15000/(t-relogio)),quadros,achados,invalidos,simples,perdido:R.getContext().isContextLost(),tela:W+'x'+H});relogio=t}
    vx.drawImage(cap,0,0);
    if(!rosto.geometry.index&&window.FACEMESH_TESSELATION){const t=window.FACEMESH_TESSELATION,ix=[];for(let i=0;i+2<t.length;i+=3)ix.push(t[i][0],t[i][1],t[i+1][1]);rosto.geometry.setIndex(ix)}
    if(lm){
      const novo=new Float32Array(478*3);lm.forEach((p,i)=>{novo[i*3]=p.x*W;novo[i*3+1]=-p.y*H;novo[i*3+2]=-p.z*W});
      if(!suave||modo==='foto')suave=novo;else{
        const ed=Math.hypot(novo[99]-novo[789],novo[100]-novo[790])||1;let mv=0;for(const i of[33,263,168,152,10,127,356])mv+=Math.hypot(novo[i*3]-suave[i*3],novo[i*3+1]-suave[i*3+1]);
        const a=Math.min(1,.28+mv/7/ed*22);for(let i=0;i<novo.length;i++)suave[i]+=(novo[i]-suave[i])*a}
      semRosto=0}
    else if(++semRosto>4)suave=null;
    avisar('rosto',!!suave);
    if(conta++%20===0){mx.drawImage(cap,0,0,8,8);const d=mx.getImageData(0,0,8,8).data;let l=0;for(let i=0;i<256;i+=4)l+=d[i]*.3+d[i+1]*.59+d[i+2]*.11;const alvo=Math.min(1.2,Math.max(.5,.45+l/64/255*1.2));R.toneMappingExposure=conta<3?alvo:R.toneMappingExposure*.7+alvo*.3}
    desenhar();
  }
  const dimensao=(w,h,max)=>{const s=Math.min(1,max/Math.max(w,h));W=cap.width=vis.width=Math.round(w*s);H=cap.height=vis.height=Math.round(h*s)};
  async function motor(){aoBaixar=p=>avisar('baixando',p);fm=await carregar();fm.onResults(resultado);return fm}
  function pararCamera(){vez++;if(video.srcObject){video.srcObject.getTracks().forEach(t=>t.stop());video.srcObject=null}}
  async function camera(){
    pararCamera();const eu=vez;
    if(!navigator.mediaDevices?.getUserMedia)throw Object.assign(Error('sem câmera'),{name:'NotAllowedError'});
    const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280},height:{ideal:720}},audio:false});
    if(eu!==vez){st.getTracks().forEach(t=>t.stop());return}
    video.srcObject=st;st.getVideoTracks()[0].addEventListener('ended',()=>{if(eu===vez)avisar('fim')});
    try{await video.play();await motor()}catch(e){if(eu===vez)pararCamera();throw e}
    if(eu!==vez)return;
    fm.reset();dimensao(video.videoWidth,video.videoHeight,720);conta=0;quadros=achados=invalidos=0;relogio=performance.now();entrar('ao-vivo');avisar('ao-vivo');
    (async()=>{while(eu===vez){
      if(video.readyState>=2&&!document.hidden){
        if(Math.abs(video.videoWidth/video.videoHeight-W/H)>.02){dimensao(video.videoWidth,video.videoHeight,720);suave=null;medidas()}
        cx.drawImage(video,0,0,W,H);try{await fm.send({image:cap})}catch(e){console.error(e);if(eu===vez){pararCamera();entrar('vitrine');avisar('falha')}return}}
      await new Promise(r=>requestAnimationFrame(r))}})();
  }
  async function foto(arq){
    pararCamera();const eu=vez,img=await createImageBitmap(arq,{imageOrientation:'from-image'});await motor();if(eu!==vez)return;
    dimensao(img.width,img.height,1280);cx.drawImage(img,0,0,W,H);conta=0;semRosto=9;entrar('foto');fm.reset();await fm.send({image:cap});await fm.send({image:cap});avisar('foto',!!suave)}
  function parar(){pararCamera();entrar('vitrine')}
  entrar('vitrine');
  return{modelo,camera,foto,parar,ajuste(t,a){tam=t;altura=a;ajustar();if(modo==='foto')desenhar()},get modo(){return modo},
    teste:{girar(yaw,pitch=0){const c=v3(168).lerp(v3(152),.4),e=new T.Euler(pitch,yaw,0),b=suave;suave=b.slice();for(let i=0;i<478;i++){const p=new T.Vector3(b[i*3],b[i*3+1],b[i*3+2]).sub(c).applyEuler(e).add(c);suave.set([p.x,p.y,p.z],i*3)}rosto.material.colorWrite=true;rosto.material.color.set('#c99a7c');rosto.material.wireframe=false;desenhar();suave=b;rosto.material.colorWrite=false}}};
}

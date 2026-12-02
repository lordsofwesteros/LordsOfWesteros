import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import {OrbitControls} from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js';
import {GLTFLoader} from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';
const canvas=document.getElementById('realm3d'),host=canvas?.parentElement;
if(canvas&&host){
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x9aa6a7);scene.fog=new THREE.Fog(0x9aa6a7,48,125);
 const camera=new THREE.PerspectiveCamera(42,1,.1,220);camera.position.set(24,18,31);
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
 const controls=new OrbitControls(camera,canvas);controls.target.set(0,2,0);controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=12;controls.maxDistance=58;controls.maxPolarAngle=Math.PI*.48;
 scene.add(new THREE.HemisphereLight(0xe1e8ed,0x454035,2));const sun=new THREE.DirectionalLight(0xffdfb5,3.2);sun.position.set(-18,28,15);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);const fill=new THREE.DirectionalLight(0x9eb5c5,1.1);fill.position.set(18,12,-20);scene.add(fill);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(180,180),new THREE.MeshStandardMaterial({color:0x66695d,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.12;ground.receiveShadow=true;scene.add(ground);
 const stone=new THREE.MeshStandardMaterial({color:0x77776e,roughness:.95}),dark=new THREE.MeshStandardMaterial({color:0x454943,roughness:.95}),roof=new THREE.MeshStandardMaterial({color:0x45413b,roughness:.95}),wood=new THREE.MeshStandardMaterial({color:0x574431,roughness:.9});
 function box(p,w,h,d,m,x,y,z){let o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y+h/2,z);o.castShadow=o.receiveShadow=true;p.add(o);return o}
 function tower(x,z,h=9){let g=new THREE.Group();g.position.set(x,0,z);let b=new THREE.Mesh(new THREE.CylinderGeometry(2,2.4,h,12),stone);b.position.y=h/2;b.castShadow=b.receiveShadow=true;g.add(b);let c=new THREE.Mesh(new THREE.ConeGeometry(2.5,3.5,12),roof);c.position.y=h+1.7;c.castShadow=true;g.add(c);let band=new THREE.Mesh(new THREE.CylinderGeometry(2.08,2.08,.35,12),dark);band.position.y=h*.72;g.add(band);scene.add(g)}
 function house(x,z,s=1){let g=new THREE.Group();g.position.set(x,0,z);box(g,5*s,3.4*s,4*s,stone,0,0,0);let r=new THREE.Mesh(new THREE.ConeGeometry(3.8*s,2.5*s,4),roof);r.rotation.y=Math.PI/4;r.position.y=4.2*s;r.castShadow=true;g.add(r);box(g,.8*s,1.7*s,.14*s,wood,0,.1*s,2.05*s);for(let i of [-1,1])box(g,.42*s,.7*s,.13*s,dark,1.3*s,1*s,i*1.65*s);scene.add(g)}
 // Fortified stone keep, curtain walls, gatehouse and a dense market street.
 for(const p of [[-12,-8],[12,-8],[-12,10],[12,10]])tower(p[0],p[1],9);
 box(scene,25,4,2,stone,0,0,-10);box(scene,25,4,2,stone,0,0,12);box(scene,2,4,22,stone,-12,0,1);box(scene,2,4,22,stone,12,0,1);
 tower(0,-10,13);tower(-5,-10,10);tower(5,-10,10);
 house(-20,-2,1.2);house(-21,7,.9);house(20,-1,1.1);house(20,8,.9);house(-5,19,.85);house(7,20,1);
 const roadMat=new THREE.MeshStandardMaterial({color:0x777064,roughness:1});function road(x,z,w,d){let m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),roadMat);m.rotation.x=-Math.PI/2;m.position.set(x,.01,z);scene.add(m)}road(0,7,7,58);road(-1,-8,45,5);road(13,2,4,28);
 for(let i=0;i<5;i++){let x=-8+i*4;box(scene,2.5,1.5,1.7,wood,x,0,5);let a=new THREE.Mesh(new THREE.BoxGeometry(2.8,.18,2),new THREE.MeshStandardMaterial({color:i%2?0x704b3e:0x8a7550}));a.position.set(x,2.2,5);a.castShadow=true;scene.add(a)}
 const trunk=new THREE.MeshStandardMaterial({color:0x493a2b}),leaves=new THREE.MeshStandardMaterial({color:0x39483a});
 for(let i=0;i<30;i++){let x=Math.sin(i*12.7)*(17+Math.random()*8),z=Math.cos(i*8.3)*(13+Math.random()*10);if(Math.abs(x)<14&&Math.abs(z)<13)continue;let t=new THREE.Mesh(new THREE.CylinderGeometry(.18,.28,2.4,7),trunk);t.position.set(x,1.2,z);t.castShadow=true;scene.add(t);let l=new THREE.Mesh(new THREE.ConeGeometry(1.7,4.5,8),leaves);l.position.set(x,4,z);l.castShadow=true;scene.add(l)}
 const loader=new GLTFLoader(),mixers=[],clock=new THREE.Clock(),assetRoot='https://raw.githubusercontent.com/trebeljahr/quaternius-showcase/main/public/glb/';
 function load(path,pos,scale,rot=0){loader.load(assetRoot+path,g=>{let m=g.scene;m.position.set(...pos);m.scale.setScalar(scale);m.rotation.y=rot;m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true}});scene.add(m);if(g.animations?.length){let mx=new THREE.AnimationMixer(m);g.animations.forEach(a=>mx.clipAction(a).play());mixers.push(mx)}},undefined,()=>{});}
 // Quaternius models are CC0; the horses include animation clips.
 load('animals_pack/Horse.glb',[-2,0,8],1.9,.4);load('animals_pack/Horse_White.glb',[3,0,10],1.8,2.6);
 load('modular_men/Farmer.glb',[-7,0,4],1.25,.4);load('modular_men/King.glb',[8,0,2],1.2,3.1);load('modular_men/Adventurer.glb',[1,0,1],1.2,1.7);load('modular_men/Casual.glb',[-10,0,8],1.2,0);load('modular_men/Farmer.glb',[10,0,7],1.2,2.4);
 let auto=false;const rb=document.getElementById('sceneRotate');rb?.addEventListener('click',()=>{auto=!auto;rb.classList.toggle('active',auto)});document.getElementById('sceneZoomIn')?.addEventListener('click',()=>camera.position.multiplyScalar(.86));document.getElementById('sceneZoomOut')?.addEventListener('click',()=>camera.position.multiplyScalar(1.16));document.getElementById('sceneReset')?.addEventListener('click',()=>{camera.position.set(24,18,31);controls.target.set(0,2,0)});
 const loading=document.getElementById('sceneLoading');setTimeout(()=>loading?.classList.add('hidden'),8000);
 function resize(){let w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(host);resize();
 function frame(){requestAnimationFrame(frame);let dt=Math.min(clock.getDelta(),.05);mixers.forEach(m=>m.update(dt));if(auto)scene.rotation.y+=dt*.08;controls.update();renderer.render(scene,camera)}frame();loading?.classList.add('hidden');
}
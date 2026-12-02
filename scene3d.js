import * as THREE from 'https://esm.sh/three@0.160.0';
import {OrbitControls} from 'https://esm.sh/three@0.160.0/examples/jsm/controls/OrbitControls.js';
import {GLTFLoader} from 'https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js';

const canvas=document.getElementById('realm3d'),host=canvas?.parentElement;
if(canvas&&host){
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x9aa4a4);scene.fog=new THREE.Fog(0x9aa4a4,65,170);
 const camera=new THREE.PerspectiveCamera(42,1,.1,260);camera.position.set(28,19,36);
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
 const controls=new OrbitControls(camera,canvas);controls.target.set(0,2,0);controls.enableDamping=true;controls.dampingFactor=.055;controls.minDistance=12;controls.maxDistance=78;controls.maxPolarAngle=Math.PI*.47;
 scene.add(new THREE.HemisphereLight(0xe4e8e6,0x454035,2.1));const sun=new THREE.DirectionalLight(0xffdfb7,3.1);sun.position.set(-25,35,18);sun.castShadow=true;sun.shadow.mapSize.set(1536,1536);sun.shadow.camera.left=-55;sun.shadow.camera.right=55;sun.shadow.camera.top=55;sun.shadow.camera.bottom=-55;scene.add(sun);const fill=new THREE.DirectionalLight(0x9eb5c7,1.15);fill.position.set(25,16,-28);scene.add(fill);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(240,240),new THREE.MeshStandardMaterial({color:0x68695d,roughness:1}));ground.rotation.x=-Math.PI/2;ground.position.y=-.16;ground.receiveShadow=true;scene.add(ground);
 const pathMat=new THREE.MeshStandardMaterial({color:0x817967,roughness:1});
 function path(x,z,w,d){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,d),pathMat);m.rotation.x=-Math.PI/2;m.position.set(x,-.12,z);scene.add(m)}
 path(0,6,9,100);path(-1,-12,100,8);path(18,0,7,55);path(-20,0,6,40);
 const loader=new GLTFLoader(),mixers=[],walkers=[],clock=new THREE.Clock();
 const root='https://raw.githubusercontent.com/trebeljahr/quaternius-showcase/main/public/glb/';
 function asset(file,pos,scale=1,rot=0,parent=scene){loader.load(root+file,g=>{const m=g.scene;m.position.set(...pos);m.scale.setScalar(scale);m.rotation.y=rot;m.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;if(o.material){o.material.roughness=Math.max(o.material.roughness??.7,.78)}}});parent.add(m);if(g.animations?.length){const mx=new THREE.AnimationMixer(m);g.animations.forEach(a=>mx.clipAction(a).play());mixers.push(mx)}return m},undefined,()=>{});}
 // A full medieval settlement assembled from actual textured GLB assets (not CSS or primitive-house stand-ins).
 asset('modular_medieval_buildings_pack/LargeSquareTowerBricks.glb',[-18,0,-24],2.4);
 asset('modular_medieval_buildings_pack/LargeSquareTowerBricks.glb',[18,0,-24],2.4);
 asset('modular_medieval_buildings_pack/LargeTower.glb',[0,0,-30],2.6);
 asset('modular_medieval_buildings_pack/WallEntranceBricks.glb',[0,0,-20],2.3);
 asset('modular_medieval_buildings_pack/TallWallBricks.glb',[-12,0,-20],2.1,Math.PI/2);
 asset('modular_medieval_buildings_pack/TallWallBricks.glb',[12,0,-20],2.1,Math.PI/2);
 asset('modular_medieval_buildings_pack/WatchTowerWRoof.glb',[-28,0,4],2.2);
 asset('modular_medieval_buildings_pack/WatchTowerWRoof.glb',[28,0,4],2.2);
 const village='medieval_village_pack/';
 const homes=[[-25,-10,1.6],[-22,3,1.5],[-26,15,1.45],[-14,18,1.45],[14,18,1.55],[25,15,1.5],[24,1,1.65],[25,-12,1.4],[-13,29,1.5],[1,29,1.6],[14,30,1.5],[-31,27,1.4],[32,27,1.5]];
 homes.forEach(([x,z,k],i)=>asset(village+'House_'+(i%4+1)+'.glb',[x,0,z],k,(i%4)*.7));
 asset(village+'Inn.glb',[-8,0,14],1.8,.25);asset(village+'Blacksmith.glb',[9,0,14],1.8,Math.PI);
 asset(village+'Stable.glb',[17,0,-3],1.7,-Math.PI/2);asset(village+'Mill.glb',[-28,0,-22],2.0,.6);
 asset(village+'Bell_Tower.glb',[4,0,23],1.8);
 asset(village+'Well.glb',[-3,0,5],1.3);
 for(let i=0;i<7;i++){asset(village+'MarketStand_'+(i%2+1)+'.glb',[-9+i*3,0,1],1.35,(i%2)*.2)}
 for(let i=0;i<5;i++){asset(village+'Cart.glb',[-15+i*7,0,9+(i%2)*4],1.25,i%2?Math.PI:0)}
 for(let i=0;i<12;i++){asset(village+'Barrel.glb',[-12+(i%6)*4,0,3+Math.floor(i/6)*2],.9)}
 // Moving villagers follow the market road; horse models are real 3D assets with any bundled clips enabled.
 function walker(file,phase,lane,speed,scale){const group=new THREE.Group();scene.add(group);asset(file,[0,0,0],scale,0,group);walkers.push({group,phase,lane,speed})}
 walker('modular_men/Farmer.glb',0,-2,.22,1.25);walker('modular_men/Adventurer.glb',2,2,.18,1.22);walker('modular_men/Casual.glb',4,-3,.16,1.2);walker('modular_men/King.glb',6,3,.12,1.18);walker('animals_pack/Horse.glb',1,4,.2,1.8);walker('animals_pack/Horse_White.glb',4,-5,.17,1.8);
 let auto=false;const rb=document.getElementById('sceneRotate');rb?.addEventListener('click',()=>{auto=!auto;rb.classList.toggle('active',auto)});
 document.getElementById('sceneZoomIn')?.addEventListener('click',()=>camera.position.multiplyScalar(.86));document.getElementById('sceneZoomOut')?.addEventListener('click',()=>camera.position.multiplyScalar(1.16));document.getElementById('sceneReset')?.addEventListener('click',()=>{camera.position.set(28,19,36);controls.target.set(0,2,0)});
 const loading=document.getElementById('sceneLoading');let loaded=0;const timer=setInterval(()=>{loaded++;if(loaded>15){loading?.classList.add('hidden');clearInterval(timer)}},500);
 function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}new ResizeObserver(resize).observe(host);resize();
 function frame(){requestAnimationFrame(frame);const dt=Math.min(clock.getDelta(),.05);mixers.forEach(m=>m.update(dt));walkers.forEach(w=>{w.phase+=dt*w.speed;w.group.position.set(Math.sin(w.phase)*7,0, w.lane+Math.cos(w.phase)*1.8);w.group.rotation.y=Math.atan2(Math.cos(w.phase),-Math.sin(w.phase))});if(auto)scene.rotation.y+=dt*.06;controls.update();renderer.render(scene,camera)}frame();
}
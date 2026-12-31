import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export class SceneManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#a9c8f2');
    this.scene.fog = new THREE.FogExp2('#b9c9ed', 0.0065);
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 240);
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.clock = new THREE.Clock();
    this.player = null;
    this.cameraYaw = 0;
    this.cameraPitch = 0.27;
    this.cameraDistance = 11;
    this.targetYaw = 0;
    this.targetPitch = 0.27;
    this.targetDistance = 11;
    this.addLights();
    this.addSky();
    this.loadMapBackground();
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }
  addLights() {
    this.scene.add(new THREE.HemisphereLight('#e5e6ff', '#88638b', 2.25));
    const sun = new THREE.DirectionalLight('#fff0ce', 3.3);
    sun.position.set(-20, 32, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.left = -35; sun.shadow.camera.right = 35; sun.shadow.camera.top = 35; sun.shadow.camera.bottom = -35;
    this.scene.add(sun);
    const rim = new THREE.DirectionalLight('#77ccff', 1.2);
    rim.position.set(12, 12, -24);
    this.scene.add(rim);
  }
  addSky() {
    const sky = new THREE.Mesh(new THREE.SphereGeometry(160, 32, 20), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false,
      vertexShader: 'varying vec3 vWorld; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vWorld=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: 'varying vec3 vWorld; void main(){ float h=normalize(vWorld).y; vec3 a=vec3(0.35,0.51,0.75); vec3 b=vec3(0.83,0.72,0.83); vec3 c=vec3(0.98,0.78,0.69); float t=smoothstep(-0.2,0.85,h); vec3 col=mix(b,a,t); col=mix(c,col,smoothstep(-0.15,0.4,h)); gl_FragColor=vec4(col,1.0); }'
    }));
    this.scene.add(sky);
    const stars = new THREE.BufferGeometry();
    const positions = [];
    for (let i=0;i<600;i++) { const y=THREE.MathUtils.randFloat(18,100), a=Math.random()*Math.PI*2, r=THREE.MathUtils.randFloat(65,145); positions.push(Math.cos(a)*r,y,Math.sin(a)*r); }
    stars.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
    this.scene.add(new THREE.Points(stars,new THREE.PointsMaterial({color:'#fff3df',size:.28,transparent:true,opacity:.8,sizeAttenuation:true})));
    this.clouds = new THREE.Group(); this.scene.add(this.clouds);
    for(let i=0;i<32;i++){
      const g=new THREE.Group(); const x=THREE.MathUtils.randFloatSpread(110),z=THREE.MathUtils.randFloatSpread(110),y=THREE.MathUtils.randFloat(10,26);
      for(let j=0;j<5;j++){const m=new THREE.Mesh(new THREE.SphereGeometry(THREE.MathUtils.randFloat(1.3,2.7),10,8),new THREE.MeshBasicMaterial({color:i%3===0?'#ffe9ee':'#ffffff',transparent:true,opacity:.29,depthWrite:false}));m.position.set(j*1.65-3.1,Math.sin(j)*.45,Math.cos(j*2)*.5);m.scale.y=.48;g.add(m);}
      g.position.set(x,y,z);g.userData.speed=THREE.MathUtils.randFloat(.12,.28);this.clouds.add(g);
    }
  }
  loadMapBackground(){
    this.mapBackground=null;
    new GLTFLoader().load('/assets/models/starlight-map.glb', gltf=>{
      const model=gltf.scene;
      model.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
      const box=new THREE.Box3().setFromObject(model);
      const size=box.getSize(new THREE.Vector3());
      const center=box.getCenter(new THREE.Vector3());
      const max=Math.max(size.x,size.y,size.z)||1;
      model.position.sub(center);
      model.scale.setScalar(120/max);
      model.position.y=-size.y*60/max;
      model.rotation.y=-0.18;
      this.mapBackground=model;
      this.scene.add(model);
    },undefined,e=>console.warn('Main world map GLB failed to load',e));
  }
  resize(){const w=window.innerWidth,h=window.innerHeight;this.camera.aspect=w/h;this.camera.updateProjectionMatrix();this.renderer.setSize(w,h,false);}
  orbit(dx,dy){this.targetYaw-=dx*.006;this.targetPitch=THREE.MathUtils.clamp(this.targetPitch+dy*.004,-.05,.8);}
  zoom(delta){this.targetDistance=THREE.MathUtils.clamp(this.targetDistance+delta*.012,6,19);}
  update(dt){
    if(this.player){
      const p=this.player.position;
      this.cameraYaw=THREE.MathUtils.lerp(this.cameraYaw,this.targetYaw,.08);this.cameraPitch=THREE.MathUtils.lerp(this.cameraPitch,this.targetPitch,.08);this.cameraDistance=THREE.MathUtils.lerp(this.cameraDistance,this.targetDistance,.08);
      const horizontal=this.cameraDistance*Math.cos(this.cameraPitch);
      const desired=new THREE.Vector3(p.x+Math.sin(this.cameraYaw)*horizontal,p.y+4.4+this.cameraDistance*Math.sin(this.cameraPitch),p.z+Math.cos(this.cameraYaw)*horizontal);
      this.camera.position.lerp(desired,.09);this.camera.lookAt(p.x,p.y+1.6,p.z);
    }
    this.clouds.children.forEach(c=>{c.position.x+=c.userData.speed*dt;if(c.position.x>70)c.position.x=-70;});
    this.renderer.render(this.scene,this.camera);
  }
}

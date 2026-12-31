import * as THREE from 'three';
const material=(color,roughness=.7,metalness=0,emissive=null)=>new THREE.MeshStandardMaterial({color,roughness,metalness,...(emissive?{emissive,emissiveIntensity:.3}:{})});
function part(parent,geo,mat,x,y,z){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
export class CharacterRig{
 constructor(scene){this.scene=scene;this.root=new THREE.Group();this.root.position.set(0,0,3.8);scene.add(this.root);this.body=new THREE.Group();this.root.add(this.body);this.wingPivot=new THREE.Group();this.body.add(this.wingPivot);this.build();this.companion=this.makeCompanion();this.companion.position.set(-1.35,.2,1.3);this.root.add(this.companion);this.walk=0;this.isWalking=false;this.flying=false;this.transformed=false;this.outfit='Rose academy';this.wingStyle='Starlight';}
 build(){
  const skin=material('#ffe0d2'),hair=material('#6c527c'),cloth=material('#f19abf'),gold=material('#dfbf71',.35,.65),boot=material('#b7769c');
  const head=part(this.body,new THREE.SphereGeometry(.48,16,12),skin,0,2.38,0);head.scale.set(.84,1,.8);
  part(this.body,new THREE.SphereGeometry(.5,14,10),hair,0,2.62,-.13).scale.set(.9,.68,.85);
  // bangs and long locks
  for(let i=0;i<5;i++){const b=part(this.body,new THREE.SphereGeometry(.22,9,7),hair,-.34+i*.17,2.55,.31);b.scale.set(.55,1.2,.5);}
  for(let s of [-1,1]){const lock=part(this.body,new THREE.CapsuleGeometry(.15,.82,4,8),hair,s*.39,1.94,-.02);lock.rotation.z=s*-.1;}
  // anime eyes, tiny lashes
  for(let s of [-1,1]){part(this.body,new THREE.SphereGeometry(.075,10,8),material('#574563'),s*.19,2.39,.4);part(this.body,new THREE.SphereGeometry(.026,8,6),material('#fff3e8'),s*.17,2.42,.46);}
  part(this.body,new THREE.ConeGeometry(.11,.18,6),skin,0,1.8,0).rotation.x=Math.PI;
  const torso=part(this.body,new THREE.SphereGeometry(.42,12,10),cloth,0,1.65,0);torso.scale.set(.8,1.18,.58);
  part(this.body,new THREE.ConeGeometry(.72,.72,8),cloth,0,1.14,0).rotation.x=Math.PI;
  const sash=part(this.body,new THREE.TorusGeometry(.23,.055,6,16),gold,0,1.59,.23);sash.scale.set(1.25,1.2,.5);
  for(let s of [-1,1]){const arm=part(this.body,new THREE.CapsuleGeometry(.12,.52,4,8),skin,s*.39,1.67,0);arm.rotation.z=s*-.35;const sleeve=part(this.body,new THREE.ConeGeometry(.17,.43,8),cloth,s*.42,1.78,0);sleeve.rotation.z=s*-.35;
    const leg=part(this.body,new THREE.CapsuleGeometry(.14,.55,4,8),material('#f3c1cf'),s*.17,.65,0);const shoe=part(this.body,new THREE.SphereGeometry(.19,9,7),boot,s*.17,.22,.11);shoe.scale.set(.75,.55,1.2);}
  // wings with opalescent surfaces and delicate gold ribs
  this.wingMeshes=[];
  for(let s of [-1,1]){const shape=new THREE.Shape();shape.moveTo(0,0);shape.quadraticCurveTo(s*.1,1.05,s*.5,1.2);shape.quadraticCurveTo(s*1.35,.82,s*1.12,.08);shape.quadraticCurveTo(s*.7,-.3,0,0);const geo=new THREE.ShapeGeometry(shape,16);const wing=part(this.wingPivot,geo,new THREE.MeshPhysicalMaterial({color:'#d9c8ff',emissive:'#8166cc',emissiveIntensity:.14,transparent:true,opacity:.76,side:THREE.DoubleSide,roughness:.22,metalness:.18,clearcoat:1}),s*.23,1.8,-.25);wing.rotation.y=s*.15;wing.rotation.z=s*.1;this.wingMeshes.push(wing);
    const rib=part(this.wingPivot,new THREE.TorusGeometry(.56,.018,5,24,Math.PI*1.15),material('#e8cf8d',.25,.7),s*.61,2.38,-.2);rib.scale.set(1.2,1.3,.15);rib.rotation.z=s*.24;}
  // wand held out, crystal star tip
  const wand=part(this.body,new THREE.CylinderGeometry(.035,.07,.95,6),material('#e7c471',.3,.7),.53,1.34,.12);wand.rotation.z=-.42;part(this.body,new THREE.OctahedronGeometry(.2),material('#fff0ad',.2,.2,'#ffd44a'),.78,1.77,.12);
  this.setOutfit(this.outfit);
 }
 makeCompanion(){const g=new THREE.Group();const orange=material('#efaa70'),cream=material('#fff0d6'),gold=material('#ebce88',.3,.5);part(g,new THREE.SphereGeometry(.38,12,9),orange,0,.43,0).scale.set(1.2,.8,.75);part(g,new THREE.SphereGeometry(.27,12,9),orange,.27,.68,-.08);for(let s of [-1,1]){const ear=part(g,new THREE.ConeGeometry(.13,.42,6),orange,.22+s*.18,.97,-.08);ear.rotation.z=s*-.2;part(g,new THREE.SphereGeometry(.035,8,6),material('#493d55'),.43,.72,.15);part(g,new THREE.SphereGeometry(.08,8,6),cream,-.3,.52,-.03);}const tail=part(g,new THREE.TorusGeometry(.25,.095,6,12),orange,-.48,.57,-.03);tail.rotation.y=.4;part(g,new THREE.OctahedronGeometry(.08),gold,0,1.18,0);return g;}
 setOutfit(name){this.outfit=name;const colors={'Rose academy':'#f19abf','Moon silk':'#8c8ed1','Forest bloom':'#79bc8c','Valkyrie':'#d6a35c'};this.body.children.forEach(o=>{if(o.material?.color&&o.geometry?.type==='SphereGeometry'&&o.position.y>1&&o.position.y<2.1)o.material.color.set(colors[name]||colors['Rose academy']);});}
 setWings(style){this.wingStyle=style;const opts={Starlight:['#d9c8ff','#8166cc'],Rainbow:['#fdc2e0','#de75b6'],Filigree:['#f0d98f','#bb8a35'],Forest:['#b8f1ba','#4f9d79'],Crystal:['#98e8f3','#3c9fce']};const [base,glow]=opts[style]||opts.Starlight;this.wingMeshes.forEach(w=>{w.material.color.set(base);w.material.emissive.set(glow);});}
 setTransform(on){this.transformed=on;this.setOutfit(on?'Valkyrie':'Rose academy');this.setWings(on?'Crystal':'Starlight');}
 update(dt,time){this.walk+=dt*(this.isWalking?9:2);this.body.position.y=(this.flying?1.2:0)+Math.sin(time*(this.isWalking?10:2.2))*(this.isWalking?.07:.025);this.body.rotation.z=this.isWalking?Math.sin(this.walk)*.045:0;this.wingPivot.rotation.z=Math.sin(time*8)*.055;this.wingPivot.scale.x=this.flying?1.15:1;this.companion.position.set(-1.25+Math.sin(time*1.4)*.22,.22+Math.sin(time*3)*.1,1.2+Math.cos(time*1.5)*.24);this.companion.rotation.y=Math.sin(time)*.2;}
}

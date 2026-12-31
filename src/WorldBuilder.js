import * as THREE from 'three';

export const ISLANDS = [
  {id:'prism',name:'Prism Spires',short:'Prism Spires',x:0,z:0,color:'#f4a8cc',kind:'castle',unlock:0,tag:'ACADEMY HEART'},
  {id:'greenhouse',name:'Celestial Greenhouse',short:'Greenhouse',x:-18,z:-7,color:'#8ecf9e',kind:'greenhouse',unlock:1,tag:'BOTANY • ALCHEMY'},
  {id:'arena',name:'Cloud Arena',short:'Cloud Arena',x:19,z:-11,color:'#f0bd83',kind:'arena',unlock:4,tag:'AERIAL TRIAL'},
  {id:'observatory',name:'Starlight Observatory',short:'Observatory',x:-11,z:-24,color:'#c4a4ed',kind:'observatory',unlock:3,tag:'ASTRAL STUDIES'},
  {id:'market',name:'Skyport Market',short:'Skyport Market',x:18,z:13,color:'#efc88b',kind:'market',unlock:5,tag:'TRADERS’ ROW'},
  {id:'dorms',name:'Starlight Dorms',short:'Starlight Dorms',x:-17,z:14,color:'#ec9fac',kind:'dorms',unlock:2,tag:'YOUR NEW HOME'},
  {id:'falls',name:'Whispering Falls',short:'Whispering Falls',x:2,z:-31,color:'#88d4df',kind:'falls',unlock:7,tag:'COMPANION GLADE'},
  {id:'ruins',name:'Twilight Ruins',short:'Twilight Ruins',x:32,z:-30,color:'#8778c7',kind:'ruins',unlock:11,tag:'THE RIFT'},
  {id:'caverns',name:'Crystal Caverns',short:'Crystal Caverns',x:-34,z:0,color:'#85cfdf',kind:'caverns',unlock:9,tag:'GEM DEPOSIT'},
];
const mat=(color,roughness=.85,metalness=0)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
function mesh(geo,material,parent,x=0,y=0,z=0){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function cylinder(r1,r2,h,m,p,x,y,z,n=8){return mesh(new THREE.CylinderGeometry(r1,r2,h,n),m,p,x,y,z);}
function crystal(p,x,y,z,color,scale=1){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.z=(Math.random()-.5)*.24;p.add(g);const c=mesh(new THREE.OctahedronGeometry(scale,0),new THREE.MeshStandardMaterial({color,emissive:color,emissiveIntensity:.42,roughness:.2,metalness:.18}),g,0,scale*.65,0);c.scale.set(.65,1.3,.65);mesh(new THREE.ConeGeometry(scale*.34,scale*.9,5),mat(color,.25,.15),g,0,scale*1.72,0);return g;}
function tree(p,x,z,color='#72a980',scale=1){const t=new THREE.Group();t.position.set(x,0,z);p.add(t);cylinder(.14,.28,1.55,mat('#775c62'),t,0,.78,0,7);for(let i=0;i<3;i++){const crown=mesh(new THREE.IcosahedronGeometry(.9-i*.12,1),mat(color),t,(i%2-.5)*.42,1.25+i*.42,(i-1)*.12);crown.scale.set(1,.9,1);}}
function makeIsland(scene,data,index){
  const root=new THREE.Group();root.position.set(data.x,0,data.z);root.userData.island=data;scene.add(root);
  const top=mat(index===0?'#ead8d6':data.color);const earth=mat(index===7?'#453e66':'#514c73');
  mesh(new THREE.CylinderGeometry(8,5.2,2.4,11,1),earth,root,0,-1.45,0);
  mesh(new THREE.CylinderGeometry(8.15,7.8,.34,11),mat('#8c7892'),root,0,-.25,0);
  mesh(new THREE.CylinderGeometry(7.85,7.7,.28,11),top,root,0,-.03,0);
  for(let i=0;i<6;i++){let a=i*Math.PI/3+.2;mesh(new THREE.ConeGeometry(.9,3.8,5),earth,root,Math.cos(a)*5.7,-3.15,Math.sin(a)*5.7).rotation.z=Math.PI;}
  // soft underside cloud tufts
  const cloudMat=new THREE.MeshBasicMaterial({color:'#fff1fa',transparent:true,opacity:.35,depthWrite:false});
  for(let i=0;i<8;i++){const a=i*Math.PI/4;const c=mesh(new THREE.SphereGeometry(1.05,9,7),cloudMat,root,Math.cos(a)*6,-2.5,Math.sin(a)*6);c.scale.set(1,.48,1);}
  if(data.kind==='castle'){
    const cream=mat('#fff0dc'), rose=mat('#ef9bbd'), gold=mat('#d6ad61',.3,.65), roof=mat('#9e648f');
    // plaza and heart fountain
    mesh(new THREE.CylinderGeometry(2.9,2.9,.12,12),mat('#f9eee7'),root,0,.14,0);
    cylinder(.62,.85,.85,mat('#d6c6d8'),root,0,.55,0,10);crystal(root,0,1.45,0,'#ffb9e2',.74);
    for(let i=0;i<5;i++){let a=i*Math.PI*2/5;let x=Math.cos(a)*3.9,z=Math.sin(a)*3.9;
      mesh(new THREE.BoxGeometry(2.1,2.8,1.8),cream,root,x,1.25,z);
      cylinder(.7,.82,.6,roof,root,x,2.95,z,8);mesh(new THREE.ConeGeometry(.65,1.8,7),gold,root,x,4.05,z);
      crystal(root,x,5,z,i%2?'#a9e3ff':'#ffb8df',.55);
    }
    mesh(new THREE.BoxGeometry(3.2,3.7,2.2),rose,root,0,1.75,-1.7);mesh(new THREE.ConeGeometry(1.55,2.5,6),roof,root,0,4.7,-1.7);crystal(root,0,6,-1.7,'#adf0ff',.7);
    // arches around plaza
    for(let i=0;i<4;i++){let a=i*Math.PI/2+.5;let arch=new THREE.Mesh(new THREE.TorusGeometry(1.05,.11,8,20,Math.PI),gold);arch.position.set(Math.cos(a)*6,.45,Math.sin(a)*6);arch.rotation.y=-a;root.add(arch);}
    for(let i=0;i<4;i++){let a=i*1.57;tree(root,Math.cos(a)*6,Math.sin(a)*6,'#efabc8',.8);}
  } else if(data.kind==='greenhouse'){
    const glass=new THREE.MeshStandardMaterial({color:'#a9e8d0',transparent:true,opacity:.32,roughness:.15,metalness:.1,side:THREE.DoubleSide});
    const dome=mesh(new THREE.SphereGeometry(4.2,18,10,0,Math.PI*2,0,Math.PI/2),glass,root,0,.12,0);dome.scale.y=.8;
    for(let i=0;i<8;i++){let a=i*Math.PI/4;const stem=mesh(new THREE.CylinderGeometry(.035,.035,3.3,5),mat('#d3d2c0'),root,Math.cos(a)*3,.8,Math.sin(a)*3);stem.rotation.z=Math.cos(a)*.5;stem.rotation.x=-Math.sin(a)*.5;}
    for(let i=0;i<10;i++){let a=i*2.4;crystal(root,Math.sin(a)*3,.3,Math.cos(a)*3,['#ff8fce','#abf39c','#7ce6f0'][i%3],.38+Math.random()*.25);}
    cylinder(2.1,2.3,.2,mat('#b9e8d7'),root,0,.2,0,12);
  } else if(data.kind==='observatory'){
    cylinder(3.1,3.5,.4,mat('#bdaea9'),root,0,.35,0,12);const dome=mesh(new THREE.SphereGeometry(2.65,14,9,0,Math.PI*2,0,Math.PI/2),mat('#6a6796',.4,.4),root,0,.55,0);dome.scale.y=.72;
    cylinder(1.4,1.5,1.7,mat('#ebe0ce'),root,0,1.3,0,10);const tube=mesh(new THREE.CylinderGeometry(.22,.3,3.1,10),mat('#d6ad61',.3,.75),root,0,2.5,0);tube.rotation.z=-.55;
    const ring=mesh(new THREE.TorusGeometry(2.25,.075,8,40),mat('#e4bd70',.28,.8),root,0,1.3,0);ring.rotation.x=Math.PI/2.5;ring.userData.spin=true;
    for(let i=0;i<3;i++)crystal(root,Math.cos(i*2.1)*4,.3,Math.sin(i*2.1)*4,'#ad9cf7',.38);
  } else if(data.kind==='arena'){
    cylinder(4.6,4.8,.55,mat('#decab5'),root,0,.3,0,12);const ring=mesh(new THREE.TorusGeometry(4.8,.18,8,32),mat('#e6b958',.3,.65),root,0,.65,0);ring.rotation.x=Math.PI/2;
    for(let i=0;i<6;i++){let a=i*Math.PI/3;const pillar=cylinder(.28,.4,2.4,mat('#f1d7b4'),root,Math.cos(a)*4,.9,Math.sin(a)*4,8);crystal(root,Math.cos(a)*4,2.3,Math.sin(a)*4,'#ffe19b',.3);}
    for(let i=0;i<4;i++){let f=mesh(new THREE.BoxGeometry(.8,2,.08),mat(i%2?'#d881ac':'#8c8ed5'),root,(i-1.5)*1.5,2,-4.9);f.rotation.z=-.2;}
  } else if(data.kind==='market'){
    for(let i=0;i<4;i++){let x=-4+i*2.6;mesh(new THREE.BoxGeometry(1.8,1.6,1.35),mat(i%2?'#b4836d':'#d2aa84'),root,x,.8,-1);const aw=mesh(new THREE.ConeGeometry(1.25,.85,4),mat(['#d987a9','#87a8d1','#edc775','#8ec6aa'][i]),root,x,2,-1);aw.rotation.y=Math.PI/4;}
    cylinder(1.5,1.8,3.3,mat('#c6ae8f'),root,-3,.9,3,9);const roof=mesh(new THREE.ConeGeometry(1.8,1.8,8),mat('#876a8c'),root,-3,3.45,3);roof.rotation.y=.3;
    for(let i=0;i<2;i++){let bl=mesh(new THREE.BoxGeometry(6,.22,.5),mat('#856a5c'),root,0,.1,i*1.3-2);}
    // little airship
    const ship=new THREE.Group();ship.position.set(1,2,3);root.add(ship);const hull=mesh(new THREE.SphereGeometry(.9,12,8),mat('#c48e76'),ship);hull.scale.set(1.8,.48,.75);const balloon=mesh(new THREE.SphereGeometry(.65,12,8),mat('#e9c2ce'),ship,0,1,0);balloon.scale.set(1.2,1.5,1);
  } else if(data.kind==='dorms'){
    for(let i=0;i<3;i++){let x=-3+i*3;mesh(new THREE.BoxGeometry(2.2,2.7,2),mat('#f2ddd8'),root,x,1.1,-1+i%2*2);const r=mesh(new THREE.ConeGeometry(1.65,1.8,5),mat(i===1?'#8f769b':'#d68fa9'),root,x,3.2,-1+i%2*2);r.rotation.y=.4;}
    cylinder(.5,.75,5.2,mat('#e5d4cb'),root,2.8,2,3.1,9);mesh(new THREE.ConeGeometry(1.1,1.6,8),mat('#88709d'),root,2.8,5.3,3.1);
    for(let i=0;i<5;i++)tree(root,-5+i*2.4,4,i%2?'#eaa9b9':'#8eba9d',.58);
  } else if(data.kind==='falls'){
    const water=new THREE.MeshStandardMaterial({color:'#8ce8ef',transparent:true,opacity:.78,emissive:'#38c8e8',emissiveIntensity:.32,roughness:.2});
    for(let i=0;i<3;i++){const w=mesh(new THREE.BoxGeometry(1.3,4.3,.16),water,root,-2+i*2,.3,-5.5);w.position.y=-1.2;}
    for(let i=0;i<9;i++)crystal(root,Math.cos(i*2.4)*4,.3,Math.sin(i*2.4)*4,i%2?'#a9f3ea':'#a7c7ff',.32);
    for(let i=0;i<3;i++)tree(root,-4+i*4,2,'#769d78',1.05);
    const gaz=mesh(new THREE.CylinderGeometry(1.5,1.7,.3,9),mat('#e5d3c3'),root,0,.4,0);cylinder(.11,.12,1.6,mat('#dac394'),root,0,1,0,7);
  } else if(data.kind==='ruins'){
    const ruin=mat('#88819d');for(let i=0;i<3;i++){let x=-3+i*3;const p=cylinder(.25,.36,3.4,ruin,root,x,1.5,-1,7);p.rotation.z=(i-1)*-.1;}
    const arch=mesh(new THREE.TorusGeometry(3.1,.24,8,24,Math.PI),mat('#aaa3c1'),root,0,2.1,-1);arch.rotation.z=Math.PI;
    const portal=new THREE.Mesh(new THREE.CircleGeometry(2.1,32),new THREE.MeshBasicMaterial({color:'#b277ff',transparent:true,opacity:.74,side:THREE.DoubleSide}));portal.position.set(0,2,-1);root.add(portal);
    const edge=mesh(new THREE.TorusGeometry(2.15,.12,8,32),new THREE.MeshStandardMaterial({color:'#a99aff',emissive:'#893fff',emissiveIntensity:1.6}),root,0,2,-.92);edge.rotation.y=Math.PI/2;
    for(let i=0;i<4;i++){const b=mesh(new THREE.DodecahedronGeometry(.48),mat('#8b82ad'),root,Math.cos(i*1.6)*4,1.5+Math.sin(i)*1.3,Math.sin(i*1.6)*2);b.userData.float=true;b.userData.phase=i;}
  } else if(data.kind==='caverns'){
    for(let i=0;i<13;i++)crystal(root,Math.cos(i*2.39)*(2.1+(i%3)),.25,Math.sin(i*2.39)*(2.1+(i%3)),['#78e6f4','#c790fa','#ffa8dd'][i%3],.5+(i%4)*.14);
    const bridge=mesh(new THREE.BoxGeometry(7,.25,1),mat('#9f7e6a'),root,0,.5,0);bridge.rotation.y=.25;
    for(let i=0;i<3;i++){const support=cylinder(.08,.14,2,mat('#826657'),root,-2+i*2,.1,.5);}
  }
  // connecting ribbon bridges suggest a traversable connected sky map
  if(index>0){const prev=ISLANDS[index-1],dx=data.x-prev.x,dz=data.z-prev.z,len=Math.hypot(dx,dz);const bridge=mesh(new THREE.BoxGeometry(len*.39,.18,.7),mat('#d8bfaa'),root,-dx*.32,.02,-dz*.32);bridge.rotation.y=Math.atan2(dx,dz);}
  return root;
}
export class WorldBuilder {
  constructor(scene, options={}){this.scene=scene;this.islands=[];if(options.procedural!==false){ISLANDS.forEach((d,i)=>this.islands.push(makeIsland(scene,d,i)));}this.addParticles();}
  addParticles(){const count=600,positions=new Float32Array(count*3),colors=[];for(let i=0;i<count;i++){const a=Math.random()*Math.PI*2,r=THREE.MathUtils.randFloat(4,44);positions[i*3]=Math.cos(a)*r;positions[i*3+1]=THREE.MathUtils.randFloat(-1,15);positions[i*3+2]=Math.sin(a)*r;colors.push(1,.8+Math.random()*.18,1);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(positions,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));this.dust=new THREE.Points(g,new THREE.PointsMaterial({size:.11,vertexColors:true,transparent:true,opacity:.75,depthWrite:false}));this.scene.add(this.dust);}
  update(dt,t){this.dust.rotation.y+=dt*.012;this.islands.forEach(i=>i.traverse(o=>{if(o.userData.spin)o.rotation.z+=dt*.3;if(o.userData.float){o.position.y=1.5+Math.sin(t*1.4+o.userData.phase)*.38;o.rotation.y+=dt*.4;}}));}
}

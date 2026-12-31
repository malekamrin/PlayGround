import { THREE } from './SceneManager.js';
const toon = (color, extra={}) => new THREE.MeshToonMaterial({color, ...extra});
const locations = [
  {id:'prism',name:'Prism Spires',icon:'♜',x:0,z:0,color:'#e9bfd5',land:'#7186ad',detail:'A new constellation'},
  {id:'greenhouse',name:'Celestial Greenhouse',icon:'❀',x:-17,z:-10,color:'#72b995',land:'#688e81',detail:'An alchemist’s garden'},
  {id:'arena',name:'Cloud Arena',icon:'⚔',x:16,z:-11,color:'#e6b66d',land:'#857d9a',detail:'Flight of fancy'},
  {id:'observatory',name:'Starlight Observatory',icon:'☾',x:-17,z:12,color:'#7580b9',land:'#6d718f',detail:'Written in the stars'},
  {id:'market',name:'Skyport Market',icon:'⚓',x:17,z:12,color:'#c99467',land:'#7c786f',detail:'A little something extra'},
  {id:'dorms',name:'Starlight Dorms',icon:'⌂',x:-29,z:1,color:'#dda9bc',land:'#7987a0',detail:'Room for one more'},
  {id:'falls',name:'Whispering Falls',icon:'❧',x:29,z:1,color:'#75c9db',land:'#678f9d',detail:'A friend in the forest'},
  {id:'ruins',name:'Twilight Ruins',icon:'⚝',x:0,z:-26,color:'#9875bc',land:'#62617c',detail:'Heart of the rift'},
  {id:'caverns',name:'Crystal Caverns',icon:'♦',x:0,z:27,color:'#62c5d7',land:'#5c788c',detail:'Gather the starlight'}
];
function mesh(g,m,parent,x=0,y=0,z=0,sx=1,sy=1,sz=1){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o}
function crystal(parent,x,y,z,color,size=1){const m=toon(color,{emissive:color,emissiveIntensity:.28,flatShading:true});const c=mesh(new THREE.OctahedronGeometry(size,0),m,parent,x,y,z,.65,1.7,.65);c.rotation.z=.12;return c}
function tree(parent,x,z,color='#efb4cd',scale=1){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(scale);parent.add(g);mesh(new THREE.CylinderGeometry(.12,.18,1.4,6),toon('#765b69'),g,0,.6,0);for(let i=0;i<4;i++){let y=.85+i*.35;mesh(new THREE.IcosahedronGeometry(.55-i*.06,1),toon(color),g,(i%2?-.24:.18),y,0,1,.88,1)};for(let j=0;j<4;j++)mesh(new THREE.SphereGeometry(.05,6,5),toon('#ffe4a8',{emissive:'#ffcb91',emissiveIntensity:.4}),g,Math.sin(j*3)*.42,1.1+(j%2)*.4,Math.cos(j*3)*.42);return g}
function buildLandmark(group, loc){
 const gold=toon('#e9ca84',{metalness:.2}), rose=toon(loc.color), stone=toon('#c5b5c2'), dark=toon('#45415d');
 if(loc.id==='prism'){
   // central rose-gold academy, twin turrets and crystalline spires
   mesh(new THREE.BoxGeometry(3.7,1.8,2.4),rose,group,0,1.35,-1.2);mesh(new THREE.BoxGeometry(4.25,.25,2.8),gold,group,0,.55,-1.2);
   mesh(new THREE.ConeGeometry(2.5,1.5,4),toon('#c87eaa'),group,0,2.95,-1.2,1,1,.75).rotation.y=Math.PI/4;
   for(const x of [-1.85,1.85]){mesh(new THREE.CylinderGeometry(.58,.7,3.15,8),toon('#f2cedd'),group,x,2,-1.2);mesh(new THREE.ConeGeometry(.7,1.5,6),toon('#b87eb4'),group,x,4.25,-1.2);crystal(group,x,5.25,-1.2,'#aaf1ff',.38)}
   for(const z of [0,1.7]){mesh(new THREE.TorusGeometry(.45,.09,6,16),gold,group,0,.65,z,1,1,.6).rotation.x=Math.PI/2}
   mesh(new THREE.CylinderGeometry(.72,.9,.22,12),gold,group,0,.22,2.8);mesh(new THREE.SphereGeometry(.55,16,12),toon('#ff9fc8',{emissive:'#ff4baf',emissiveIntensity:.6}),group,0,.95,2.8);mesh(new THREE.CylinderGeometry(.9,.9,.16,12),toon('#9b82ab'),group,0,.12,2.8);
   for(let i=0;i<7;i++)crystal(group,Math.cos(i*6.28/7)*.8,.65+Math.sin(i*6.28/7)*.12,2.8+Math.sin(i*6.28/7)*.8,i%2?'#9defff':'#ffb4d8',.13);
   for(let i=0;i<5;i++)tree(group,-4+i*2,3.8,'#f1b5d0',.72);
 } else if(loc.id==='greenhouse'){
   mesh(new THREE.CylinderGeometry(3,3.4,.32,16),gold,group,0,.25,0);const dome=mesh(new THREE.SphereGeometry(2.7,16,10,0,Math.PI*2,0,Math.PI/2),toon('#9de0cb',{transparent:true,opacity:.55,side:THREE.DoubleSide}),group,0,.55,0,1,1.25,1);dome.material.depthWrite=false;
   for(let i=0;i<6;i++){const a=i*Math.PI/3;mesh(new THREE.CylinderGeometry(.055,.055,3.25,6),gold,group,Math.cos(a)*2.58,1.9,Math.sin(a)*2.58)}
   for(let i=0;i<9;i++)crystal(group,Math.cos(i*2.4)*1.8,.45,Math.sin(i*2.4)*1.8,['#8dffb7','#ffb5e3','#b6a0ff'][i%3],.2);
 } else if(loc.id==='arena'){
   for(let r=0;r<2;r++)mesh(new THREE.TorusGeometry(3.5-r*.55,.2,7,24),r?gold:stone,group,0,.55+r*.45,0,1,1,.75).rotation.x=Math.PI/2;
   for(let i=0;i<5;i++){let x=-2+i;mesh(new THREE.BoxGeometry(.82,.35,.82),toon(i%2?'#b9c8dc':'#e8c98f'),group,x,.75,Math.sin(i*2)*1.4)}
   for(let i=0;i<4;i++){let x=-3+i*2;mesh(new THREE.BoxGeometry(.08,2,.08),gold,group,x,1,0);mesh(new THREE.PlaneGeometry(.75,.5),toon(i%2?'#f29fbd':'#8ad9ed',{side:THREE.DoubleSide}),group,x,1.55,.04)}
 } else if(loc.id==='observatory'){
   mesh(new THREE.CylinderGeometry(2.5,2.6,.6,16),dark,group,0,.4,0);mesh(new THREE.SphereGeometry(2,16,12,0,Math.PI*2,0,Math.PI/2),toon('#827cb1'),group,0,.68,0);mesh(new THREE.CircleGeometry(2,16),toon('#475172'),group,0,.72,0).rotation.x=-Math.PI/2;
   mesh(new THREE.TorusGeometry(1.5,.065,7,32),gold,group,0,2,0).rotation.x=.7;mesh(new THREE.TorusGeometry(1.2,.055,7,32),toon('#b9a9df'),group,0,2,0).rotation.y=.8;mesh(new THREE.SphereGeometry(.22,12,10),toon('#ffdc8e',{emissive:'#ffc35f',emissiveIntensity:.6}),group,0,2,0);
 } else if(loc.id==='market'){
   for(let i=0;i<4;i++){let x=-2.7+i*1.8;mesh(new THREE.BoxGeometry(1.35,1.05,1),toon(i%2?'#b98465':'#dcad79'),group,x,.7,0);mesh(new THREE.ConeGeometry(1, .8,4),toon(['#d787a7','#7fb5b1','#e7c17f','#8a93be'][i]),group,x,1.6,0,1,1,.7).rotation.y=Math.PI/4;mesh(new THREE.BoxGeometry(.07,1.4,.07),gold,group,x-.62,.7,0)}
   mesh(new THREE.CylinderGeometry(.15,.25,3,8),toon('#b39773'),group,3,1.5,-1);for(let i=0;i<4;i++)mesh(new THREE.BoxGeometry(.12,1.6,.12),gold,group,3,3.1,-1).rotation.y=i*Math.PI/4;
 } else if(loc.id==='dorms'){
   mesh(new THREE.BoxGeometry(3.3,2.4,2),toon('#d2bfd0'),group,0,1.3,0);mesh(new THREE.ConeGeometry(2.2,1.6,4),toon('#665d83'),group,0,3.2,0,1,1,.8).rotation.y=Math.PI/4;mesh(new THREE.CylinderGeometry(.45,.55,4,8),toon('#ddc6d4'),group,0,3.8,-.5);mesh(new THREE.ConeGeometry(.56,1.4,8),gold,group,0,6.5,-.5);
 } else if(loc.id==='falls'){
   for(let i=0;i<3;i++){let x=-2+i*2;const water=mesh(new THREE.BoxGeometry(.65,3,.12),toon('#91e5f5',{transparent:true,opacity:.65}),group,x,1.25,-1.7);water.material.depthWrite=false;mesh(new THREE.CylinderGeometry(.65,.65,.14,16),toon('#83d8e8'),group,x,.2,-1.7)}
   for(let i=0;i<4;i++)tree(group,-3+i*2,2.5,i%2?'#d3dd9c':'#b4d8a0',.9);mesh(new THREE.CylinderGeometry(.9,1.1,.2,12),gold,group,0,.3,1.5);mesh(new THREE.ConeGeometry(1.5,1.1,8),toon('#cbbda8'),group,0,1,1.5);
 } else if(loc.id==='ruins'){
   for(let i=0;i<4;i++){let x=-3+i*2;mesh(new THREE.BoxGeometry(.45,2.8,.5),toon('#867c9a'),group,x,1.4,-1.2);mesh(new THREE.BoxGeometry(.68,.5,.7),stone,group,x,2.9,-1.2)}
   mesh(new THREE.TorusGeometry(1.25,.19,8,24),toon('#ab76ef',{emissive:'#8a40ff',emissiveIntensity:1.4}),group,0,2.1,-1.2);mesh(new THREE.CircleGeometry(1.06,20),toon('#603fb2',{emissive:'#3124a5',emissiveIntensity:1.1,side:THREE.DoubleSide}),group,0,2.1,-1.25);mesh(new THREE.CircleGeometry(.9,20),toon('#8065da',{transparent:true,opacity:.4,side:THREE.DoubleSide}),group,0,2.1,-1.24);
   for(let i=0;i<5;i++)mesh(new THREE.BoxGeometry(.7,.7,.7),dark,group,-3+i*1.5,.2,2.5).rotation.y=i*.7;
 } else {
   for(let i=0;i<9;i++){let a=i*2.4,r=1.5+(i%3)*.6;crystal(group,Math.cos(a)*r,.35,Math.sin(a)*r,['#69eeff','#d18cff','#ff83cd'][i%3],.27+(i%3)*.08)}
   for(let i=0;i<4;i++){mesh(new THREE.BoxGeometry(2.2,.22,.45),toon('#a07867'),group,-1.5+i,1.1+(i%2)*.5,-1+i*.7).rotation.y=-.35}
 }
}
export class WorldBuilder {
 constructor(scene){this.scene=scene;this.islands=[];this.islandMap={};this.time=0;this.makeSky();this.makeIslands();this.makeClouds();this.makeParticles()}
 makeSky(){const sky=new THREE.Mesh(new THREE.SphereGeometry(120,24,16),new THREE.MeshBasicMaterial({color:'#988dbd',side:THREE.BackSide}));this.scene.add(sky);const starMat=new THREE.MeshBasicMaterial({color:'#fff1d0'});for(let i=0;i<350;i++){const a=Math.random()*Math.PI*2, v=Math.random()*Math.PI, r=95;const s=new THREE.Mesh(new THREE.SphereGeometry(Math.random()*.045+.018,5,4),starMat);s.position.set(r*Math.sin(v)*Math.cos(a),r*Math.cos(v)+22,r*Math.sin(v)*Math.sin(a));this.scene.add(s)}
  const sun=new THREE.Mesh(new THREE.SphereGeometry(3,16,12),new THREE.MeshBasicMaterial({color:'#ffe4c4'}));sun.position.set(-38,29,-56);this.scene.add(sun);const glow=new THREE.PointLight('#ffcda8',22,100);glow.position.copy(sun.position);this.scene.add(glow);
 }
 makeIslands(){for(const loc of locations){const g=new THREE.Group();g.position.set(loc.x,loc.id==='prism'?0:-1.2,loc.z);this.scene.add(g);loc.group=g;
   mesh(new THREE.CylinderGeometry(5.1,2.7,1.8,9,1),toon(loc.land),g,0,-.75,0,1,1,1);
   mesh(new THREE.CylinderGeometry(5.15,4.6,.35,12),toon('#93a3bd'),g,0,.08,0);
   mesh(new THREE.CylinderGeometry(4.9,4.6,.18,12),toon(loc.id==='prism'?'#c7bed0':'#99a795'),g,0,.28,0);
   // grassy sculpted rim stones
   for(let i=0;i<12;i++){const a=i*Math.PI/6;mesh(new THREE.DodecahedronGeometry(.65,0),toon(i%2?'#64778d':'#8291a7'),g,Math.cos(a)*4.8,-.2,Math.sin(a)*4.8,.8,.55,.8)}
   // island underside floating shards
   for(let i=0;i<4;i++){const a=i*1.57;mesh(new THREE.ConeGeometry(.62,2.4,5),toon('#59617d'),g,Math.cos(a)*1.5,-2.1,Math.sin(a)*1.5,1,1.2,1).rotation.z=Math.PI}
   buildLandmark(g,loc);
   // stepping stones, blossom trees, scattered flora
   for(let i=0;i<8;i++){const a=i*6.28/8;const x=Math.cos(a)*3.85,z=Math.sin(a)*3.85;mesh(new THREE.IcosahedronGeometry(.22,0),toon(i%3?'#94b994':'#e8b3cc'),g,x,.4,z,1,1.4,1)}
   if(loc.id==='prism'||loc.id==='dorms'||loc.id==='falls')for(let i=0;i<4;i++)tree(g,Math.cos(i*1.57)*4.1,Math.sin(i*1.57)*4.1,'#efb4ce',.65);
   this.islands.push(loc);this.islandMap[loc.id]=loc;
  }}
 makeClouds(){this.clouds=[];const m=toon('#eee5fa',{transparent:true,opacity:.55});for(let i=0;i<28;i++){const g=new THREE.Group();g.position.set((Math.random()-.5)*80,Math.random()*20-5,(Math.random()-.5)*80);this.scene.add(g);for(let j=0;j<4;j++)mesh(new THREE.SphereGeometry(1,8,6),m,g,(j-1.5)*.8,Math.sin(j)*.2,0,1.2,.55,.8);this.clouds.push(g)}}
 makeParticles(){const count=300;const geo=new THREE.BufferGeometry(),pos=new Float32Array(count*3);for(let i=0;i<count;i++){pos[i*3]=(Math.random()-.5)*70;pos[i*3+1]=Math.random()*21-4;pos[i*3+2]=(Math.random()-.5)*70}geo.setAttribute('position',new THREE.BufferAttribute(pos,3));this.stardust=new THREE.Points(geo,new THREE.PointsMaterial({color:'#fff1c8',size:.075,transparent:true,opacity:.78}));this.scene.add(this.stardust)}
 teleport(id){const loc=this.islandMap[id];return loc}
 update(dt){this.time+=dt;this.stardust.rotation.y+=dt*.008;this.clouds.forEach((c,i)=>{c.position.x+=dt*(i%2?.08:-.06);if(c.position.x>45)c.position.x=-45;if(c.position.x< -45)c.position.x=45});for(const l of this.islands){const p=l.group.children.find(x=>x.geometry?.type==='TorusGeometry');if(p&&l.id==='ruins')p.rotation.z=this.time*.15}}
}
export { locations };

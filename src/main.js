import './style.css';
import * as THREE from 'three';
import { SceneManager } from './SceneManager.js';
import { WorldBuilder, ISLANDS } from './WorldBuilder.js';
import { CharacterRig } from './CharacterRig.js';
import { CombatSystem } from './CombatSystem.js';
import { HUD } from './HUD.js';
import { AudioEngine } from './AudioEngine.js';
import { SaveSystem } from './SaveSystem.js';

class Game {
  constructor() {
    this.save = SaveSystem.load();
    this.location = this.save.unlocked?.[0] || 'prism';
    this.sceneManager = new SceneManager(document.querySelector('#world'));
    this.world = new WorldBuilder(this.sceneManager.scene, { procedural: false });
    this.player = new CharacterRig(this.sceneManager.scene);
    this.sceneManager.player = this.player.root;
    this.combat = new CombatSystem(this.sceneManager.scene, this.player.root);
    this.audio = new AudioEngine();
    this.audio.track = new Audio('/assets/audio/moon-library-waltz.mp3');
    this.audio.track.loop = true;
    this.audio.track.volume = 0.42;
    this.hud = new HUD(this, document.querySelector('#hud'));
    this.keys = {};
    this.velocity = new THREE.Vector3();
    this.flight = false;
    this.drag = false;
    this.last = performance.now();
    this.bind();
    this.dismissBoot();
    this.createIntro();
    this.clock = new THREE.Clock();
    requestAnimationFrame(() => this.animate());
  }
  bind() {
    window.addEventListener('keydown', e => { this.keys[e.code] = true; if(e.repeat)return; if(e.code==='KeyE')this.attack(); if(e.code==='KeyR')this.burst(); if(e.code==='KeyQ')this.shield(); if(e.code==='KeyT')this.transform(); if(e.code==='KeyF')this.toggleFlight(); });
    window.addEventListener('keyup', e => this.keys[e.code] = false);
    const c = this.sceneManager.canvas;
    c.addEventListener('pointerdown', e => { this.drag=true; c.setPointerCapture(e.pointerId); this.px=e.clientX; this.py=e.clientY; });
    c.addEventListener('pointermove', e => { if(!this.drag)return; this.sceneManager.orbit(this.px-e.clientX,this.py-e.clientY); this.px=e.clientX; this.py=e.clientY; });
    c.addEventListener('pointerup', () => this.drag=false);
    c.addEventListener('wheel', e => { e.preventDefault(); this.sceneManager.zoom(e.deltaY); }, {passive:false});
  }
  dismissBoot(){
    const boot=document.querySelector('#boot');
    if(!boot)return;
    const dismiss=()=>{boot.classList.add('closing');setTimeout(()=>boot.remove(),900)};
    const video=boot.querySelector('video');
    if(video){video.play().catch(()=>{});video.addEventListener('error',dismiss,{once:true});}
    setTimeout(dismiss,3200);
  }
  createIntro(){
    const overlay=document.createElement('div'); overlay.className='intro-overlay fullscreen-intro';
    overlay.innerHTML=`<div class="intro-card"><button class="intro-close" aria-label="Close intro">×</button><video id="starlight-intro" autoplay muted playsinline preload="auto" poster="/assets/poster/starlight-fairy-academy-poster.jpg"><source src="/assets/video/starlight-fairy-academy-intro.mp4" type="video/mp4"></video><div class="intro-actions"><button class="gold-button intro-play">▶ REPLAY INTRO</button><button class="text-action intro-enter">ENTER ACADEMY</button></div></div>`;
    document.body.appendChild(overlay);
    const video=overlay.querySelector('video');
    video.play().catch(()=>{});
    overlay.querySelector('.intro-play').onclick=async()=>{try{video.currentTime=0;await video.play();}catch{}};
    overlay.querySelector('.intro-enter').onclick=()=>this.closeIntro(overlay);
    overlay.querySelector('.intro-close').onclick=()=>this.closeIntro(overlay);
    video.addEventListener('ended',()=>this.closeIntro(overlay));
  }
  closeIntro(overlay){overlay.classList.add('closing');setTimeout(()=>overlay.remove(),350);}
  objective(){const objs=['Meet the Moon Library','Visit the Blossom Garden','Collect three starlight gems','Train in the Cloud Arena','Study at the Observatory','Return to Prism Spires','Cross the Whispering Falls','Discover a new companion','Enter the Crystal Caverns','Reach the Twilight Ruins','Strengthen the Skyward Seal','Defeat the Rift Warden','Restore the Starlight'];return objs[Math.min(this.save.step,objs.length-1)];}
  objectiveText(){return 'Follow the glowing path and complete the next academy trial. Your journey is saved on this device.';}
  teleport(id){const island=ISLANDS.find(i=>i.id===id);if(!island)return;const open=this.save.unlocked.includes(id)||island.unlock<=this.save.step;if(!open)return this.hud.notify('This island is still sealed');this.location=id;if(!this.save.unlocked.includes(id))this.save.unlocked.push(id);this.player.root.position.set(island.x,0,island.z+3.8);this.saveNow(false);this.hud.closeModal();this.hud.notify(`Arrived at ${island.name}`);}
  attack(){if(this.combat.attack()){this.audio.sfx('attack');this.hud.notify('Starlight spell cast!');}}
  burst(){if(this.save.step<4)return this.hud.notify('Unlock this spell in Cloud Arena');this.attack();this.save.xp=Math.min(100,this.save.xp+8);this.saveNow(false);}
  shield(){this.hud.notify('Moon shield raised');}
  toggleFlight(){this.flight=!this.flight;this.player.flying=this.flight;this.hud.notify(this.flight?'Fairy flight active':'Fairy flight resting');}
  transform(){this.save.transformed=!this.save.transformed;this.player.setTransform(this.save.transformed);this.audio.sfx('transform');this.saveNow(false);this.hud.update();}
  interact(){this.hud.notify('Nothing nearby yet');}
  collectGem(){this.save.gems++;this.save.collections.gems++;this.saveNow(false);this.hud.update();this.hud.notify('Fairy crystal gem collected');}
  equip(category,value){if(category==='Outfits'){this.save.outfit=value;this.player.setOutfit(value);}if(category==='Wings'){this.save.wings=value;this.player.setWings(value);}if(category==='Companion')this.save.companion=value;this.saveNow(false);this.hud.notify(`${value} equipped`);}
  completeStep(){if(this.save.step<12){this.save.step++;this.save.xp=(this.save.xp+18)%100;if(this.save.xp===0)this.save.level++;const next=ISLANDS.find(i=>i.unlock===this.save.step);if(next&&!this.save.unlocked.includes(next.id)){this.save.unlocked.push(next.id);this.hud.notify(`${next.name} is now accessible`);}this.saveNow(false);this.hud.update();}else{this.combat.summonBoss(this.player.root.position.clone().add(new THREE.Vector3(0,0,-8)));this.hud.notify('The Rift Warden awakens');}}
  toggleAudio(){if(!this.audio.enabled){this.audio.toggle();this.audio.track.play().catch(()=>{});}else{this.audio.toggle();this.audio.track.pause();}this.hud.setAudio(this.audio.enabled);}
  saveNow(notify=true){SaveSystem.save(this.save);if(notify)this.hud.notify('Journey saved');}
  resetSave(){this.save=SaveSystem.reset();this.location='prism';this.player.root.position.set(0,0,3.8);this.hud.closeModal();this.hud.render();this.hud.bind();this.hud.notify('Journey reset');}
  updateMovement(dt){const forward=(this.keys.KeyW||this.keys.ArrowUp?1:0)-(this.keys.KeyS||this.keys.ArrowDown?1:0);const side=(this.keys.KeyD||this.keys.ArrowRight?1:0)-(this.keys.KeyA||this.keys.ArrowLeft?1:0);if(!forward&&!side){this.player.isWalking=false;return;}const yaw=this.sceneManager.cameraYaw;const v=new THREE.Vector3(side,0,-forward).normalize().applyAxisAngle(new THREE.Vector3(0,1,0),yaw);const speed=(this.keys.ShiftLeft||this.keys.ShiftRight?7.5:4)*dt;if(this.flight)v.y=2*dt;this.player.root.position.addScaledVector(v,speed);this.player.isWalking=true;this.player.root.rotation.y=Math.atan2(v.x,v.z);}
  animate(){const dt=Math.min(.033,this.clock.getDelta()),t=this.clock.elapsedTime;this.updateMovement(dt);this.player.update(dt,t);this.world.update(dt,t);this.combat.update(dt,t);this.sceneManager.update(dt);this.hud.update();requestAnimationFrame(()=>this.animate());}
}

new Game();

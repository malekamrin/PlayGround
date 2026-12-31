import * as THREE from 'https://esm.sh/three@0.170.0';

export class SceneManager {
  constructor(container) {
    this.container = container;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#a8a1d2');
    this.scene.fog = new THREE.FogExp2('#b1add6', 0.011);
    this.camera = new THREE.PerspectiveCamera(48, innerWidth / innerHeight, 0.1, 180);
    this.camera.position.set(0, 8.7, 14.5);
    this.camera.lookAt(0, 1, 0);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.18;
    container.appendChild(this.renderer.domElement);
    this.scene.add(new THREE.HemisphereLight('#dbe8ff', '#625c86', 2.05));
    const sun = new THREE.DirectionalLight('#ffe1b5', 3.15);
    sun.position.set(-9, 18, 10); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.left = -28; sun.shadow.camera.right = 28; sun.shadow.camera.top = 24; sun.shadow.camera.bottom = -24;
    sun.shadow.bias = -0.0002; this.scene.add(sun);
    const fill = new THREE.DirectionalLight('#b5bbff', 1.15); fill.position.set(12, 8, -8); this.scene.add(fill);
    this.clock = new THREE.Clock();
    addEventListener('resize', () => this.resize());
  }
  resize() { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); this.renderer.setSize(innerWidth, innerHeight); }
  render() { this.renderer.render(this.scene, this.camera); }
}

export { THREE };

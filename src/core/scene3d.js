import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function createStudioEnvMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#274863');

  const panelMat = new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide });
  const softMat = new THREE.MeshBasicMaterial({ color: '#8fd3ff', side: THREE.DoubleSide });

  const topPanel = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), panelMat);
  topPanel.position.set(0, 8, 0);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  const frontPanel = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), softMat);
  frontPanel.position.set(0, 2, 10);
  envScene.add(frontPanel);

  const sidePanel = new THREE.Mesh(new THREE.PlaneGeometry(12, 8), panelMat);
  sidePanel.position.set(10, 3, 0);
  sidePanel.rotation.y = -Math.PI / 2;
  envScene.add(sidePanel);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return envRT.texture;
}

export function createThreeStage(mount, camPos = [3.8, 3.1, 5.5], target = [0, 1.2, 0]) {
  mount.innerHTML = '';

  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#10263a');

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 120);
  camera.position.set(...camPos);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const envMap = createStudioEnvMap(renderer);
  scene.environment = envMap;
  scene.environmentIntensity = 1.1;

  mount.appendChild(renderer.domElement);

  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.enableDamping = true;
  orbit.target.set(...target);
  orbit.minDistance = 1.5;
  orbit.maxDistance = 25;

  scene.add(new THREE.HemisphereLight(0xeaf6ff, 0x2b4358, 2.2));

  const dirLight = new THREE.DirectionalLight(0xffffff, 3.2);
  dirLight.position.set(5, 8, 6);
  dirLight.castShadow = true;
  scene.add(dirLight);

  const fillLight = new THREE.DirectionalLight(0x9ad8ff, 1.2);
  fillLight.position.set(-6, 4, -5);
  scene.add(fillLight);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({ color: '#263e50', roughness: 0.85 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.22;
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.GridHelper(16, 32, 0x63859c, 0x355268);
  grid.position.y = -0.21;
  scene.add(grid);

  function resize() {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }

  function resetView() {
    camera.position.set(...camPos);
    orbit.target.set(...target);
    orbit.update();
  }

  function render() {
    orbit.update();
    renderer.render(scene, camera);
  }

  function dispose() {
    orbit.dispose();
    envMap.dispose();
    scene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
        else obj.material.dispose();
      }
    });
    renderer.dispose();
    mount.innerHTML = '';
  }

  resize();
  return { scene, camera, renderer, orbit, resize, resetView, render, dispose };
}

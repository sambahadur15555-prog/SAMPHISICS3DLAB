import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createSceneManager(mount, cameraPos = [4, 3, 6], targetPos = [0, 1, 0]) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#10263a');

  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(...cameraPos);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.innerHTML = '';
  mount.appendChild(renderer.domElement);

  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.enableDamping = true;
  orbit.target.set(...targetPos);
  orbit.minDistance = 1.5;
  orbit.maxDistance = 20;

  scene.add(new THREE.HemisphereLight(0xd9edff, 0x263342, 2));
  const dirLight = new THREE.DirectionalLight(0xffffff, 2.8);
  dirLight.position.set(5, 8, 6);
  dirLight.castShadow = true;
  scene.add(dirLight);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({ color: '#1c3142', roughness: 0.85 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.22;
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.GridHelper(16, 32, 0x5c7f96, 0x2c475a);
  grid.position.y = -0.21;
  scene.add(grid);

  const resize = () => {
    const w = mount.clientWidth;
    const h = mount.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };

  const observer = new ResizeObserver(resize);
  observer.observe(mount);
  resize();

  const resetView = () => {
    camera.position.set(...cameraPos);
    orbit.target.set(...targetPos);
    orbit.update();
  };

  const dispose = () => {
    observer.disconnect();
    orbit.dispose();
    scene.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
        else obj.material.dispose();
      }
    });
    renderer.dispose();
    mount.innerHTML = '';
  };

  return { scene, camera, renderer, orbit, resetView, dispose };
}

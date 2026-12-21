import * as THREE from 'three';

export function attachHandsOnControls({
  renderer,
  camera,
  orbit,
  screwMesh,
  dragTargets = [],
  onScrewToggle,
  onDragMove
}) {
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const plane = new THREE.Plane();
  const hitPoint = new THREE.Vector3();

  let activeDrag = null;
  let pointerDownPos = { x: 0, y: 0 };
  let screwTight = false;

  function setPointer(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function onPointerDown(e) {
    pointerDownPos = { x: e.clientX, y: e.clientY };
    setPointer(e);
    raycaster.setFromCamera(pointer, camera);

    if (screwMesh) {
      const screwHits = raycaster.intersectObject(screwMesh, true);
      if (screwHits.length > 0) {
        screwTight = !screwTight;
        screwMesh.rotation.y += screwTight ? Math.PI / 2 : -Math.PI / 2;
        onScrewToggle?.(screwTight);
        return;
      }
    }

    if (dragTargets.length > 0) {
      const hits = raycaster.intersectObjects(dragTargets, true);
      if (hits.length > 0) {
        activeDrag = hits[0].object;
        const camDir = new THREE.Vector3();
        camera.getWorldDirection(camDir);
        plane.setFromNormalAndCoplanarPoint(camDir, hits[0].point);
        orbit.enabled = false;
      }
    }
  }

  function onPointerMove(e) {
    if (!activeDrag) return;
    setPointer(e);
    raycaster.setFromCamera(pointer, camera);
    if (raycaster.ray.intersectPlane(plane, hitPoint)) {
      onDragMove?.(activeDrag, hitPoint);
    }
  }

  function onPointerUp(e) {
    if (activeDrag) {
      activeDrag = null;
      orbit.enabled = true;
    }
    const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    if (moved < 4 && screwMesh) {
      // Tap handled on down
    }
  }

  const dom = renderer.domElement;
  dom.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  return {
    isTight: () => screwTight,
    setTight: (val) => {
      screwTight = val;
      if (screwMesh) screwMesh.rotation.y = screwTight ? Math.PI / 2 : 0;
      onScrewToggle?.(screwTight);
    },
    dispose: () => {
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    }
  };
}

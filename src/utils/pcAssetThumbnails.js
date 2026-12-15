import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { resolveMeshPartId } from '../data/pcModelMapping';

const THUMB_PART_CONFIG = {
  mainboard: { viewDir: [0.55, 0.28, 1.0], padding: 1.28 },
  cpu: { viewDir: [0.55, 0.42, 1.0], padding: 1.32 },
  ram: { viewDir: [0.9, 0.35, 0.9], padding: 1.28 },
  ssd: { viewDir: [0.95, 0.65, 0.95], padding: 1.35 },
  psu: { viewDir: [0.9, 0.72, 0.95], padding: 1.32 },
};

let thumbnailPromise = null;

/**
 * Generates cached 3D PNG data-URL thumbnails for each installable component
 * directly from `public/models/pc.glb` using a temporary offscreen Three.js renderer.
 */
export function getPcPartThumbnails() {
  if (thumbnailPromise) return thumbnailPromise;

  thumbnailPromise = new Promise((resolve) => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      resolve({});
      return;
    }

    const size = 192;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        preserveDrawingBuffer: true,
      });
    } catch {
      resolve({});
      return;
    }

    renderer.setSize(size, size);
    renderer.setPixelRatio(1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.32;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmrem.dispose();

    const hemi = new THREE.HemisphereLight('#FFFFFF', '#393E52', 1.15);
    const key = new THREE.DirectionalLight('#FFFFFF', 1.9);
    key.position.set(4, 6, 5);
    const rim = new THREE.DirectionalLight('#9E9AFF', 0.95);
    rim.position.set(-4, -2, 3);
    scene.add(hemi, key, rim);

    const camera = new THREE.PerspectiveCamera(34, 1, 0.01, 100);
    const loader = new GLTFLoader();
    const modelUrl = `${import.meta.env.BASE_URL}models/pc.glb`;

    loader.load(
      modelUrl,
      (gltf) => {
        const root = gltf.scene;
        const rawBox = new THREE.Box3().setFromObject(root);
        const rawSize = rawBox.getSize(new THREE.Vector3());
        const rawCenter = rawBox.getCenter(new THREE.Vector3());
        const scale = 4.2 / (Math.max(rawSize.x, rawSize.y, rawSize.z) || 1);

        root.scale.setScalar(scale);
        root.position.set(-rawCenter.x * scale, -rawCenter.y * scale, -rawCenter.z * scale);
        scene.add(root);
        root.updateMatrixWorld(true);

        const meshesByPart = {};
        const allMeshes = [];

        root.traverse((obj) => {
          if (!obj.isMesh) return;
          const partId = resolveMeshPartId(obj.name);
          allMeshes.push(obj);
          if (!meshesByPart[partId]) meshesByPart[partId] = [];
          meshesByPart[partId].push(obj);

          // Enhance emissive glow visibility in thumbnails
          if (obj.material?.emissive && (obj.material.name === 'Emis.Roxo' || obj.material.name === 'Ems.Azul')) {
            obj.material = obj.material.clone();
            obj.material.emissiveIntensity = 1.85;
          }
        });

        const thumbnails = {};

        Object.entries(THUMB_PART_CONFIG).forEach(([partId, cfg]) => {
          const targets = meshesByPart[partId] || [];
          if (!targets.length) return;

          allMeshes.forEach((m) => {
            m.visible = false;
          });

          const partBox = new THREE.Box3();
          targets.forEach((m) => {
            m.visible = true;
            partBox.expandByObject(m);
          });

          const partCenter = partBox.getCenter(new THREE.Vector3());
          const partSize = partBox.getSize(new THREE.Vector3());
          const maxDim = Math.max(partSize.x, partSize.y, partSize.z) || 0.5;
          const fovRad = THREE.MathUtils.degToRad(camera.fov);
          const dist = (maxDim / (2 * Math.tan(fovRad / 2))) * cfg.padding;

          const dir = new THREE.Vector3(...cfg.viewDir).normalize();
          camera.position.copy(partCenter).addScaledVector(dir, dist);
          camera.lookAt(partCenter);
          camera.updateProjectionMatrix();

          renderer.clear();
          renderer.render(scene, camera);
          thumbnails[partId] = renderer.domElement.toDataURL('image/png');
        });

        // Dispose temporary offscreen resources immediately
        const seenTextures = new Set();
        allMeshes.forEach((m) => {
          m.geometry?.dispose();
          if (m.material) {
            if (m.material.map && !seenTextures.has(m.material.map)) {
              m.material.map.dispose();
              seenTextures.add(m.material.map);
            }
            m.material.dispose();
          }
        });
        envTarget.dispose();
        renderer.dispose();
        renderer.forceContextLoss?.();

        resolve(thumbnails);
      },
      undefined,
      () => {
        envTarget.dispose();
        renderer.dispose();
        renderer.forceContextLoss?.();
        resolve({});
      },
    );
  });

  return thumbnailPromise;
}

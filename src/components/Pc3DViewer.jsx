import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  Box,
  Cpu,
  Eye,
  Fan,
  Layers,
  Maximize2,
  Minimize2,
  MousePointerClick,
  Palette,
  Power,
  RotateCcw,
  Sparkles,
  Thermometer,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import {
  CAMERA_PRESETS,
  CASE_SHELL_MESHES,
  FAN_MESH_CONFIG,
  PART_META,
  POWER_IO_MESHES,
  RGB_MODES,
  getCustomExplodeOffset,
  resolveMeshPartId,
} from '../data/pcModelMapping';
import { POWER_WORKLOAD_PROFILES } from '../data/siskomData';

const BOOT_STEP_PART = ['psu', 'cpu', 'ram', 'ssd', 'mainboard'];

/**
 * Interactive 3D PC viewer & simulator powered by Three.js using `public/models/pc.glb`.
 * Supports 3D assembly raycasting, drag-and-drop onto slots, 10 spinning fans,
 * RGB & thermal lighting, exploded view, X-Ray casing, 3D airflow particles, and power flow.
 */
export default function Pc3DViewer({
  installedParts,
  selectedPartId,
  draggedPartId,
  animatingPartId,
  isBooting,
  bootStep,
  isPoweredOn,
  hasPsu,
  allInstalled,
  onAttemptInstall,
  onClearDropState,
  onPowerTest,
  onSelectPartFrom3D,
}) {
  const mountRef = useRef(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState(null);

  // Interactive 3D simulation states
  const [viewMode, setViewMode] = useState('assembly'); // 'assembly' | 'showcase'
  const [showcasePowered, setShowcasePowered] = useState(true);
  const [workloadId, setWorkloadId] = useState('belajar');
  const [rgbModeId, setRgbModeId] = useState('default');
  const [isExploded, setIsExploded] = useState(false);
  const [xrayCase, setXrayCase] = useState(false);
  const [showAirflow, setShowAirflow] = useState(true);
  const [showPowerFlow, setShowPowerFlow] = useState(true);
  const [activeCameraId, setActiveCameraId] = useState('isometric');
  const [isExpanded, setIsExpanded] = useState(false);

  const [hoveredInfo, setHoveredInfo] = useState(null);
  const [inspectedPartId, setInspectedPartId] = useState(null);

  const workload =
    POWER_WORKLOAD_PROFILES.find((item) => item.id === workloadId) || POWER_WORKLOAD_PROFILES[1];
  const rgbMode = RGB_MODES.find((item) => item.id === rgbModeId) || RGB_MODES[0];

  const effectivePowerOn =
    viewMode === 'showcase' ? isPoweredOn || showcasePowered : isPoweredOn;

  // Refs to keep Three.js animation loop synchronized with latest React state/callbacks
  const simStateRef = useRef({});
  simStateRef.current = {
    installedParts,
    selectedPartId,
    draggedPartId,
    animatingPartId,
    isBooting,
    bootStep,
    isPoweredOn,
    effectivePowerOn,
    hasPsu,
    allInstalled,
    viewMode,
    workload,
    rgbModeId,
    isExploded,
    xrayCase,
    showAirflow,
    showPowerFlow,
    inspectedPartId,
  };

  // Trigger camera transition from React controls
  const cameraRequestRef = useRef(null);
  const raycastDropRef = useRef(null);

  const handleSelectCamera = (presetId) => {
    const preset = CAMERA_PRESETS.find((c) => c.id === presetId);
    if (!preset) return;
    setActiveCameraId(presetId);
    cameraRequestRef.current = {
      position: new THREE.Vector3(...preset.position),
      target: new THREE.Vector3(...preset.target),
      progress: 0,
    };
  };

  const handlePowerButton3D = () => {
    if (viewMode === 'showcase' && !allInstalled) {
      setShowcasePowered((prev) => !prev);
      return;
    }
    if (!allInstalled || (!isPoweredOn && !isBooting)) {
      callbacksRef.current.onPowerTest?.();
    } else if (viewMode === 'showcase') {
      setShowcasePowered((prev) => !prev);
    }
  };

  const callbacksRef = useRef({});
  callbacksRef.current = {
    onAttemptInstall,
    onClearDropState,
    onPowerTest,
    onSelectPartFrom3D,
    onPowerClick3D: handlePowerButton3D,
  };

  const handleCycleRgb = () => {
    const idx = RGB_MODES.findIndex((m) => m.id === rgbModeId);
    const next = RGB_MODES[(idx + 1) % RGB_MODES.length];
    setRgbModeId(next.id);
  };

  // Main Three.js setup & render loop
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let disposed = false;
    let rafId = 0;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(2.75, 1.25, 4.7);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Studio & interior lighting
    const hemiLight = new THREE.HemisphereLight('#F6F7FF', '#2C2F3A', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFFFFF', 1.65);
    keyLight.position.set(4.5, 6.5, 5.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#A5A1FF', 0.75);
    rimLight.position.set(-4.5, 3.0, -3.5);
    scene.add(rimLight);

    // Dynamic internal RGB lights
    const rgbLightTop = new THREE.PointLight('#7D78E8', 0, 4.2, 1.5);
    rgbLightTop.position.set(0.1, 0.75, 0.45);
    scene.add(rgbLightTop);

    const rgbLightFront = new THREE.PointLight('#38BDF8', 0, 4.2, 1.5);
    rgbLightFront.position.set(1.4, -0.1, 0.35);
    scene.add(rgbLightFront);

    // Subtle studio floor disk & grid
    const floorGeo = new THREE.CircleGeometry(3.3, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#171920',
      roughness: 0.72,
      metalness: 0.15,
      transparent: true,
      opacity: 0.85,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -2.14;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const gridHelper = new THREE.GridHelper(6.6, 18, '#3B3F4E', '#252833');
    gridHelper.position.y = -2.135;
    scene.add(gridHelper);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.4;
    controls.maxDistance = 9.5;
    controls.maxPolarAngle = Math.PI * 0.85;
    controls.target.set(0.05, -0.05, 0);
    controls.update();

    // Cancel camera preset lerp if the user manually interacts
    const cancelPresetLerp = () => {
      cameraRequestRef.current = null;
    };
    controls.addEventListener('start', cancelPresetLerp);

    const modelPivot = new THREE.Group();
    scene.add(modelPivot);

    // Dynamic particle groups (Airflow & Power Delivery)
    const airflowGroup = new THREE.Group();
    scene.add(airflowGroup);
    const powerGroup = new THREE.Group();
    scene.add(powerGroup);

    // Collected mesh records & fan references
    const meshRecords = [];
    const fanRecords = [];
    const partDropProgress = {
      mainboard: 1,
      cpu: 1,
      ram: 1,
      ssd: 1,
      psu: 1,
      gpu: 1,
      case: 1,
    };
    let prevInstalledSet = new Set(simStateRef.current.installedParts);
    let prevAnimatingId = simStateRef.current.animatingPartId;
    let currentExplode = 0;
    let currentFanRadPerSec = 0;
    let hoveredPartLocal = null;

    // Airflow particle state
    const airflowParticles = [];
    const AIRFLOW_COUNT = 78;
    const airflowSphereGeo = new THREE.SphereGeometry(0.032, 8, 8);

    // Power pulse state
    const powerCurves = [];
    const powerOrbs = [];
    const powerTubeMeshes = [];
    const powerOrbGeo = new THREE.SphereGeometry(0.045, 10, 10);

    const buildPowerAndAirflow = (partCenters, modelBounds) => {
      const min = modelBounds.min;
      const max = modelBounds.max;

      // 1. Airflow particles entering from front (+X) to rear (-X) & top (+Y)
      for (let i = 0; i < AIRFLOW_COUNT; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: '#38BDF8',
          transparent: true,
          opacity: 0.85,
        });
        const dot = new THREE.Mesh(airflowSphereGeo, mat);
        const exhaustTop = i % 3 === 0;
        const laneY = THREE.MathUtils.lerp(min.y + 0.55, max.y - 0.35, (i % 9) / 8);
        const laneZ = THREE.MathUtils.lerp(min.z + 0.25, max.z - 0.25, ((i * 7) % 5) / 4);
        dot.userData = {
          t: Math.random(),
          speed: 0.32 + Math.random() * 0.22,
          laneY,
          laneZ,
          exhaustTop,
        };
        airflowGroup.add(dot);
        airflowParticles.push(dot);
      }

      // 2. Power delivery curves from PSU -> Mainboard -> CPU / RAM / SSD / GPU
      const psuCenter = partCenters.psu || new THREE.Vector3(-0.6, -1.3, 0.2);
      const mbCenter = partCenters.mainboard || new THREE.Vector3(0, 0.1, -0.18);
      const targets = [
        { key: 'mainboard', color: '#F79B59', pt: mbCenter.clone().add(new THREE.Vector3(0.45, 0.0, 0.08)) },
        { key: 'cpu', color: '#7D78E8', pt: partCenters.cpu || new THREE.Vector3(0, 0.45, 0.1) },
        { key: 'ram', color: '#F79B59', pt: partCenters.ram || new THREE.Vector3(0.6, 0.45, 0.12) },
        { key: 'ssd', color: '#38A779', pt: partCenters.ssd || new THREE.Vector3(1.1, -0.9, 0.12) },
        { key: 'gpu', color: '#38BDF8', pt: partCenters.gpu || new THREE.Vector3(-0.2, -0.45, 0.35) },
      ];

      targets.forEach((target) => {
        const mid = psuCenter
          .clone()
          .lerp(target.pt, 0.5)
          .add(new THREE.Vector3(0.15, 0.05, 0.12));
        const curve = new THREE.CatmullRomCurve3([psuCenter.clone(), mid, target.pt.clone()]);
        const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.012, 6, false);
        const tubeMat = new THREE.MeshBasicMaterial({
          color: target.color,
          transparent: true,
          opacity: 0.35,
        });
        const tube = new THREE.Mesh(tubeGeo, tubeMat);
        tube.userData.targetKey = target.key;
        powerGroup.add(tube);
        powerTubeMeshes.push(tube);
        powerCurves.push({ curve, targetKey: target.key, color: target.color });

        for (let k = 0; k < 2; k++) {
          const orbMat = new THREE.MeshBasicMaterial({
            color: target.color,
            transparent: true,
            opacity: 0.95,
          });
          const orb = new THREE.Mesh(powerOrbGeo, orbMat);
          orb.userData = {
            curve,
            targetKey: target.key,
            t: k * 0.5,
          };
          powerGroup.add(orb);
          powerOrbs.push(orb);
        }
      });
    };

    // Load pc.glb
    const loader = new GLTFLoader();
    const modelUrl = `${import.meta.env.BASE_URL}models/pc.glb`;

    loader.load(
      modelUrl,
      (gltf) => {
        if (disposed) return;

        const root = gltf.scene;
        const rawBox = new THREE.Box3().setFromObject(root);
        const rawSize = rawBox.getSize(new THREE.Vector3());
        const rawCenter = rawBox.getCenter(new THREE.Vector3());
        const maxDim = Math.max(rawSize.x, rawSize.y, rawSize.z) || 1;
        const scale = 4.2 / maxDim;

        root.scale.setScalar(scale);
        root.position.set(
          -rawCenter.x * scale,
          -rawCenter.y * scale,
          -rawCenter.z * scale,
        );
        modelPivot.add(root);
        modelPivot.updateMatrixWorld(true);

        // Adjust floor precisely beneath the model feet
        const normBox = new THREE.Box3().setFromObject(modelPivot);
        floorMesh.position.y = normBox.min.y - 0.01;
        gridHelper.position.y = normBox.min.y - 0.005;

        const partBoxes = {};
        const invParent = new THREE.Matrix4();
        const originWorld = new THREE.Vector3(0, 0, 0);
        const targetWorld = new THREE.Vector3();
        const originLocal = new THREE.Vector3();
        const targetLocal = new THREE.Vector3();

        const toParentLocalDelta = (mesh, offsetVec) => {
          if (!mesh.parent) return new THREE.Vector3(...offsetVec);
          invParent.copy(mesh.parent.matrixWorld).invert();
          originLocal.copy(originWorld).applyMatrix4(invParent);
          targetWorld.set(offsetVec[0], offsetVec[1], offsetVec[2]);
          targetLocal.copy(targetWorld).applyMatrix4(invParent);
          return targetLocal.sub(originLocal);
        };

        root.traverse((obj) => {
          if (!obj.isMesh) return;

          obj.castShadow = true;
          obj.receiveShadow = true;

          const partId = resolveMeshPartId(obj.name);
          const isPowerIo = POWER_IO_MESHES.has(obj.name);
          const isCaseShell = CASE_SHELL_MESHES.has(obj.name);
          const matName = obj.material?.name || '';
          const isAcrylic = matName === 'AcrilicoFans';
          const isEmisRoxo = matName === 'Emis.Roxo';
          const isEmisAzul = matName === 'Ems.Azul';

          // Clone material per mesh so hover/ghost/xray/RGB states don't bleed across parts
          const mat = obj.material.clone();
          if (isAcrylic) {
            mat.transparent = true;
            mat.opacity = 0.22;
            mat.transmission = 0.2;
            mat.roughness = 0.12;
            mat.depthWrite = false;
          }
          obj.material = mat;

          const explodeVec = getCustomExplodeOffset(obj.name, partId);
          const dropVec = PART_META[partId]?.dropOffset || [0, 0, 0];

          const record = {
            mesh: obj,
            partId,
            isPowerIo,
            isCaseShell,
            isAcrylic,
            isEmisRoxo,
            isEmisAzul,
            origColor: mat.color ? mat.color.clone() : new THREE.Color('#ffffff'),
            origEmissive: mat.emissive ? mat.emissive.clone() : new THREE.Color('#000000'),
            origEmissiveIntensity: mat.emissiveIntensity ?? 1,
            origOpacity: mat.opacity ?? 1,
            origTransparent: Boolean(mat.transparent),
            origDepthWrite: mat.depthWrite !== undefined ? mat.depthWrite : true,
            explodeLocalDelta: toParentLocalDelta(obj, explodeVec),
            dropLocalDelta: toParentLocalDelta(obj, dropVec),
          };
          meshRecords.push(record);

          if (FAN_MESH_CONFIG[obj.name]) {
            fanRecords.push({
              mesh: obj,
              ...FAN_MESH_CONFIG[obj.name],
            });
          }

          // Accumulate world bounds per logical part for power-flow targeting
          const meshBox = new THREE.Box3().setFromObject(obj);
          if (!partBoxes[partId]) {
            partBoxes[partId] = meshBox;
          } else {
            partBoxes[partId].union(meshBox);
          }
        });

        const partCenters = {};
        Object.entries(partBoxes).forEach(([k, b]) => {
          partCenters[k] = b.getCenter(new THREE.Vector3());
        });

        buildPowerAndAirflow(partCenters, normBox);
        setIsLoaded(true);
        setLoadProgress(100);
      },
      (xhr) => {
        if (disposed) return;
        if (xhr.total > 0) {
          setLoadProgress(Math.min(99, Math.round((xhr.loaded / xhr.total) * 100)));
        }
      },
      (err) => {
        if (disposed) return;
        console.error('Gagal memuat model pc.glb:', err);
        setLoadError('Model 3D pc.glb gagal dimuat. Pastikan file berada di public/models/pc.glb.');
      },
    );

    // Raycasting helpers
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    let pointerDownPos = null;

    const getHitRecord = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);

      const intersects = raycaster.intersectObjects(modelPivot.children, true);
      if (!intersects.length) return null;

      // Prefer non-shell / installable components if user hovers behind translucent X-ray or glass
      for (const hit of intersects) {
        const rec = meshRecords.find((r) => r.mesh === hit.object);
        if (!rec) continue;
        if (rec.isAcrylic && intersects.length > 1) continue;
        if (simStateRef.current.xrayCase && rec.isCaseShell && intersects.length > 1) continue;
        return rec;
      }
      return meshRecords.find((r) => r.mesh === intersects[0].object) || null;
    };

    // Expose raycast drop resolver to React container's onDrop
    raycastDropRef.current = (clientX, clientY, droppedPartId) => {
      const hit = getHitRecord(clientX, clientY);
      const st = simStateRef.current;
      if (hit && PART_META[hit.partId]?.installable) {
        callbacksRef.current.onAttemptInstall?.(hit.partId, droppedPartId);
        return;
      }
      // If dropped onto empty case/chassis before mainboard is installed, allow installing mainboard
      if (droppedPartId === 'mainboard' && !st.installedParts.includes('mainboard')) {
        callbacksRef.current.onAttemptInstall?.('mainboard', 'mainboard');
        return;
      }
      if (hit) {
        callbacksRef.current.onAttemptInstall?.(droppedPartId, droppedPartId);
      }
    };

    const handlePointerMove = (e) => {
      const hit = getHitRecord(e.clientX, e.clientY);
      if (!hit) {
        if (hoveredPartLocal !== null) {
          hoveredPartLocal = null;
          setHoveredInfo(null);
          renderer.domElement.style.cursor = 'grab';
        }
        return;
      }

      const targetKey = hit.isPowerIo ? 'power_io' : hit.partId;
      if (hoveredPartLocal !== targetKey) {
        hoveredPartLocal = targetKey;
        renderer.domElement.style.cursor = 'pointer';
        if (hit.isPowerIo) {
          setHoveredInfo({
            partId: 'case',
            isPowerIo: true,
            name: 'Panel Depan & Tombol Power',
            subtitle: 'Klik untuk Uji Nyala / Power PC',
          });
        } else {
          const meta = PART_META[hit.partId];
          const isInstalled = simStateRef.current.installedParts.includes(hit.partId);
          setHoveredInfo({
            partId: hit.partId,
            isPowerIo: false,
            name: meta?.name || hit.partId,
            subtitle:
              simStateRef.current.viewMode === 'assembly' && meta?.installable
                ? isInstalled
                  ? 'Terpasang • Klik untuk inspeksi'
                  : simStateRef.current.selectedPartId
                    ? `Slot kosong • Klik untuk pasang ${PART_META[simStateRef.current.selectedPartId]?.name}`
                    : 'Slot belum terpasang • Klik untuk info / pasang'
                : 'Klik untuk inspeksi komponen',
          });
        }
      }
    };

    const handlePointerDown = (e) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e) => {
      if (!pointerDownPos) return;
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      pointerDownPos = null;
      if (dist > 6) return; // Ignore orbit drags

      const hit = getHitRecord(e.clientX, e.clientY);
      if (!hit) {
        setInspectedPartId(null);
        return;
      }

      if (hit.isPowerIo) {
        callbacksRef.current.onPowerClick3D?.();
        return;
      }

      const st = simStateRef.current;
      const meta = PART_META[hit.partId];

      // In Assembly mode, clicking a slot while a part is selected installs into that slot
      if (st.viewMode === 'assembly' && st.selectedPartId && meta?.installable) {
        if (!st.installedParts.includes(hit.partId)) {
          callbacksRef.current.onAttemptInstall?.(hit.partId, st.selectedPartId);
          setInspectedPartId(hit.partId);
          return;
        }
      }

      setInspectedPartId(hit.partId);
      callbacksRef.current.onSelectPartFrom3D?.(hit.partId);
    };

    const handlePointerLeave = () => {
      hoveredPartLocal = null;
      setHoveredInfo(null);
      renderer.domElement.style.cursor = 'grab';
    };

    renderer.domElement.style.cursor = 'grab';
    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointerleave', handlePointerLeave);

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Main animation loop
    let prevTime = performance.now();
    const tmpColor = new THREE.Color();
    const tmpHotColor = new THREE.Color('#EF4444');
    const tmpCoolColor = new THREE.Color('#38BDF8');

    const animate = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;
      const tSec = now * 0.001;

      const st = simStateRef.current;
      const installedSet = new Set(st.installedParts);

      // Detect newly installed parts to trigger 3D drop-in animation
      installedSet.forEach((id) => {
        if (!prevInstalledSet.has(id)) {
          partDropProgress[id] = 0;
        }
      });
      if (st.animatingPartId && st.animatingPartId !== prevAnimatingId) {
        partDropProgress[st.animatingPartId] = 0;
      }
      prevInstalledSet = installedSet;
      prevAnimatingId = st.animatingPartId;

      Object.keys(partDropProgress).forEach((k) => {
        if (partDropProgress[k] < 1) {
          partDropProgress[k] = Math.min(1, partDropProgress[k] + dt * 1.75);
        }
      });

      // Smooth Exploded View interpolation
      const targetExplode = st.isExploded ? 1 : 0;
      currentExplode = THREE.MathUtils.lerp(currentExplode, targetExplode, Math.min(1, dt * 6));

      // Smooth Fan RPM speed
      const targetFanSpeed = st.effectivePowerOn
        ? st.workload.id === 'render'
          ? 28
          : st.workload.id === 'belajar'
            ? 17
            : 10
        : st.isBooting
          ? 12
          : 0;
      currentFanRadPerSec = THREE.MathUtils.lerp(
        currentFanRadPerSec,
        targetFanSpeed,
        Math.min(1, dt * 3.2),
      );

      fanRecords.forEach((fan) => {
        const partActive =
          st.viewMode === 'showcase' ||
          fan.partId === 'case' ||
          fan.partId === 'gpu' ||
          installedSet.has(fan.partId);
        if (partActive && currentFanRadPerSec > 0.05) {
          fan.mesh.rotation.z -= currentFanRadPerSec * fan.speedScale * dt;
        }
      });

      // Compute RGB lighting color & intensity
      const lightsActive = st.effectivePowerOn || st.isBooting;
      const rgbOff = st.rgbModeId === 'off';
      const activeBootPart = st.isBooting ? BOOT_STEP_PART[st.bootStep] || null : null;

      if (lightsActive && !rgbOff) {
        if (st.rgbModeId === 'rainbow') {
          rgbLightTop.color.setHSL((tSec * 0.18) % 1, 0.82, 0.6);
          rgbLightFront.color.setHSL((tSec * 0.18 + 0.35) % 1, 0.82, 0.6);
        } else if (st.rgbModeId === 'periwinkle') {
          rgbLightTop.color.set('#7D78E8');
          rgbLightFront.color.set('#A5A1FF');
        } else if (st.rgbModeId === 'thermal') {
          const heatRatio = st.workload.id === 'render' ? 0.9 : st.workload.id === 'belajar' ? 0.45 : 0.1;
          tmpColor.copy(tmpCoolColor).lerp(tmpHotColor, heatRatio);
          rgbLightTop.color.copy(tmpColor);
          rgbLightFront.color.copy(tmpColor);
        } else {
          rgbLightTop.color.set('#8B5CF6');
          rgbLightFront.color.set('#38BDF8');
        }
        const pulse = st.isBooting ? 0.7 + 0.5 * Math.sin(tSec * 8) : 1;
        rgbLightTop.intensity = 2.4 * pulse;
        rgbLightFront.intensity = 2.2 * pulse;
      } else {
        rgbLightTop.intensity = THREE.MathUtils.lerp(rgbLightTop.intensity, 0, dt * 5);
        rgbLightFront.intensity = THREE.MathUtils.lerp(rgbLightFront.intensity, 0, dt * 5);
      }

      // Update every mesh position & material appearance
      const activeHoverPart = hoveredPartLocal === 'power_io' ? null : hoveredPartLocal;

      for (let i = 0; i < meshRecords.length; i++) {
        const rec = meshRecords[i];
        const { mesh, partId } = rec;
        const mat = mesh.material;

        const dropT = partDropProgress[partId] ?? 1;
        const easedDrop = 1 - Math.pow(1 - dropT, 3);

        // Apply exploded & drop-in offsets cleanly in parent local space
        mesh.position
          .copy(rec.explodeLocalDelta)
          .multiplyScalar(currentExplode)
          .addScaledVector(rec.dropLocalDelta, 1 - easedDrop);

        const meta = PART_META[partId];
        const isInstalled =
          st.viewMode === 'showcase' ||
          partId === 'case' ||
          (partId === 'gpu' ? installedSet.has('mainboard') : installedSet.has(partId));

        // Ghost slot appearance for uninstalled installable components in Assembly mode
        if (!isInstalled) {
          const isTargetHighlight =
            activeHoverPart === partId || st.selectedPartId === partId || st.draggedPartId === partId;
          mat.transparent = true;
          mat.depthWrite = false;
          mat.opacity = isTargetHighlight ? 0.42 + 0.1 * Math.sin(tSec * 6) : 0.16;
          mat.color.set(meta?.accentColor || '#7D78E8');
          if (mat.emissive) {
            mat.emissive.set(meta?.accentColor || '#7D78E8');
            mat.emissiveIntensity = isTargetHighlight ? 0.95 : 0.35;
          }
          continue;
        }

        // Solid installed component
        mat.color.copy(rec.origColor);

        if (st.xrayCase && rec.isCaseShell) {
          mat.transparent = true;
          mat.opacity = 0.15;
          mat.depthWrite = false;
        } else {
          mat.transparent = rec.origTransparent;
          mat.opacity = rec.origOpacity;
          mat.depthWrite = rec.origDepthWrite;
        }

        if (!mat.emissive) continue;

        if (rec.isEmisRoxo || rec.isEmisAzul) {
          if (lightsActive && !rgbOff) {
            if (st.rgbModeId === 'rainbow') {
              const hueShift = rec.isEmisRoxo ? 0 : 0.35;
              mat.emissive.setHSL((tSec * 0.18 + hueShift) % 1, 0.85, 0.55);
            } else if (st.rgbModeId === 'periwinkle') {
              mat.emissive.set(rec.isEmisRoxo ? '#7D78E8' : '#B8B4FF');
            } else if (st.rgbModeId === 'thermal') {
              const heatRatio =
                st.workload.id === 'render' ? 0.9 : st.workload.id === 'belajar' ? 0.45 : 0.1;
              mat.emissive.copy(tmpCoolColor).lerp(tmpHotColor, heatRatio);
            } else {
              mat.emissive.copy(rec.origEmissive);
            }
            mat.emissiveIntensity = st.isBooting ? 1.5 + Math.sin(tSec * 10) * 0.8 : 2.1;
          } else {
            mat.emissive.copy(rec.origEmissive);
            mat.emissiveIntensity = 0.04;
          }
        } else {
          // Highlight on POST, Hover, Inspect, or Power-IO hover
          const isPostHighlight = activeBootPart === partId;
          const isInteractiveHighlight =
            activeHoverPart === partId ||
            st.inspectedPartId === partId ||
            (hoveredPartLocal === 'power_io' && rec.isPowerIo);

          if (isPostHighlight) {
            mat.emissive.set('#7D78E8');
            mat.emissiveIntensity = 0.55 + 0.3 * Math.sin(tSec * 9);
          } else if (isInteractiveHighlight) {
            mat.emissive.set(meta?.accentColor || '#7D78E8');
            mat.emissiveIntensity = 0.38;
          } else if (st.animatingPartId === partId) {
            mat.emissive.set('#38A779');
            mat.emissiveIntensity = 0.42;
          } else {
            mat.emissive.copy(rec.origEmissive);
            mat.emissiveIntensity = rec.origEmissiveIntensity;
          }
        }
      }

      // Update 3D Airflow Particles
      const airflowVisible = st.showAirflow && (st.effectivePowerOn || st.isBooting);
      airflowGroup.visible = airflowVisible;
      if (airflowVisible) {
        const flowSpeedScale =
          st.workload.id === 'render' ? 1.65 : st.workload.id === 'belajar' ? 1.15 : 0.72;
        for (let i = 0; i < airflowParticles.length; i++) {
          const p = airflowParticles[i];
          const ud = p.userData;
          ud.t = (ud.t + dt * ud.speed * flowSpeedScale) % 1;
          const t = ud.t;

          if (ud.exhaustTop) {
            const x = THREE.MathUtils.lerp(1.75, -0.35, t);
            const y = THREE.MathUtils.lerp(ud.laneY * 0.4, 1.95, Math.pow(t, 1.3));
            p.position.set(x, y, ud.laneZ);
          } else {
            const x = THREE.MathUtils.lerp(1.75, -1.65, t);
            const y = ud.laneY + Math.sin(t * Math.PI * 2 + i) * 0.08;
            p.position.set(x, y, ud.laneZ);
          }

          // Cool blue intake -> warm amber exhaust
          p.material.color.copy(tmpCoolColor).lerp(
            st.workload.id === 'render' ? tmpHotColor : new THREE.Color('#F79B59'),
            Math.max(0, (t - 0.35) / 0.65),
          );
          p.material.opacity = Math.sin(t * Math.PI) * 0.85;
        }
      }

      // Update 3D Power Delivery Pulses
      const powerVisible =
        st.showPowerFlow && (st.hasPsu || st.viewMode === 'showcase');
      powerGroup.visible = powerVisible;
      if (powerVisible) {
        const pulseSpeed = st.effectivePowerOn
          ? st.workload.id === 'render'
            ? 0.95
            : 0.62
          : 0.25;
        for (let i = 0; i < powerTubeMeshes.length; i++) {
          const tube = powerTubeMeshes[i];
          const key = tube.userData.targetKey;
          const activeTarget =
            st.viewMode === 'showcase' ||
            key === 'gpu' ||
            installedSet.has(key);
          tube.visible = activeTarget;
          tube.material.opacity = st.effectivePowerOn ? 0.32 : 0.12;
        }
        for (let i = 0; i < powerOrbs.length; i++) {
          const orb = powerOrbs[i];
          const ud = orb.userData;
          const activeTarget =
            st.viewMode === 'showcase' ||
            ud.targetKey === 'gpu' ||
            installedSet.has(ud.targetKey);
          orb.visible = activeTarget && (st.effectivePowerOn || st.isBooting);
          if (orb.visible) {
            ud.t = (ud.t + dt * pulseSpeed) % 1;
            ud.curve.getPointAt(ud.t, orb.position);
          }
        }
      }

      // Smooth Camera Preset Transition
      if (cameraRequestRef.current) {
        const req = cameraRequestRef.current;
        req.progress = Math.min(1, req.progress + dt * 3.5);
        camera.position.lerp(req.position, Math.min(1, dt * 6));
        controls.target.lerp(req.target, Math.min(1, dt * 6));
        if (
          camera.position.distanceTo(req.position) < 0.02 &&
          controls.target.distanceTo(req.target) < 0.02
        ) {
          cameraRequestRef.current = null;
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', cancelPresetLerp);
      controls.dispose();
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointerleave', handlePointerLeave);

      airflowSphereGeo.dispose();
      airflowParticles.forEach((p) => p.material.dispose());
      powerOrbGeo.dispose();
      powerTubeMeshes.forEach((m) => {
        m.geometry.dispose();
        m.material.dispose();
      });
      powerOrbs.forEach((o) => o.material.dispose());
      floorGeo.dispose();
      floorMat.dispose();
      envTarget.dispose();

      const seenTextures = new Set();
      meshRecords.forEach(({ mesh }) => {
        mesh.geometry?.dispose();
        if (mesh.material) {
          if (mesh.material.map && !seenTextures.has(mesh.material.map)) {
            mesh.material.map.dispose();
            seenTextures.add(mesh.material.map);
          }
          mesh.material.dispose();
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const inspectedMeta = inspectedPartId ? PART_META[inspectedPartId] : null;
  const isInspectedInstalled = inspectedPartId
    ? installedParts.includes(inspectedPartId)
    : false;

  const displayedRpm = effectivePowerOn
    ? workload.rpm
    : isBooting
      ? 1100
      : 0;
  const displayedTemp = effectivePowerOn
    ? workload.tempC
    : isBooting
      ? 35
      : 28;
  const displayedWatts = effectivePowerOn
    ? workload.watts
    : isBooting
      ? 95
      : 0;

  return (
    <div
      className={
        isExpanded
          ? 'fixed inset-3 z-50 flex flex-col overflow-hidden rounded-[26px] border border-[#2B2E36] bg-[#13151B] shadow-2xl sm:inset-6'
          : 'relative flex flex-col overflow-hidden rounded-[22px] border border-[#2B2E36] bg-[#13151B]'
      }
    >
      {/* Top 3D Viewport Header Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#191B23]/95 px-3 py-2.5 sm:px-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex items-center rounded-full bg-[#242733] p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('assembly')}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition sm:text-[11px] ${
                viewMode === 'assembly'
                  ? 'bg-[#7D78E8] text-white shadow-xs'
                  : 'text-[#A9B0BE] hover:text-white'
              }`}
            >
              Mode Rakit 3D
            </button>
            <button
              type="button"
              onClick={() => setViewMode('showcase')}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition sm:text-[11px] ${
                viewMode === 'showcase'
                  ? 'bg-[#F79B59] text-[#18191D] shadow-xs'
                  : 'text-[#A9B0BE] hover:text-white'
              }`}
            >
              Mode PC Lengkap
            </button>
          </div>

          <span className="hidden rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-semibold text-[#A9B0BE] sm:inline-flex sm:items-center sm:gap-1">
            <Box className="h-3 w-3 text-[#7D78E8]" /> pc.glb
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {CAMERA_PRESETS.map((cam) => (
            <button
              key={cam.id}
              type="button"
              onClick={() => handleSelectCamera(cam.id)}
              className={`rounded-full px-2 py-1 text-[10px] font-bold transition ${
                activeCameraId === cam.id
                  ? 'bg-white/15 text-white'
                  : 'text-[#8F96A6] hover:bg-white/5 hover:text-white'
              }`}
            >
              {cam.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            title={isExpanded ? 'Kecilkan layar' : 'Perbesar tampilan 3D'}
            className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            {isExpanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Interactive Three.js Canvas Stage */}
      <div
        className={`relative w-full select-none ${
          isExpanded ? 'min-h-0 flex-1' : 'h-[400px] sm:h-[460px]'
        }`}
        onDragOver={(e) => {
          if (draggedPartId) e.preventDefault();
        }}
        onDrop={(e) => {
          e.preventDefault();
          if (draggedPartId && raycastDropRef.current) {
            raycastDropRef.current(e.clientX, e.clientY, draggedPartId);
          }
          callbacksRef.current.onClearDropState?.();
        }}
      >
        <div
          ref={mountRef}
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, #242838 0%, #151720 62%, #0F1016 100%)',
          }}
        />

        {/* Loading Overlay */}
        {!isLoaded && !loadError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#14161E]/90 p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7D78E8]/20 text-[#7D78E8]">
              <Cpu className="h-6 w-6 animate-spin" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Memuat Model 3D PC...</p>
              <p className="mt-0.5 text-[11px] text-[#A9B0BE]">{loadProgress}% selesai</p>
            </div>
            <div className="h-1.5 w-44 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#7D78E8] transition-all duration-200"
                style={{ width: `${Math.max(8, loadProgress)}%` }}
              />
            </div>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#14161E]/95 p-6 text-center">
            <p className="text-xs font-bold text-rose-400">{loadError}</p>
          </div>
        )}

        {/* Top-Left Live Hardware Telemetry HUD */}
        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur-md ${
              effectivePowerOn
                ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/40'
                : isBooting
                  ? 'bg-[#7D78E8]/25 text-[#C5C2FF] ring-1 ring-[#7D78E8]/50'
                  : 'bg-black/45 text-[#A9B0BE] ring-1 ring-white/10'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                effectivePowerOn
                  ? 'animate-pulse bg-emerald-400'
                  : isBooting
                    ? 'animate-ping bg-[#7D78E8]'
                    : 'bg-[#686E7E]'
              }`}
            />
            {effectivePowerOn ? 'PC MENYALA' : isBooting ? 'POST AKTIF' : 'SIAGA (MATI)'}
          </span>

          <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-bold text-white/90 ring-1 ring-white/10 backdrop-blur-md">
            <Fan className={`h-3 w-3 text-[#38BDF8] ${displayedRpm > 0 ? 'animate-spin' : ''}`} />
            {displayedRpm} RPM
          </span>

          <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-bold text-white/90 ring-1 ring-white/10 backdrop-blur-md">
            <Thermometer className="h-3 w-3 text-[#F79B59]" />
            {displayedTemp}°C
          </span>

          <span className="hidden items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-bold text-white/90 ring-1 ring-white/10 backdrop-blur-md sm:inline-flex">
            <Zap className="h-3 w-3 text-[#F79B59]" />
            {displayedWatts} W
          </span>
        </div>

        {/* Selected Part Banner (while assembling) */}
        {viewMode === 'assembly' && (selectedPartId || draggedPartId) && (
          <div className="pointer-events-none absolute top-12 left-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#7D78E8] px-3 py-1 text-[10px] font-bold text-white shadow-lg">
            <Sparkles className="h-3 w-3" />
            {draggedPartId
              ? `Lepaskan ${PART_META[draggedPartId]?.name} di slot 3D`
              : `Klik slot 3D untuk pasang ${PART_META[selectedPartId]?.name}`}
          </div>
        )}

        {/* Hover Tooltip Pill */}
        {hoveredInfo && (
          <div className="pointer-events-none absolute right-3 top-3 z-10 max-w-[230px] rounded-2xl border border-white/15 bg-[#191B23]/90 px-3 py-2 text-right backdrop-blur-md">
            <div className="text-[11px] font-extrabold text-white">{hoveredInfo.name}</div>
            <div className="text-[10px] font-medium text-[#A9B0BE]">{hoveredInfo.subtitle}</div>
          </div>
        )}

        {/* Interactive Component Inspector Card (when user clicks a 3D part) */}
        {inspectedMeta && (
          <div className="absolute right-3 bottom-3 left-3 z-20 rounded-2xl border border-white/15 bg-[#191B23]/95 p-3 text-white shadow-xl backdrop-blur-md sm:left-auto sm:w-[320px] sm:p-3.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <span
                  className="inline-block rounded-full px-2 py-0.5 text-[9px] font-extrabold tracking-wider"
                  style={{
                    backgroundColor: `${inspectedMeta.accentColor}26`,
                    color: inspectedMeta.accentColor,
                  }}
                >
                  {inspectedMeta.badge}
                </span>
                <h3 className="mt-1 truncate text-xs font-extrabold text-white sm:text-sm">
                  {inspectedMeta.name}
                </h3>
                <p className="text-[10px] font-semibold text-[#A9B0BE]">{inspectedMeta.spec}</p>
              </div>
              <button
                type="button"
                onClick={() => setInspectedPartId(null)}
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#A9B0BE] hover:bg-white/20 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-2 text-[11px] leading-relaxed text-[#CFD3DF]">{inspectedMeta.role}</p>

            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-white/5 px-2.5 py-1.5 text-[10px]">
              <span className="text-[#8F96A6]">Jalur Daya:</span>
              <span className="font-mono font-bold text-[#F79B59]">{inspectedMeta.powerRail}</span>
            </div>

            {viewMode === 'assembly' && inspectedMeta.installable && !isInspectedInstalled && (
              <button
                type="button"
                onClick={() => onAttemptInstall?.(inspectedMeta.id, inspectedMeta.id)}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#7D78E8] px-3 py-2 text-[11px] font-bold text-white transition hover:brightness-110"
              >
                <MousePointerClick className="h-3.5 w-3.5" /> Pasang {inspectedMeta.name} di Slot Ini
              </button>
            )}
          </div>
        )}

        {/* Bottom-Left Navigation Hint */}
        {!inspectedMeta && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden items-center gap-2 rounded-full bg-black/45 px-3 py-1 text-[10px] font-medium text-[#B7B8C0] ring-1 ring-white/10 backdrop-blur-md sm:inline-flex">
            <RotateCcw className="h-3 w-3 text-[#7D78E8]" />
            Seret untuk putar &bull; Scroll untuk zoom &bull; Klik komponen untuk inspeksi / pasang
          </div>
        )}
      </div>

      {/* Bottom Interactive 3D Simulation Controls */}
      <div className="flex flex-col gap-2.5 border-t border-white/10 bg-[#191B23] px-3 py-3 sm:px-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Power & Workload Selector */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handlePowerButton3D}
              disabled={isBooting}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition disabled:opacity-50 ${
                effectivePowerOn
                  ? 'bg-emerald-500 text-[#0F172A] shadow-[0_0_16px_rgba(16,185,129,0.45)]'
                  : 'bg-[#F79B59] text-[#18191D] hover:brightness-105'
              }`}
            >
              <Power className="h-3.5 w-3.5" />
              {isBooting
                ? 'POST...'
                : effectivePowerOn
                  ? viewMode === 'showcase' && !allInstalled
                    ? 'Matikan Uji 3D'
                    : 'PC Menyala'
                  : viewMode === 'showcase' && !allInstalled
                    ? 'Nyalakan Uji 3D'
                    : 'Uji Nyala 3D'}
            </button>

            <div className="flex items-center gap-1 rounded-full bg-[#242733] p-0.5">
              {POWER_WORKLOAD_PROFILES.map((prof) => (
                <button
                  key={prof.id}
                  type="button"
                  onClick={() => setWorkloadId(prof.id)}
                  className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                    workloadId === prof.id
                      ? 'bg-[#7D78E8] text-white'
                      : 'text-[#9DA4B5] hover:text-white'
                  }`}
                >
                  {prof.id === 'idle' ? 'Idle' : prof.id === 'belajar' ? 'Belajar' : 'Render 3D'}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive 3D Visual Toggles */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsExploded((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition ${
                isExploded
                  ? 'bg-[#7D78E8] text-white'
                  : 'bg-[#242733] text-[#C2C7D4] hover:bg-[#2E3242]'
              }`}
            >
              <Layers className="h-3 w-3" /> {isExploded ? 'Satukan' : 'Bongkar 3D'}
            </button>

            <button
              type="button"
              onClick={() => setXrayCase((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition ${
                xrayCase
                  ? 'bg-[#7D78E8] text-white'
                  : 'bg-[#242733] text-[#C2C7D4] hover:bg-[#2E3242]'
              }`}
            >
              <Eye className="h-3 w-3" /> X-Ray Casing
            </button>

            <button
              type="button"
              onClick={() => setShowAirflow((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition ${
                showAirflow
                  ? 'bg-sky-500/20 text-sky-300 ring-1 ring-sky-400/40'
                  : 'bg-[#242733] text-[#8F96A6] hover:bg-[#2E3242]'
              }`}
            >
              <Wind className="h-3 w-3" /> Airflow
            </button>

            <button
              type="button"
              onClick={() => setShowPowerFlow((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition ${
                showPowerFlow
                  ? 'bg-[#F79B59]/20 text-[#F79B59] ring-1 ring-[#F79B59]/40'
                  : 'bg-[#242733] text-[#8F96A6] hover:bg-[#2E3242]'
              }`}
            >
              <Zap className="h-3 w-3" /> Aliran Daya
            </button>

            <button
              type="button"
              onClick={handleCycleRgb}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#242733] px-2.5 py-1.5 text-[10px] font-bold text-[#C2C7D4] transition hover:bg-[#2E3242]"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: rgbMode.swatch }}
              />
              <Palette className="h-3 w-3" /> {rgbMode.label}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

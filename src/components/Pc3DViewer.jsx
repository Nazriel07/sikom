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
  Grid3x3,
  Layers,
  Maximize2,
  Minimize2,
  Palette,
  Power,
  RotateCcw,
  Thermometer,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import {
  CAMERA_PRESETS,
  CASE_SHELL_MESHES,
  CPU_COOLER_FAN_MESHES,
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
 * Interactive 3D PC viewer & hardware simulator powered by Three.js (`public/models/pc.glb`).
 * Supports click-to-inspect raycasting, 10 spinning fans, RGB & thermal lighting,
 * exploded view, X-Ray casing, 3D airflow particles, and power delivery flow.
 */
export default function Pc3DViewer({
  selectedInspectId,
  isBooting,
  bootStep,
  isPoweredOn,
  workloadId,
  onChangeWorkload,
  onTogglePower,
  onInspectPart,
}) {
  const mountRef = useRef(null);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadError, setLoadError] = useState(null);

  // Interactive 3D visual simulation controls
  const [rgbModeId, setRgbModeId] = useState('periwinkle');
  const [isExploded, setIsExploded] = useState(false);
  const [xrayCase, setXrayCase] = useState(false);
  const [showWireframe, setShowWireframe] = useState(false);
  const [showAirflow, setShowAirflow] = useState(true);
  const [showPowerFlow, setShowPowerFlow] = useState(true);
  const [activeCameraId, setActiveCameraId] = useState('isometric');
  const [isExpanded, setIsExpanded] = useState(false);

  const [hoveredInfo, setHoveredInfo] = useState(null);

  const workload =
    POWER_WORKLOAD_PROFILES.find((item) => item.id === workloadId) || POWER_WORKLOAD_PROFILES[1];
  const rgbMode = RGB_MODES.find((item) => item.id === rgbModeId) || RGB_MODES[0];

  const simStateRef = useRef({});
  simStateRef.current = {
    selectedInspectId,
    isBooting,
    bootStep,
    isPoweredOn,
    workload,
    rgbModeId,
    isExploded,
    xrayCase,
    showWireframe,
    showAirflow,
    showPowerFlow,
  };

  const callbacksRef = useRef({});
  callbacksRef.current = {
    onTogglePower,
    onInspectPart,
  };

  const cameraRequestRef = useRef(null);

  useEffect(() => {
    if (!selectedInspectId) return;
    const focusCam = PART_META[selectedInspectId]?.focusCamera;
    if (!focusCam) return;
    setActiveCameraId(selectedInspectId === 'case' ? 'isometric' : '');
    cameraRequestRef.current = {
      position: new THREE.Vector3(...focusCam.position),
      target: new THREE.Vector3(...focusCam.target),
      progress: 0,
    };
  }, [selectedInspectId]);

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

  const handleCycleRgb = () => {
    const idx = RGB_MODES.findIndex((m) => m.id === rgbModeId);
    const next = RGB_MODES[(idx + 1) % RGB_MODES.length];
    setRgbModeId(next.id);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    let disposed = false;
    let rafId = 0;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 500;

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

    // Dynamic internal RGB lights (Warm Lab Terracotta + Deep Teal)
    const rgbLightTop = new THREE.PointLight('#C84B31', 0, 4.2, 1.5);
    rgbLightTop.position.set(0.1, 0.75, 0.45);
    scene.add(rgbLightTop);

    const rgbLightFront = new THREE.PointLight('#77D2F3', 0, 4.2, 1.5);
    rgbLightFront.position.set(1.4, -0.1, 0.35);
    scene.add(rgbLightFront);

    const focusLight = new THREE.PointLight('#FFB4A4', 0, 3.6, 1.3);
    scene.add(focusLight);

    // Studio floor disk & subtle grid matching dark SiskomLab tokens
    const floorGeo = new THREE.CircleGeometry(3.3, 48);
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#160B09',
      roughness: 0.72,
      metalness: 0.15,
      transparent: true,
      opacity: 0.88,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.y = -2.14;
    floorMesh.receiveShadow = true;
    scene.add(floorMesh);

    const gridHelper = new THREE.GridHelper(6.6, 18, '#58413C', '#291D1A');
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

    const cancelPresetLerp = () => {
      cameraRequestRef.current = null;
    };
    controls.addEventListener('start', cancelPresetLerp);

    const modelPivot = new THREE.Group();
    scene.add(modelPivot);

    const airflowGroup = new THREE.Group();
    scene.add(airflowGroup);
    const powerGroup = new THREE.Group();
    scene.add(powerGroup);

    const selectionBoxBaseGeo = new THREE.BoxGeometry(1, 1, 1);
    const selectionBoxGeo = new THREE.EdgesGeometry(selectionBoxBaseGeo);
    selectionBoxBaseGeo.dispose();
    const selectionBoxMat = new THREE.LineBasicMaterial({
      color: '#FFB4A4',
      transparent: true,
      opacity: 0.92,
      depthTest: false,
    });
    const selectionBox = new THREE.LineSegments(selectionBoxGeo, selectionBoxMat);
    selectionBox.visible = false;
    selectionBox.renderOrder = 25;
    scene.add(selectionBox);

    const meshRecords = [];
    const fanRecords = [];
    let currentExplode = 0;
    let cpuCoolerHideProgress = 0;
    let boardAddonsHideProgress = 0;
    let currentFanRadPerSec = 0;
    let hoveredPartLocal = null;

    // Airflow particles
    const airflowParticles = [];
    const AIRFLOW_COUNT = 78;
    const airflowSphereGeo = new THREE.SphereGeometry(0.032, 8, 8);

    // Power delivery pulses
    const powerOrbs = [];
    const powerTubeMeshes = [];
    const powerOrbGeo = new THREE.SphereGeometry(0.045, 10, 10);

    const buildPowerAndAirflow = (partCenters, modelBounds) => {
      const { min, max } = modelBounds;

      for (let i = 0; i < AIRFLOW_COUNT; i++) {
        const mat = new THREE.MeshBasicMaterial({
          color: '#77D2F3',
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

      const psuCenter = partCenters.psu || new THREE.Vector3(-0.6, -1.3, 0.2);
      const mbCenter = partCenters.mainboard || new THREE.Vector3(0, 0.1, -0.18);
      const targets = [
        { key: 'mainboard', color: '#FFB4A4', pt: mbCenter.clone().add(new THREE.Vector3(0.45, 0, 0.08)) },
        { key: 'cpu', color: '#C84B31', pt: partCenters.cpu || new THREE.Vector3(0, 0.45, 0.1) },
        { key: 'ram', color: '#E0BFB9', pt: partCenters.ram || new THREE.Vector3(0.6, 0.45, 0.12) },
        { key: 'ssd', color: '#95D4B3', pt: partCenters.ssd || new THREE.Vector3(1.1, -0.9, 0.12) },
        { key: 'gpu', color: '#77D2F3', pt: partCenters.gpu || new THREE.Vector3(-0.2, -0.45, 0.35) },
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
          opacity: 0.32,
        });
        const tube = new THREE.Mesh(tubeGeo, tubeMat);
        powerGroup.add(tube);
        powerTubeMeshes.push(tube);

        for (let k = 0; k < 2; k++) {
          const orbMat = new THREE.MeshBasicMaterial({
            color: target.color,
            transparent: true,
            opacity: 0.95,
          });
          const orb = new THREE.Mesh(powerOrbGeo, orbMat);
          orb.userData = { curve, t: k * 0.5 };
          powerGroup.add(orb);
          powerOrbs.push(orb);
        }
      });
    };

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
        root.position.set(-rawCenter.x * scale, -rawCenter.y * scale, -rawCenter.z * scale);
        modelPivot.add(root);
        modelPivot.updateMatrixWorld(true);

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
          const isCpuCoolerFan = CPU_COOLER_FAN_MESHES.has(obj.name);
          const isBoardObstructor = partId === 'gpu' || partId === 'ram';
          const revealOffsetVec = isCpuCoolerFan
            ? [0.18, 0.28, 0.92]
            : partId === 'gpu'
              ? [-0.1, -0.18, 1.05]
              : partId === 'ram'
                ? [0.22, 0.08, 0.92]
                : [0, 0, 0];
          const matName = obj.material?.name || '';
          const isAcrylic = matName === 'AcrilicoFans';
          const isEmisRoxo = matName === 'Emis.Roxo';
          const isEmisAzul = matName === 'Ems.Azul';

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

          meshRecords.push({
            mesh: obj,
            partId,
            isPowerIo,
            isCaseShell,
            isCpuCoolerFan,
            isBoardObstructor,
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
            revealLocalDelta:
              isCpuCoolerFan || isBoardObstructor
                ? toParentLocalDelta(obj, revealOffsetVec)
                : new THREE.Vector3(0, 0, 0),
          });

          if (FAN_MESH_CONFIG[obj.name]) {
            fanRecords.push({
              mesh: obj,
              ...FAN_MESH_CONFIG[obj.name],
            });
          }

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

      for (const hit of intersects) {
        const rec = meshRecords.find((r) => r.mesh === hit.object);
        if (!rec) continue;
        if (rec.isCpuCoolerFan && cpuCoolerHideProgress > 0.15) continue;
        if (rec.isBoardObstructor && boardAddonsHideProgress > 0.15) continue;
        if (rec.isAcrylic && intersects.length > 1) continue;
        if (simStateRef.current.xrayCase && rec.isCaseShell && intersects.length > 1) continue;
        return rec;
      }
      return meshRecords.find((r) => r.mesh === intersects[0].object) || null;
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
            name: 'Panel Depan & Tombol Power',
            subtitle: 'Klik untuk nyalakan / matikan PC',
          });
        } else {
          const meta = PART_META[hit.partId];
          setHoveredInfo({
            name: meta?.name || hit.partId,
            subtitle: 'Klik komponen untuk melihat detail & fungsi',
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
      if (dist > 6) return;

      const hit = getHitRecord(e.clientX, e.clientY);
      if (!hit) {
        callbacksRef.current.onInspectPart?.(null);
        return;
      }

      if (hit.isPowerIo) {
        callbacksRef.current.onTogglePower?.();
        return;
      }

      callbacksRef.current.onInspectPart?.(hit.partId);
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

    let prevTime = performance.now();
    const tmpColor = new THREE.Color();
    const tmpHotColor = new THREE.Color('#C84B31');
    const tmpCoolColor = new THREE.Color('#77D2F3');
    const tmpWarmColor = new THREE.Color('#FFB4A4');
    const tmpDeltaVec = new THREE.Vector3();

    const animate = (now) => {
      if (disposed) return;
      rafId = requestAnimationFrame(animate);

      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;
      const tSec = now * 0.001;

      const st = simStateRef.current;

      // Exploded view interpolation
      currentExplode = THREE.MathUtils.lerp(
        currentExplode,
        st.isExploded ? 1 : 0,
        Math.min(1, dt * 6),
      );

      // Fan rotation speed with inertia
      const targetFanSpeed = st.isPoweredOn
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

      if (currentFanRadPerSec > 0.05) {
        for (let i = 0; i < fanRecords.length; i++) {
          const fan = fanRecords[i];
          fan.mesh.rotation.z -= currentFanRadPerSec * fan.speedScale * dt;
        }
      }

      // RGB & internal point lights
      const lightsActive = st.isPoweredOn || st.isBooting;
      const rgbOff = st.rgbModeId === 'off';
      const activeBootPart = st.isBooting ? BOOT_STEP_PART[st.bootStep] || null : null;

      if (lightsActive && !rgbOff) {
        if (st.rgbModeId === 'rainbow') {
          rgbLightTop.color.setHSL((tSec * 0.18) % 1, 0.82, 0.6);
          rgbLightFront.color.setHSL((tSec * 0.18 + 0.35) % 1, 0.82, 0.6);
        } else if (st.rgbModeId === 'periwinkle') {
          rgbLightTop.color.set('#C84B31');
          rgbLightFront.color.set('#77D2F3');
        } else if (st.rgbModeId === 'thermal') {
          const heatRatio =
            st.workload.id === 'render' ? 0.9 : st.workload.id === 'belajar' ? 0.45 : 0.1;
          tmpColor.copy(tmpCoolColor).lerp(tmpHotColor, heatRatio);
          rgbLightTop.color.copy(tmpColor);
          rgbLightFront.color.copy(tmpColor);
        } else {
          rgbLightTop.color.set('#007F9D');
          rgbLightFront.color.set('#A6331B');
        }
        const pulse = st.isBooting ? 0.7 + 0.5 * Math.sin(tSec * 8) : 1;
        rgbLightTop.intensity = 2.4 * pulse;
        rgbLightFront.intensity = 2.2 * pulse;
      } else {
        rgbLightTop.intensity = THREE.MathUtils.lerp(rgbLightTop.intensity, 0, dt * 5);
        rgbLightFront.intensity = THREE.MathUtils.lerp(rgbLightFront.intensity, 0, dt * 5);
      }

      const activeHoverPart = hoveredPartLocal === 'power_io' ? null : hoveredPartLocal;
      const selectedPart = st.selectedInspectId || null;
      const selectedMeta = selectedPart ? PART_META[selectedPart] : null;
      const autoXrayForInspect = Boolean(selectedPart && selectedPart !== 'case');
      const shouldHideCpuFan = selectedPart === 'cpu' || selectedPart === 'mainboard';
      const shouldHideBoardAddons = selectedPart === 'mainboard';

      const stepHideProgress = (prev, active) => {
        if (meshRecords.length === 0) return 0;
        const speed = active ? 1.45 : 1.7;
        return active
          ? Math.min(1, prev + dt * speed)
          : Math.max(0, prev - dt * speed);
      };
      cpuCoolerHideProgress = stepHideProgress(cpuCoolerHideProgress, shouldHideCpuFan);
      boardAddonsHideProgress = stepHideProgress(boardAddonsHideProgress, shouldHideBoardAddons);

      if (selectedMeta?.bounds) {
        const { center, size } = selectedMeta.bounds;
        const exp = selectedMeta.explodeOffset || [0, 0, 0];
        const pad = selectedPart === 'case' ? 0.08 : 0.07;
        const pulseScale = 1 + 0.014 * Math.sin(tSec * 5.5);

        selectionBox.visible = true;
        selectionBox.position.set(
          center[0] + exp[0] * currentExplode,
          center[1] + exp[1] * currentExplode,
          center[2] + exp[2] * currentExplode,
        );
        selectionBox.scale.set(
          (size[0] + pad) * pulseScale,
          (size[1] + pad) * pulseScale,
          (size[2] + pad) * pulseScale,
        );
        selectionBoxMat.color.set(selectedMeta.darkAccent || '#FFB4A4');
        selectionBoxMat.opacity = 0.72 + 0.25 * Math.sin(tSec * 5.5);

        focusLight.color.set(selectedMeta.darkAccent || '#FFB4A4');
        focusLight.position.set(
          selectionBox.position.x + 0.25,
          selectionBox.position.y + 0.25,
          selectionBox.position.z + 1.05,
        );
        focusLight.intensity = 2.6;
      } else {
        selectionBox.visible = false;
        focusLight.intensity = 0;
      }

      for (let i = 0; i < meshRecords.length; i++) {
        const rec = meshRecords[i];
        const { mesh, partId } = rec;
        const mat = mesh.material;
        const isSelectedPart = selectedPart === partId;
        const hideProgress = rec.isCpuCoolerFan
          ? cpuCoolerHideProgress
          : rec.isBoardObstructor
            ? boardAddonsHideProgress
            : 0;
        const moveEase = hideProgress > 0.001 ? 1 - Math.pow(1 - hideProgress, 2.2) : 0;
        const revealOpacity =
          hideProgress <= 0.45 ? 1 : Math.max(0, 1 - (hideProgress - 0.45) / 0.55);

        mesh.visible = revealOpacity > 0.02;
        mesh.position.copy(rec.explodeLocalDelta).multiplyScalar(currentExplode);
        if (moveEase > 0.001) {
          tmpDeltaVec
            .copy(rec.revealLocalDelta)
            .multiplyScalar(moveEase);
          mesh.position.add(tmpDeltaVec);
        }
        mat.wireframe = Boolean(st.showWireframe);

        if (st.showWireframe) {
          const wireHex = PART_META[partId]?.darkAccent || '#FFB4A4';
          mat.color.set(wireHex);
          mat.transparent =
            revealOpacity < 0.99 ||
            (!isSelectedPart && (Boolean(selectedPart) || rec.isCaseShell || rec.isAcrylic));
          if (revealOpacity < 0.99) {
            mat.opacity = revealOpacity;
            mat.depthWrite = false;
          } else if (isSelectedPart) {
            mat.opacity = 1;
            mat.depthWrite = true;
          } else if (selectedPart) {
            mat.opacity = rec.isCaseShell || rec.isAcrylic ? 0.14 : 0.25;
            mat.depthWrite = false;
          } else {
            mat.opacity = rec.isCaseShell ? 0.35 : rec.isAcrylic ? 0.2 : 1;
            mat.depthWrite = !(rec.isCaseShell || rec.isAcrylic);
          }
        } else {
          mat.color.copy(rec.origColor);
          if (isSelectedPart) {
            tmpColor.set(PART_META[partId]?.darkAccent || '#FFB4A4');
            mat.color.lerp(tmpColor, 0.24);
          } else if (selectedPart) {
            mat.color.multiplyScalar(0.55);
          }

          if (revealOpacity < 0.99) {
            mat.transparent = true;
            mat.opacity = revealOpacity;
            mat.depthWrite = false;
          } else if ((st.xrayCase || autoXrayForInspect) && rec.isCaseShell && !isSelectedPart) {
            mat.transparent = true;
            mat.opacity = autoXrayForInspect ? 0.14 : 0.16;
            mat.depthWrite = false;
          } else {
            mat.transparent = rec.origTransparent;
            mat.opacity = rec.origOpacity;
            mat.depthWrite = rec.origDepthWrite;
          }
        }

        if (!mat.emissive) continue;

        if (st.showWireframe) {
          const isFocus =
            activeHoverPart === partId ||
            isSelectedPart ||
            activeBootPart === partId;
          mat.emissive.set(PART_META[partId]?.darkAccent || '#FFB4A4');
          mat.emissiveIntensity = isSelectedPart
            ? 1.65 + 0.35 * Math.sin(tSec * 5.5)
            : isFocus
              ? 1.35
              : selectedPart
                ? 0.22
                : 0.45;
        } else if ((rec.isEmisRoxo || rec.isEmisAzul) && !(isSelectedPart && (!lightsActive || rgbOff))) {
          if (lightsActive && !rgbOff) {
            if (st.rgbModeId === 'rainbow') {
              const hueShift = rec.isEmisRoxo ? 0 : 0.35;
              mat.emissive.setHSL((tSec * 0.18 + hueShift) % 1, 0.85, 0.55);
            } else if (st.rgbModeId === 'periwinkle') {
              mat.emissive.set(rec.isEmisRoxo ? '#C84B31' : '#77D2F3');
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
          const isPostHighlight = activeBootPart === partId;
          const isInteractiveHighlight =
            activeHoverPart === partId ||
            (hoveredPartLocal === 'power_io' && rec.isPowerIo);

          if (isPostHighlight) {
            mat.emissive.set('#C84B31');
            mat.emissiveIntensity = 0.55 + 0.3 * Math.sin(tSec * 9);
          } else if (isSelectedPart) {
            mat.emissive.set(PART_META[partId]?.darkAccent || '#FFB4A4');
            mat.emissiveIntensity = 0.95 + 0.4 * Math.sin(tSec * 5.5);
          } else if (isInteractiveHighlight) {
            mat.emissive.set(PART_META[partId]?.darkAccent || '#FFB4A4');
            mat.emissiveIntensity = 0.52;
          } else {
            mat.emissive.copy(rec.origEmissive);
            mat.emissiveIntensity = rec.origEmissiveIntensity;
          }
        }
      }

      // Update 3D Airflow Particles
      const airflowVisible = st.showAirflow && (st.isPoweredOn || st.isBooting);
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

          p.material.color.copy(tmpCoolColor).lerp(
            st.workload.id === 'render' ? tmpHotColor : tmpWarmColor,
            Math.max(0, (t - 0.35) / 0.65),
          );
          p.material.opacity = Math.sin(t * Math.PI) * 0.85;
        }
      }

      // Update 3D Power Delivery Pulses
      const powerVisible = st.showPowerFlow;
      powerGroup.visible = powerVisible;
      if (powerVisible) {
        const pulseSpeed = st.isPoweredOn
          ? st.workload.id === 'render'
            ? 0.95
            : 0.62
          : 0.25;
        for (let i = 0; i < powerTubeMeshes.length; i++) {
          powerTubeMeshes[i].material.opacity = st.isPoweredOn ? 0.32 : 0.1;
        }
        for (let i = 0; i < powerOrbs.length; i++) {
          const orb = powerOrbs[i];
          const ud = orb.userData;
          orb.visible = st.isPoweredOn || st.isBooting;
          if (orb.visible) {
            ud.t = (ud.t + dt * pulseSpeed) % 1;
            ud.curve.getPointAt(ud.t, orb.position);
          }
        }
      }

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
      selectionBoxGeo.dispose();
      selectionBoxMat.dispose();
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

  const inspectedMeta = selectedInspectId ? PART_META[selectedInspectId] : null;
  const displayedRpm = isPoweredOn ? workload.rpm : isBooting ? 1100 : 0;
  const displayedTemp = isPoweredOn ? workload.tempC : isBooting ? 35 : 28;
  const displayedWatts = isPoweredOn ? workload.watts : isBooting ? 95 : 0;

  return (
    <div
      className={
        isExpanded
          ? 'fixed inset-3 z-50 flex flex-col overflow-hidden rounded-[26px] border border-[#58413C] bg-[#1C110E] shadow-2xl sm:inset-6'
          : 'relative flex flex-col overflow-hidden rounded-[22px] border border-[#58413C] bg-[#1C110E]'
      }
    >
      {/* Top 3D Viewport Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#40312E] bg-[#291D1A] px-3 py-2.5 sm:px-4">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A6331B]/30 px-3 py-1 text-[10px] font-bold text-[#FFB4A4] sm:text-[11px]">
            <Box className="h-3.5 w-3.5 text-[#FFB4A4]" /> Model PC 3D Interaktif (pc.glb)
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {CAMERA_PRESETS.map((cam) => (
            <button
              key={cam.id}
              type="button"
              onClick={() => handleSelectCamera(cam.id)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                activeCameraId === cam.id
                  ? 'bg-[#A6331B] text-white'
                  : 'text-[#E0BFB9] hover:bg-[#342724] hover:text-[#FFEDE9]'
              }`}
            >
              {cam.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setIsExpanded((prev) => !prev)}
            title={isExpanded ? 'Kecilkan layar' : 'Perbesar tampilan 3D'}
            className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#342724] text-[#F5DDD9] transition hover:bg-[#40312E]"
          >
            {isExpanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Interactive Three.js Canvas Stage */}
      <div
        className={`relative w-full select-none ${
          isExpanded ? 'min-h-0 flex-1' : 'h-[430px] sm:h-[490px]'
        }`}
      >
        <div
          ref={mountRef}
          className="h-full w-full"
          style={{
            background:
              'radial-gradient(circle at 50% 42%, #342724 0%, #1C110E 62%, #160B09 100%)',
          }}
        />

        {/* Loading Overlay */}
        {!isLoaded && !loadError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[#160B09]/92 p-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A6331B]/25 text-[#FFB4A4]">
              <Cpu className="h-6 w-6 animate-spin" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#FFEDE9]">Memuat Model 3D PC...</p>
              <p className="mt-0.5 font-mono text-[11px] text-[#E0BFB9]">{loadProgress}% selesai</p>
            </div>
            <div className="h-1.5 w-44 overflow-hidden rounded-full bg-[#342724]">
              <div
                className="h-full rounded-full bg-[#A6331B] transition-all duration-200"
                style={{ width: `${Math.max(8, loadProgress)}%` }}
              />
            </div>
          </div>
        )}

        {loadError && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-[#160B09]/95 p-6 text-center">
            <p className="text-xs font-bold text-[#FFB4AB]">{loadError}</p>
          </div>
        )}

        {/* Top-Left Live Hardware Telemetry HUD */}
        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold backdrop-blur-md ${
              isPoweredOn
                ? 'bg-[#12533A]/85 text-[#95D4B3] ring-1 ring-[#95D4B3]/40'
                : isBooting
                  ? 'bg-[#A6331B]/45 text-[#FFEDE9] ring-1 ring-[#FFB4A4]/50'
                  : 'bg-[#291D1A]/85 text-[#E0BFB9] ring-1 ring-[#58413C]'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isPoweredOn
                  ? 'animate-pulse bg-[#95D4B3]'
                  : isBooting
                    ? 'animate-ping bg-[#FFB4A4]'
                    : 'bg-[#A78A84]'
              }`}
            />
            {isPoweredOn ? 'PC MENYALA' : isBooting ? 'POST AKTIF' : 'SIAGA (MATI)'}
          </span>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#291D1A]/85 px-2.5 py-1 font-mono text-[10px] font-bold text-[#F5DDD9] ring-1 ring-[#58413C] backdrop-blur-md">
            <Fan className={`h-3 w-3 text-[#77D2F3] ${displayedRpm > 0 ? 'animate-spin' : ''}`} />
            {displayedRpm} RPM
          </span>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#291D1A]/85 px-2.5 py-1 font-mono text-[10px] font-bold text-[#F5DDD9] ring-1 ring-[#58413C] backdrop-blur-md">
            <Thermometer className="h-3 w-3 text-[#FFB4A4]" />
            {displayedTemp}°C
          </span>

          <span className="hidden items-center gap-1 rounded-full bg-[#291D1A]/85 px-2.5 py-1 font-mono text-[10px] font-bold text-[#F5DDD9] ring-1 ring-[#58413C] backdrop-blur-md sm:inline-flex">
            <Zap className="h-3 w-3 text-[#FFB4A4]" />
            {displayedWatts} W
          </span>
        </div>

        {/* Hover Tooltip Pill */}
        {hoveredInfo && (
          <div className="pointer-events-none absolute right-3 top-3 z-10 max-w-[300px] rounded-2xl border border-[#58413C] bg-[#291D1A]/95 px-3.5 py-2.5 text-right shadow-lg backdrop-blur-md">
            <div className="text-xs font-extrabold text-[#FFEDE9]">{hoveredInfo.name}</div>
            <div className="mt-0.5 text-[11px] font-medium text-[#E0BFB9]">{hoveredInfo.subtitle}</div>
          </div>
        )}

        {/* Compact POST Boot Sequence Overlay */}
        {isBooting && (
          <div className="pointer-events-none absolute top-12 left-3 z-10 flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#C84B31]/60 bg-[#291D1A]/92 px-3 py-2 backdrop-blur-md">
            <span className="text-[10px] font-bold text-[#FFB4A4]">POST:</span>
            {BOOT_STEP_PART.map((partKey, idx) => {
              const label = partKey === 'mainboard' ? 'POST' : partKey.toUpperCase();
              const done = idx < bootStep;
              const active = idx === bootStep;
              return (
                <span
                  key={partKey}
                  className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-bold ${
                    done
                      ? 'bg-[#12533A] text-[#95D4B3]'
                      : active
                        ? 'animate-pulse bg-[#A6331B] text-white'
                        : 'bg-[#342724] text-[#E0BFB9]'
                  }`}
                >
                  {label}
                </span>
              );
            })}
          </div>
        )}

        {/* Interactive Component Inspector Card (shown inside canvas in Fullscreen mode) */}
        {isExpanded && inspectedMeta && (
          <div className="absolute right-3 bottom-3 left-3 z-20 rounded-2xl border border-[#8C716B]/50 bg-[#291D1A]/95 p-4 text-[#F5DDD9] shadow-2xl backdrop-blur-md sm:left-auto sm:w-[480px] md:w-[560px] sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="inline-block rounded-full bg-[#A6331B] px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-white">
                  {inspectedMeta.badge}
                </span>
                <h3 className="mt-1.5 text-sm font-extrabold text-[#FFEDE9] sm:text-base">
                  {inspectedMeta.name}
                </h3>
                <p className="font-mono text-[11px] font-semibold text-[#FFB4A4] sm:text-xs">
                  {inspectedMeta.spec}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onInspectPart?.(null)}
                aria-label="Tutup panel penjelasan"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#342724] text-[#E0BFB9] transition hover:bg-[#40312E] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-[#58413C]/60 pt-3 sm:grid-cols-2">
              <div className="rounded-xl bg-[#342724] p-3">
                <div className="text-[10px] font-bold tracking-wider text-[#FFB4A4] uppercase">
                  Fungsi Utama
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#FFEDE9] sm:text-[13px]">
                  {inspectedMeta.role}
                </p>
              </div>

              {inspectedMeta.howItWorks && (
                <div className="rounded-xl bg-[#342724] p-3">
                  <div className="text-[10px] font-bold tracking-wider text-[#95D4B3] uppercase">
                    Cara Kerja di Sistem
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[#F5DDD9] sm:text-[13px]">
                    {inspectedMeta.howItWorks}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#58413C]/60 bg-[#160B09] px-3 py-2 text-[11px]">
              <span className="font-semibold text-[#E0BFB9]">Jalur Daya:</span>
              <span className="font-mono font-bold text-[#77D2F3]">{inspectedMeta.powerRail}</span>
            </div>
          </div>
        )}

        {/* Navigation Hint */}
        {(!isExpanded || !inspectedMeta) && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-10 hidden items-center gap-2 rounded-full bg-[#291D1A]/85 px-3 py-1 text-[10px] font-medium text-[#E0BFB9] ring-1 ring-[#58413C] backdrop-blur-md sm:inline-flex">
            <RotateCcw className="h-3 w-3 text-[#FFB4A4]" />
            Seret untuk putar &bull; Scroll untuk zoom &bull; Klik komponen untuk inspeksi
          </div>
        )}
      </div>

      {/* Bottom Interactive 3D Simulation Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#40312E] bg-[#291D1A] px-3 py-3 sm:px-4">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={onTogglePower}
            disabled={isBooting}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold transition disabled:opacity-50 ${
              isPoweredOn
                ? 'bg-[#2C694E] text-white shadow-[0_0_16px_rgba(44,105,78,0.45)]'
                : 'bg-[#A6331B] text-white hover:bg-[#C84B31]'
            }`}
          >
            <Power className="h-3.5 w-3.5" />
            {isBooting ? 'POST...' : isPoweredOn ? 'Matikan PC' : 'Nyalakan PC (POST)'}
          </button>

          <div className="flex items-center gap-1 rounded-full bg-[#342724] p-0.5">
            {POWER_WORKLOAD_PROFILES.map((prof) => (
              <button
                key={prof.id}
                type="button"
                onClick={() => onChangeWorkload?.(prof.id)}
                className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                  workloadId === prof.id
                    ? 'bg-[#A6331B] text-white'
                    : 'text-[#E0BFB9] hover:text-white'
                }`}
              >
                {prof.id === 'idle' ? 'Idle' : prof.id === 'belajar' ? 'Belajar' : 'Render 3D'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsExploded((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition ${
              isExploded
                ? 'bg-[#A6331B] text-white'
                : 'bg-[#342724] text-[#F5DDD9] hover:bg-[#40312E]'
            }`}
          >
            <Layers className="h-3 w-3" /> {isExploded ? 'Satukan' : 'Bongkar 3D'}
          </button>

          <button
            type="button"
            onClick={() => setXrayCase((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition ${
              xrayCase
                ? 'bg-[#A6331B] text-white'
                : 'bg-[#342724] text-[#F5DDD9] hover:bg-[#40312E]'
            }`}
          >
            <Eye className="h-3 w-3" /> X-Ray Casing
          </button>

          <button
            type="button"
            onClick={() => setShowWireframe((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition ${
              showWireframe
                ? 'bg-[#C84B31] text-white ring-1 ring-[#FFB4A4]/50'
                : 'bg-[#342724] text-[#F5DDD9] hover:bg-[#40312E]'
            }`}
          >
            <Grid3x3 className="h-3 w-3" /> Wireframe
          </button>

          <button
            type="button"
            onClick={() => setShowAirflow((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition ${
              showAirflow
                ? 'bg-[#007F9D]/30 text-[#77D2F3] ring-1 ring-[#77D2F3]/40'
                : 'bg-[#342724] text-[#E0BFB9] hover:bg-[#40312E]'
            }`}
          >
            <Wind className="h-3 w-3" /> Airflow
          </button>

          <button
            type="button"
            onClick={() => setShowPowerFlow((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[10px] font-bold transition ${
              showPowerFlow
                ? 'bg-[#A6331B]/35 text-[#FFB4A4] ring-1 ring-[#FFB4A4]/40'
                : 'bg-[#342724] text-[#E0BFB9] hover:bg-[#40312E]'
            }`}
          >
            <Zap className="h-3 w-3" /> Aliran Daya
          </button>

          <button
            type="button"
            onClick={handleCycleRgb}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#342724] px-2.5 py-1.5 text-[10px] font-bold text-[#F5DDD9] transition hover:bg-[#40312E]"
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
  );
}

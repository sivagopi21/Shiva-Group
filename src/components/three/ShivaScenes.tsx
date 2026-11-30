import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { STUDY_DESTINATIONS, type SceneId, type StudyDestination } from '../../data/siteData';
import {
  afterSoftwareDraw,
  createBlueGlassMaterial,
  createBlueprintGridTexture,
  createChromeMaterial,
  createFacadeTexture,
  createGlobeTexture,
  createPosterTexture,
  createStudioRenderer,
  disposeSceneResources,
  latLonToVector3,
  prefersReducedMotion,
} from './sceneEngine';

interface SceneProps {
  sceneId: SceneId;
  className?: string;
  activeDestinationId?: string;
  onSelectDestination?: (destination: StudyDestination) => void;
  interactiveMode?: number;
}

interface ProjectedPin {
  destination: StudyDestination;
  x: number;
  y: number;
  visible: boolean;
}

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _dummy = new THREE.Object3D();

function createBeveledSPath(radius: number): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = (t - 0.5) * Math.PI * 2.15;
    const x = Math.sin(angle * 1.15) * radius * 0.72;
    const y = (t - 0.5) * radius * 1.9;
    const z = Math.cos(angle * 1.15) * radius * 0.62;
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, 64, 0.13, 16, false);
}

function createGraduationCap(chromeMat: THREE.Material, royalMat: THREE.Material, skyMat: THREE.Material): THREE.Group {
  const cap = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.18, 24), royalMat);
  base.position.y = 0.09;
  cap.add(base);

  const board = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.045, 0.66), chromeMat);
  board.position.y = 0.21;
  board.rotation.y = Math.PI / 4;
  cap.add(board);

  const button = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), skyMat);
  button.position.y = 0.25;
  cap.add(button);

  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.34, 8), skyMat);
  cord.position.set(0.26, 0.08, 0);
  cord.rotation.z = -0.35;
  cap.add(cord);

  return cap;
}

export function ShivaScene3D({
  sceneId,
  className = '',
  activeDestinationId,
  onSelectDestination,
  interactiveMode = 0,
}: SceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [globePins, setGlobePins] = useState<ProjectedPin[]>([]);

  const modeRef = useRef(interactiveMode);
  modeRef.current = interactiveMode;

  const activeDestRef = useRef(activeDestinationId);
  activeDestRef.current = activeDestinationId;

  const selectDestRef = useRef(onSelectDestination);
  selectDestRef.current = onSelectDestination;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const dark = sceneId === 'real-estate' || sceneId === 'study-abroad';
    const ctx = createStudioRenderer(container, dark);
    if (!ctx) {
      setFallbackActive(true);
      return;
    }

    const { scene, camera, renderer, isSoftwareGl, maxAnisotropy } = ctx;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const reducedMotion = prefersReducedMotion();
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Shared materials
    const glassMat = createBlueGlassMaterial(isSoftwareGl, { color: 0x258bee, opacity: 0.44 });
    const skyGlassMat = createBlueGlassMaterial(isSoftwareGl, { color: 0x16b9ed, opacity: 0.38, roughness: 0.06 });
    const chromeMat = createChromeMaterial(0xeaf3ff);
    const navyMat = new THREE.MeshStandardMaterial({ color: 0x0b1f46, roughness: 0.32, metalness: 0.42 });
    const royalMat = new THREE.MeshStandardMaterial({ color: 0x164a9c, roughness: 0.28, metalness: 0.35 });
    const electricMat = new THREE.MeshStandardMaterial({
      color: 0x258bee,
      emissive: 0x164a9c,
      emissiveIntensity: 0.35,
      roughness: 0.22,
      metalness: 0.3,
    });
    const whiteArchMat = new THREE.MeshStandardMaterial({ color: 0xf8fbff, roughness: 0.42, metalness: 0.08 });
    const skyGlowMat = new THREE.MeshStandardMaterial({
      color: 0x16b9ed,
      emissive: 0x16b9ed,
      emissiveIntensity: 0.75,
      roughness: 0.15,
      metalness: 0.1,
    });

    // Pointer tracking (relative to container)
    const pointerTarget = { x: 0, y: 0 };
    const pointerSmooth = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      pointerTarget.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerTarget.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };
    const handlePointerLeave = () => {
      pointerTarget.x = 0;
      pointerTarget.y = 0;
    };
    container.addEventListener('pointermove', handlePointerMove, { passive: true });
    container.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    // Scene-specific animation hooks
    let updateScene = (_elapsed: number, _dt: number) => {};
    let frameCounter = 0;

    if (sceneId === 'hero') {
      camera.position.set(0, 0.4, 7.6);
      camera.lookAt(0, 0, 0);

      // Core optical blue glass sphere + inner illuminated core
      const coreSphere = new THREE.Mesh(new THREE.SphereGeometry(1.48, 48, 48), glassMat);
      coreSphere.renderOrder = 3;
      rootGroup.add(coreSphere);

      const innerCore = new THREE.Mesh(new THREE.IcosahedronGeometry(0.74, 2), royalMat);
      rootGroup.add(innerCore);

      // Sculpted geometric 3D S-emblem ribbon wrapping core
      const sRibbon = new THREE.Mesh(createBeveledSPath(1.22), chromeMat);
      rootGroup.add(sRibbon);

      // Concentric beveled glass & chrome orbital rings
      const outerRing = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.085, 24, 96), skyGlassMat);
      outerRing.rotation.x = Math.PI * 0.38;
      outerRing.rotation.y = Math.PI * 0.14;
      rootGroup.add(outerRing);

      const midRing = new THREE.Mesh(new THREE.TorusGeometry(1.92, 0.04, 20, 84), chromeMat);
      midRing.rotation.x = -Math.PI * 0.28;
      midRing.rotation.z = Math.PI * 0.22;
      rootGroup.add(midRing);

      const innerHalo = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.02, 16, 96), electricMat);
      innerHalo.rotation.x = Math.PI * 0.48;
      rootGroup.add(innerHalo);

      // 4 orbiting geometric architectural prisms (representing the 4 verticals)
      const satelliteGroup = new THREE.Group();
      rootGroup.add(satelliteGroup);
      const satMeshes: THREE.Mesh[] = [];
      const satGeos = [
        new THREE.OctahedronGeometry(0.28, 0),
        new THREE.BoxGeometry(0.42, 0.56, 0.42),
        new THREE.SphereGeometry(0.25, 24, 24),
        new THREE.CylinderGeometry(0.22, 0.28, 0.44, 6),
      ];
      satGeos.forEach((geo, idx) => {
        const angle = (idx / 4) * Math.PI * 2;
        const m = new THREE.Mesh(geo, idx % 2 === 0 ? whiteArchMat : chromeMat);
        m.position.set(Math.cos(angle) * 2.65, Math.sin(angle * 2) * 0.65, Math.sin(angle) * 2.15);
        satelliteGroup.add(m);
        satMeshes.push(m);
      });

      // Instanced subtle light particles (44 points)
      const particleCount = 44;
      const pGeo = new THREE.SphereGeometry(0.036, 8, 8);
      const particles = new THREE.InstancedMesh(pGeo, skyGlowMat, particleCount);
      particles.frustumCulled = false;
      const pSeeds = Array.from({ length: particleCount }, (_, i) => ({
        r: 2.3 + (i % 7) * 0.28,
        speed: 0.18 + (i % 5) * 0.05,
        phase: (i / particleCount) * Math.PI * 2,
        yAmp: 1.5 + (i % 4) * 0.35,
      }));
      rootGroup.add(particles);

      updateScene = (elapsed, dt) => {
        pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 4.5, dt);
        pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 4.5, dt);

        rootGroup.rotation.y = elapsed * 0.22 + pointerSmooth.x * 0.42;
        rootGroup.rotation.x = Math.sin(elapsed * 0.45) * 0.08 - pointerSmooth.y * 0.28;

        sRibbon.rotation.y = -elapsed * 0.32;
        innerCore.rotation.x = elapsed * 0.3;
        innerCore.rotation.y = elapsed * 0.42;
        outerRing.rotation.z = elapsed * 0.25;
        midRing.rotation.z = -elapsed * 0.34;
        satelliteGroup.rotation.y = -elapsed * 0.26;

        satMeshes.forEach((m, i) => {
          m.rotation.x = elapsed * 0.5 + i;
          m.rotation.y = elapsed * 0.4 + i;
          m.position.y = Math.sin(elapsed * 1.1 + i * 1.5) * 0.55;
        });

        pSeeds.forEach((seed, i) => {
          const a = seed.phase + elapsed * seed.speed;
          _dummy.position.set(
            Math.cos(a) * seed.r,
            Math.sin(elapsed * 0.7 + seed.phase) * seed.yAmp,
            Math.sin(a) * seed.r * 0.85
          );
          const s = 0.65 + Math.sin(elapsed * 1.6 + i) * 0.35;
          _dummy.scale.setScalar(s);
          _dummy.updateMatrix();
          particles.setMatrixAt(i, _dummy.matrix);
        });
        particles.instanceMatrix.needsUpdate = true;
      };
    } else if (sceneId === 'design-marketing') {
      camera.position.set(0, 0.35, 7.8);
      camera.lookAt(0, 0, 0);

      const posters: THREE.Group[] = [];
      const variants: Array<'identity' | 'campaign' | 'digital'> = ['identity', 'campaign', 'digital'];

      variants.forEach((variant, idx) => {
        const panel = new THREE.Group();
        const tex = createPosterTexture(variant, maxAnisotropy);
        const faceMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.28, metalness: 0.06 });

        const frame = new THREE.Mesh(new THREE.BoxGeometry(2.05, 2.72, 0.09), chromeMat);
        panel.add(frame);

        const print = new THREE.Mesh(new THREE.PlaneGeometry(1.92, 2.58), faceMat);
        print.position.z = 0.048;
        panel.add(print);

        const glassOverlay = new THREE.Mesh(new THREE.BoxGeometry(2.14, 2.8, 0.025), skyGlassMat);
        glassOverlay.position.z = 0.075;
        panel.add(glassOverlay);

        panel.position.set((idx - 1) * 2.15, (idx === 1 ? 0.2 : -0.15), idx === 1 ? 0.55 : -0.35);
        rootGroup.add(panel);
        posters.push(panel);
      });

      // Floating geometric branding accents
      const cubeAccent = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.56, 0.56), electricMat);
      cubeAccent.position.set(-2.9, 1.5, 0.9);
      rootGroup.add(cubeAccent);

      const ringAccent = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.07, 16, 48), skyGlowMat);
      ringAccent.position.set(2.8, -1.2, 0.8);
      rootGroup.add(ringAccent);

      const glassBar = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.14, 0.36), glassMat);
      glassBar.position.set(0, -1.85, 0.35);
      rootGroup.add(glassBar);

      updateScene = (elapsed, dt) => {
        pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 4, dt);
        pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 4, dt);

        const mode = modeRef.current % 3;
        posters.forEach((p, idx) => {
          let tx = (idx - 1) * 2.15;
          let ty = idx === 1 ? 0.25 : -0.1;
          let tz = idx === 1 ? 0.65 : -0.35;
          let ry = (idx - 1) * -0.26;

          if (mode === 1) {
            // Campaign staggered cascade
            tx = (idx - 1) * 1.45;
            ty = (1 - idx) * 0.45;
            tz = idx * 0.55 - 0.3;
            ry = -0.32 + idx * 0.12;
          } else if (mode === 2) {
            // Digital arc showcase
            const a = (idx - 1) * 0.55;
            tx = Math.sin(a) * 3.1;
            ty = Math.cos(a) * 0.35 - 0.1;
            tz = Math.cos(a) * 0.8 - 0.25;
            ry = -a * 0.7;
          }

          p.position.x = THREE.MathUtils.damp(p.position.x, tx, 4.2, dt);
          p.position.y = THREE.MathUtils.damp(p.position.y, ty + Math.sin(elapsed * 1.1 + idx) * 0.12, 4.2, dt);
          p.position.z = THREE.MathUtils.damp(p.position.z, tz, 4.2, dt);
          p.rotation.y = THREE.MathUtils.damp(p.rotation.y, ry + pointerSmooth.x * 0.18, 4.2, dt);
          p.rotation.x = THREE.MathUtils.damp(p.rotation.x, -pointerSmooth.y * 0.1, 4.2, dt);
        });

        cubeAccent.rotation.x = elapsed * 0.6;
        cubeAccent.rotation.y = elapsed * 0.8;
        ringAccent.rotation.x = elapsed * 0.5;
        ringAccent.rotation.z = elapsed * 0.4;
      };
    } else if (sceneId === 'real-estate') {
      camera.position.set(5.4, 4.1, 6.2);
      camera.lookAt(0, 1.0, 0);
      scene.fog = new THREE.FogExp2(0x0b1f46, 0.045);

      const archGroup = new THREE.Group();
      rootGroup.add(archGroup);

      // Holographic architectural blueprint floor
      const bpTex = createBlueprintGridTexture(maxAnisotropy);
      const blueprintFloor = new THREE.Mesh(
        new THREE.PlaneGeometry(9.6, 9.6),
        new THREE.MeshBasicMaterial({ map: bpTex, transparent: true, opacity: 0.9, depthWrite: false })
      );
      blueprintFloor.rotation.x = -Math.PI / 2;
      blueprintFloor.position.y = -0.02;
      archGroup.add(blueprintFloor);

      // Ground architectural plinth
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.22, 4.4), navyMat);
      plinth.position.y = 0.11;
      archGroup.add(plinth);

      // Main glass residential tower (multi-part composite)
      const facadeTex = createFacadeTexture(maxAnisotropy);
      const facadeMat = new THREE.MeshStandardMaterial({
        map: facadeTex,
        roughness: 0.18,
        metalness: 0.62,
        envMapIntensity: 1.4,
      });

      const towerPodium = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.55, 2.15), whiteArchMat);
      towerPodium.position.set(-0.9, 0.5, -0.35);
      archGroup.add(towerPodium);

      const towerCore = new THREE.Mesh(new THREE.BoxGeometry(1.68, 3.6, 1.68), facadeMat);
      towerCore.position.set(-0.9, 2.58, -0.35);
      archGroup.add(towerCore);

      const towerGlassWrap = new THREE.Mesh(new THREE.BoxGeometry(1.78, 3.5, 1.78), skyGlassMat);
      towerGlassWrap.position.set(-0.9, 2.58, -0.35);
      archGroup.add(towerGlassWrap);

      const towerCrown = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.16, 1.88), chromeMat);
      towerCrown.position.set(-0.9, 4.44, -0.35);
      archGroup.add(towerCrown);

      // Horizontal sky-terrace balconies
      [1.45, 2.45, 3.45].forEach((yPos) => {
        const slab = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.08, 1.98), whiteArchMat);
        slab.position.set(-0.9, yPos, -0.35);
        archGroup.add(slab);
      });

      // Adjacent modern cantilevered villa (multi-part)
      const villaBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.72, 1.65), whiteArchMat);
      villaBase.position.set(1.45, 0.58, 0.55);
      archGroup.add(villaBase);

      const villaGlass = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.56, 1.48), glassMat);
      villaGlass.position.set(1.45, 0.58, 0.62);
      archGroup.add(villaGlass);

      const villaUpper = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.62, 1.4), whiteArchMat);
      villaUpper.position.set(1.22, 1.24, 0.32);
      archGroup.add(villaUpper);

      const villaRoof = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.09, 1.75), chromeMat);
      villaRoof.position.set(1.32, 1.58, 0.42);
      archGroup.add(villaRoof);

      // Reflecting water strip in front of villa (strict blue palette)
      const pool = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.04, 0.65), skyGlowMat);
      pool.position.set(1.45, 0.24, 1.68);
      archGroup.add(pool);

      // Floating blueprint wireframe halo above site
      const haloWire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(5.9, 4.6, 4.7)),
        new THREE.LineBasicMaterial({ color: 0x16b9ed, transparent: true, opacity: 0.3 })
      );
      haloWire.position.set(0, 2.4, 0);
      archGroup.add(haloWire);

      updateScene = (elapsed, dt) => {
        pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 3.5, dt);
        pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 3.5, dt);

        const mode = modeRef.current % 3;
        const targetCamX = mode === 1 ? 3.9 : mode === 2 ? 0.2 : 5.4;
        const targetCamY = mode === 1 ? 2.4 : mode === 2 ? 7.4 : 4.1;
        const targetCamZ = mode === 1 ? 4.8 : mode === 2 ? 4.4 : 6.2;

        camera.position.x = THREE.MathUtils.damp(camera.position.x, targetCamX + pointerSmooth.x * 0.9, 3.2, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, targetCamY + pointerSmooth.y * 0.5, 3.2, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, targetCamZ, 3.2, dt);
        camera.lookAt(0, 1.35, 0);

        archGroup.rotation.y = elapsed * 0.16;
      };
    } else if (sceneId === 'study-abroad') {
      camera.position.set(0, 0.4, 6.9);
      camera.lookAt(0, 0, 0);

      const globeRadius = 2.08;
      const globeGroup = new THREE.Group();
      rootGroup.add(globeGroup);

      // Globe sphere with procedural continents + meridian grid
      const globeTex = createGlobeTexture(maxAnisotropy);
      const globeMat = new THREE.MeshPhysicalMaterial({
        map: globeTex,
        roughness: 0.34,
        metalness: 0.18,
        clearcoat: 0.65,
        clearcoatRoughness: 0.22,
      });
      const globeMesh = new THREE.Mesh(new THREE.SphereGeometry(globeRadius, 56, 56), globeMat);
      globeGroup.add(globeMesh);

      // Subtle atmospheric glass shell
      const atmosShell = new THREE.Mesh(
        new THREE.SphereGeometry(globeRadius + 0.08, 40, 40),
        new THREE.MeshBasicMaterial({
          color: 0x16b9ed,
          transparent: true,
          opacity: 0.08,
          side: THREE.BackSide,
          depthWrite: false,
        })
      );
      globeGroup.add(atmosShell);

      // Concentric orbital rings
      const orbitRingA = new THREE.Mesh(new THREE.TorusGeometry(2.68, 0.02, 12, 96), skyGlowMat);
      orbitRingA.rotation.x = Math.PI * 0.42;
      orbitRingA.rotation.y = 0.25;
      rootGroup.add(orbitRingA);

      const orbitRingB = new THREE.Mesh(new THREE.TorusGeometry(2.96, 0.015, 12, 96), chromeMat);
      orbitRingB.rotation.x = -Math.PI * 0.34;
      orbitRingB.rotation.z = 0.35;
      rootGroup.add(orbitRingB);

      // Hyderabad origin pin (17.385° N, 78.486° E)
      const hydPos = latLonToVector3(17.385, 78.486, globeRadius + 0.03);
      const hydPin = new THREE.Mesh(new THREE.SphereGeometry(0.075, 16, 16), whiteArchMat);
      hydPin.position.copy(hydPos);
      globeGroup.add(hydPin);

      // Destination markers & curved trajectory arcs from Hyderabad
      const markerMap = new Map<string, { pos: THREE.Vector3; ring: THREE.Mesh; dest: StudyDestination }>();

      STUDY_DESTINATIONS.forEach((dest) => {
        const destPos = latLonToVector3(dest.lat, dest.lon, globeRadius + 0.035);

        const pinDot = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), skyGlowMat);
        pinDot.position.copy(destPos);
        globeGroup.add(pinDot);

        const pinHalo = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.014, 10, 28), whiteArchMat);
        pinHalo.position.copy(destPos);
        pinHalo.lookAt(destPos.clone().multiplyScalar(2));
        globeGroup.add(pinHalo);

        // Curved flight trajectory arc
        const mid = hydPos.clone().add(destPos).multiplyScalar(0.5).normalize().multiplyScalar(globeRadius + 0.65);
        const arcCurve = new THREE.QuadraticBezierCurve3(hydPos, mid, destPos);
        const arcPoints = arcCurve.getPoints(36);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(arcPoints);
        const arcLine = new THREE.Line(
          arcGeo,
          new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55 })
        );
        globeGroup.add(arcLine);

        markerMap.set(dest.id, { pos: destPos, ring: pinHalo, dest });
      });

      // Orbiting miniature Graduation Cap & Passport booklet accents
      const capObj = createGraduationCap(chromeMat, royalMat, skyGlowMat);
      capObj.scale.setScalar(0.75);
      rootGroup.add(capObj);

      const passportGroup = new THREE.Group();
      const passportCover = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.58, 0.06), royalMat);
      const passportEmblem = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.015, 10, 24), chromeMat);
      passportEmblem.position.z = 0.036;
      passportGroup.add(passportCover, passportEmblem);
      rootGroup.add(passportGroup);

      let targetRotY = -2.2;
      let targetRotX = 0.28;
      let autoSpin = 0;

      updateScene = (elapsed, dt) => {
        const selectedId = activeDestRef.current;
        if (selectedId) {
          const found = STUDY_DESTINATIONS.find((d) => d.id === selectedId);
          if (found) {
            // Rotate globe so selected country faces the camera
            const lonRad = THREE.MathUtils.degToRad(found.lon);
            const latRad = THREE.MathUtils.degToRad(found.lat);
            targetRotY = -lonRad - Math.PI / 2;
            targetRotX = THREE.MathUtils.clamp(latRad * 0.55, -0.55, 0.65);
          }
        } else {
          autoSpin += dt * 0.18;
          targetRotY = -2.1 + autoSpin;
          targetRotX = 0.24;
        }

        globeGroup.rotation.y = THREE.MathUtils.damp(globeGroup.rotation.y, targetRotY, 3.2, dt);
        globeGroup.rotation.x = THREE.MathUtils.damp(globeGroup.rotation.x, targetRotX, 3.2, dt);

        orbitRingA.rotation.z = elapsed * 0.16;
        orbitRingB.rotation.z = -elapsed * 0.12;

        // Orbiting cap & passport
        const capAngle = elapsed * 0.42;
        capObj.position.set(Math.cos(capAngle) * 2.85, 0.8 + Math.sin(elapsed * 1.1) * 0.25, Math.sin(capAngle) * 2.2);
        capObj.rotation.y = -capAngle;
        capObj.rotation.z = Math.sin(elapsed) * 0.15;

        const passAngle = elapsed * 0.36 + Math.PI;
        passportGroup.position.set(
          Math.cos(passAngle) * 2.75,
          -0.75 + Math.cos(elapsed * 0.9) * 0.22,
          Math.sin(passAngle) * 2.15
        );
        passportGroup.rotation.y = passAngle + 0.5;

        // Project 3D pins to 2D semantic DOM labels every 2nd frame
        frameCounter++;
        if (frameCounter % 2 === 0) {
          const rectW = container.clientWidth;
          const rectH = container.clientHeight;
          const projected: ProjectedPin[] = [];
          globeGroup.updateMatrixWorld();

          markerMap.forEach(({ pos, ring, dest }) => {
            const isActive = activeDestRef.current === dest.id;
            const ringScale = isActive ? 1.35 + Math.sin(elapsed * 3) * 0.15 : 1.0;
            ring.scale.setScalar(ringScale);

            _vec3A.copy(pos).applyMatrix4(globeGroup.matrixWorld);
            // Check front-facing relative to camera
            _vec3B.copy(_vec3A).normalize();
            const facing = _vec3B.z > 0.12;
            _vec3A.project(camera);

            projected.push({
              destination: dest,
              x: ((_vec3A.x + 1) / 2) * rectW,
              y: ((-_vec3A.y + 1) / 2) * rectH,
              visible: facing && _vec3A.z < 1,
            });
          });
          setGlobePins(projected);
        }
      };
    } else if (sceneId === 'education-loans') {
      camera.position.set(5.4, 3.8, 6.8);
      camera.lookAt(0, 1.3, 0);

      const stairGroup = new THREE.Group();
      rootGroup.add(stairGroup);

      // 7 ascending architectural progression steps
      const stepCount = 7;
      const stepMeshes: THREE.Mesh[] = [];
      for (let i = 0; i < stepCount; i++) {
        const w = 1.9 - i * 0.06;
        const h = 0.28 + i * 0.42;
        const d = 0.9;
        const step = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          i % 2 === 0 ? whiteArchMat : glassMat
        );
        step.position.set((i - 3) * 0.72, h / 2 - 0.8, (3 - i) * 0.32);
        stairGroup.add(step);
        stepMeshes.push(step);

        // Luminous top edge strip on each step
        const edge = new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, 0.035, d + 0.02), skyGlowMat);
        edge.position.set((i - 3) * 0.72, h - 0.8, (3 - i) * 0.32);
        stairGroup.add(edge);
      }

      // Vertical sky-blue light beams along ascent
      [-1.4, 0.1, 1.55].forEach((x, idx) => {
        const beam = new THREE.Mesh(
          new THREE.CylinderGeometry(0.028, 0.028, 3.6 + idx * 0.65, 12),
          skyGlassMat
        );
        beam.position.set(x, 1.3 + idx * 0.3, -1.1);
        stairGroup.add(beam);
      });

      // Sculpted Graduation Cap floating above summit step
      const summitCap = createGraduationCap(chromeMat, royalMat, skyGlowMat);
      summitCap.position.set(2.15, 2.95, -0.95);
      summitCap.scale.setScalar(1.32);
      stairGroup.add(summitCap);

      // Summit halo ring
      const summitHalo = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.025, 14, 64), skyGlowMat);
      summitHalo.position.set(2.15, 2.75, -0.95);
      summitHalo.rotation.x = Math.PI / 2;
      stairGroup.add(summitHalo);

      updateScene = (elapsed, dt) => {
        pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 4, dt);
        pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 4, dt);

        stairGroup.rotation.y = -0.25 + Math.sin(elapsed * 0.35) * 0.22 + pointerSmooth.x * 0.28;
        summitCap.position.y = 2.95 + Math.sin(elapsed * 1.6) * 0.16;
        summitCap.rotation.y = elapsed * 0.65;
        summitHalo.rotation.z = elapsed * 0.5;
      };
    } else if (sceneId === 'about-network') {
      camera.position.set(0, 0.6, 7.6);
      camera.lookAt(0, 0, 0);

      // Central circular emblem hub
      const hubSphere = new THREE.Mesh(new THREE.SphereGeometry(0.82, 40, 40), glassMat);
      rootGroup.add(hubSphere);

      const hubRing = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.06, 20, 72), chromeMat);
      rootGroup.add(hubRing);

      const hubS = new THREE.Mesh(createBeveledSPath(0.68), royalMat);
      rootGroup.add(hubS);

      // 4 interconnected vertical satellite spheres + chrome architectural struts
      const nodeOffsets: Array<[number, number, number]> = [
        [-2.35, 1.15, 0.65],
        [2.35, 1.05, -0.55],
        [-2.05, -1.25, -0.75],
        [2.2, -1.15, 0.72],
      ];

      const satGroups: THREE.Group[] = [];
      nodeOffsets.forEach(([x, y, z], idx) => {
        const nodePos = new THREE.Vector3(x, y, z);
        const sat = new THREE.Group();
        sat.position.copy(nodePos);

        const sphere = new THREE.Mesh(
          new THREE.SphereGeometry(0.46, 32, 32),
          idx % 2 === 0 ? skyGlassMat : glassMat
        );
        const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), idx % 2 === 0 ? royalMat : electricMat);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.022, 12, 48), chromeMat);
        ring.rotation.x = Math.PI * 0.4;
        sat.add(sphere, core, ring);
        rootGroup.add(sat);
        satGroups.push(sat);

        // Strut connecting hub to satellite
        const strutCurve = new THREE.LineCurve3(new THREE.Vector3(0, 0, 0), nodePos);
        const strut = new THREE.Mesh(new THREE.TubeGeometry(strutCurve, 8, 0.025, 8, false), chromeMat);
        rootGroup.add(strut);
      });

      // Outer geometric architectural frame connecting satellites
      const loopCurve = new THREE.CatmullRomCurve3(
        nodeOffsets.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        true
      );
      const outerLink = new THREE.Mesh(new THREE.TubeGeometry(loopCurve, 64, 0.016, 8, true), skyGlowMat);
      rootGroup.add(outerLink);

      updateScene = (elapsed, dt) => {
        pointerSmooth.x = THREE.MathUtils.damp(pointerSmooth.x, pointerTarget.x, 4, dt);
        pointerSmooth.y = THREE.MathUtils.damp(pointerSmooth.y, pointerTarget.y, 4, dt);

        rootGroup.rotation.y = elapsed * 0.2 + pointerSmooth.x * 0.35;
        rootGroup.rotation.x = Math.sin(elapsed * 0.4) * 0.08 - pointerSmooth.y * 0.2;
        hubRing.rotation.x = elapsed * 0.38;
        hubRing.rotation.y = elapsed * 0.25;
        satGroups.forEach((sg, idx) => {
          sg.rotation.y = -elapsed * 0.5 + idx;
        });
      };
    }

    // Resize handling
    const handleResize = () => {
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // WebGL context loss safety
    const onContextLost = (e: Event) => {
      e.preventDefault();
      isRunning = false;
    };
    const onContextRestored = () => {
      isRunning = isInView && !reducedMotion;
      if (isRunning) scheduleNext();
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Viewport visibility observer so offscreen 3D scenes pause cleanly
    let isInView = true;
    let isRunning = !reducedMotion;
    let frameId = 0;
    let timerId = 0;
    let disposed = false;

    const clock = new THREE.Clock();
    let elapsed = 0;

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const drawFrame = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      elapsed += dt;
      updateScene(elapsed, dt);
      renderer.render(scene, camera);

      if (!isRunning || reducedMotion) return;
      scheduleNext();
    };

    const scheduleNext = () => {
      if (disposed || !isRunning) return;
      if (isSoftwareGl) {
        afterSoftwareDraw(renderer, drawFrame, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(drawFrame);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? true;
        isInView = visible;
        if (visible && !reducedMotion && !isRunning) {
          isRunning = true;
          clock.getDelta();
          scheduleNext();
        } else if (!visible) {
          isRunning = false;
          cancelAnimationFrame(frameId);
          clearTimeout(timerId);
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // Initial render
    updateScene(0.01, 0.016);
    renderer.render(scene, camera);
    if (isRunning) {
      scheduleNext();
    }

    return () => {
      disposed = true;
      isRunning = false;
      cancelAnimationFrame(frameId);
      clearTimeout(timerId);
      io.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointermove', handlePointerMove);
      container.removeEventListener('pointerleave', handlePointerLeave);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      disposeSceneResources(ctx);
    };
  }, [sceneId]);

  if (fallbackActive) {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-[#164A9C]/15 bg-gradient-to-br from-[#0B1F46] via-[#164A9C] to-[#258BEE] p-8 text-white ${className}`}
      >
        <div className="text-center">
          <div className="mx-auto mb-4 h-20 w-20 rounded-full border border-[#16B9ED]/50 bg-[#258BEE]/25" />
          <p className="font-display text-lg font-semibold tracking-tight">SHIVA GROUP Interactive Visual</p>
          <p className="mt-1 text-sm text-[#EAF3FF]/80">Blue architectural 3D showcase</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div ref={mountRef} className="h-full w-full" aria-hidden="true" />

      {/* Semantic interactive DOM markers projected onto the Study Abroad 3D Globe */}
      {sceneId === 'study-abroad' && globePins.length > 0 && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {globePins.map(({ destination, x, y, visible }) => {
            const isSelected = activeDestinationId === destination.id;
            return (
              <button
                key={destination.id}
                type="button"
                onClick={() => selectDestRef.current?.(destination)}
                style={{
                  transform: `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) translate(-50%, -115%)`,
                  opacity: visible ? 1 : 0,
                  pointerEvents: visible ? 'auto' : 'none',
                }}
                className={`absolute left-0 top-0 rounded-md border px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-opacity duration-200 ${
                  isSelected
                    ? 'border-[#16B9ED] bg-[#258BEE] text-white shadow-lg shadow-[#258BEE]/35'
                    : 'border-white/25 bg-[#0B1F46]/90 text-[#EAF3FF] hover:border-[#16B9ED] hover:bg-[#164A9C]'
                }`}
              >
                {destination.name}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

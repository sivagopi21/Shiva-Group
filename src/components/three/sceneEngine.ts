import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let cachedSoftwareGl: boolean | null = null;
let cachedWebGlAvailable: boolean | null = null;

export function detectWebGlSupport(): { available: boolean; isSoftwareGl: boolean } {
  if (cachedWebGlAvailable !== null && cachedSoftwareGl !== null) {
    return { available: cachedWebGlAvailable, isSoftwareGl: cachedSoftwareGl };
  }
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) {
      cachedWebGlAvailable = false;
      cachedSoftwareGl = true;
      return { available: false, isSoftwareGl: true };
    }
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    cachedWebGlAvailable = true;
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { available: true, isSoftwareGl: cachedSoftwareGl };
  } catch {
    cachedWebGlAvailable = false;
    cachedSoftwareGl = true;
    return { available: false, isSoftwareGl: true };
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface StudioContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  isSoftwareGl: boolean;
  maxAnisotropy: number;
  disposables: Array<{ dispose: () => void }>;
}

export function createBlueGlassMaterial(
  isSoftwareGl: boolean,
  options?: { color?: number; opacity?: number; roughness?: number; ior?: number; thickness?: number }
): THREE.MeshPhysicalMaterial {
  const color = options?.color ?? 0x258bee;
  return new THREE.MeshPhysicalMaterial({
    color,
    metalness: 0.05,
    roughness: options?.roughness ?? 0.08,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? (options?.opacity ?? 0.48) : 1,
    ior: options?.ior ?? 1.48,
    thickness: options?.thickness ?? 1.2,
    attenuationColor: new THREE.Color(0x164a9c),
    attenuationDistance: 2.6,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.3,
  });
}

export function createChromeMaterial(tint = 0xdbeafe): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: tint,
    metalness: 0.94,
    roughness: 0.14,
    clearcoat: 0.6,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.45,
  });
}

export function createStudioRenderer(container: HTMLElement, dark = false): StudioContext | null {
  const { available, isSoftwareGl } = detectWebGlSupport();
  if (!available) return null;

  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 260);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    alpha: true,
    powerPreference: 'high-performance',
  });

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = dark ? 1.15 : 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height, false);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  pmrem.dispose();

  // Balanced 3-point studio rig (warm key, cool hemisphere fill, sky-blue rim)
  const hemi = new THREE.HemisphereLight(dark ? 0x60a5fa : 0xeaf3ff, dark ? 0x0b1f46 : 0xc7dcf8, dark ? 0.9 : 1.15);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff8ef, dark ? 1.7 : 1.85);
  keyLight.position.set(6, 9, 7);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x16b9ed, dark ? 1.55 : 1.1);
  rimLight.position.set(-7, 4, -6);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x258bee, dark ? 0.85 : 0.55);
  fillLight.position.set(4, -3, -5);
  scene.add(fillLight);

  return {
    scene,
    camera,
    renderer,
    isSoftwareGl,
    maxAnisotropy: renderer.capabilities.getMaxAnisotropy(),
    disposables: [envTarget],
  };
}

export function disposeSceneResources(ctx: StudioContext): void {
  ctx.scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      obj.geometry?.dispose();
      const mat = obj.material;
      if (Array.isArray(mat)) {
        mat.forEach((m) => disposeMaterialTextures(m));
      } else if (mat) {
        disposeMaterialTextures(mat);
      }
    }
  });
  ctx.disposables.forEach((d) => d.dispose());
  ctx.renderer.dispose();
}

function disposeMaterialTextures(material: THREE.Material): void {
  const record = material as unknown as Record<string, unknown>;
  const mapKeys = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap'];
  for (const key of mapKeys) {
    const val = record[key];
    if (val instanceof THREE.Texture) {
      val.dispose();
    }
  }
  material.dispose();
}

export function afterSoftwareDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  registerTimer: (id: number) => void
): void {
  const gl = renderer.getContext();
  if ('fenceSync' in gl && typeof gl.fenceSync === 'function') {
    const gl2 = gl as WebGL2RenderingContext;
    const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl2.flush();
    const poll = () => {
      const state = sync ? gl2.getSyncParameter(sync, gl2.SYNC_STATUS) : gl2.SIGNALED;
      if (state === gl2.UNSIGNALED) {
        registerTimer(window.setTimeout(poll, 5));
      } else {
        if (sync) gl2.deleteSync(sync);
        registerTimer(window.setTimeout(cb, 80));
      }
    };
    registerTimer(window.setTimeout(poll, 5));
  } else {
    registerTimer(window.setTimeout(cb, 90));
  }
}

export function latLonToVector3(lat: number, lon: number, radius: number, out = new THREE.Vector3()): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
  return out;
}

export function createGlobeTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
  bg.addColorStop(0, '#091B3D');
  bg.addColorStop(0.5, '#0F2C63');
  bg.addColorStop(1, '#081836');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle latitude & longitude grid
  ctx.strokeStyle = 'rgba(22, 185, 237, 0.2)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 12; i++) {
    const y = (i / 12) * canvas.height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y);
    ctx.stroke();
  }
  for (let i = 0; i < 24; i++) {
    const x = (i / 24) * canvas.width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, canvas.height);
    ctx.stroke();
  }

  // Stylized geometric continent silhouettes mapped in equirectangular projection
  const drawPoly = (coords: Array<[number, number]>) => {
    ctx.beginPath();
    coords.forEach(([lon, lat], idx) => {
      const x = ((lon + 180) / 360) * canvas.width;
      const y = ((90 - lat) / 180) * canvas.height;
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  };

  ctx.fillStyle = 'rgba(37, 139, 238, 0.42)';
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.72)';
  ctx.lineWidth = 1.6;

  // North America
  drawPoly([
    [-162, 66], [-132, 69], [-96, 62], [-64, 54], [-72, 40], [-82, 26], [-98, 19], [-112, 29], [-126, 48], [-148, 60],
  ]);
  // South America
  drawPoly([
    [-80, 10], [-60, 8], [-36, -6], [-42, -24], [-58, -38], [-68, -54], [-74, -42], [-78, -12],
  ]);
  // Europe (UK, Ireland, France, Germany, Nordics)
  drawPoly([
    [-10, 36], [-8, 48], [-2, 58], [10, 62], [26, 68], [38, 60], [32, 46], [16, 40], [2, 42],
  ]);
  // Africa
  drawPoly([
    [-16, 32], [12, 36], [34, 30], [50, 10], [42, -14], [28, -34], [14, -30], [8, 4], [-14, 14],
  ]);
  // Asia & India
  drawPoly([
    [36, 44], [58, 64], [108, 70], [144, 62], [138, 40], [122, 26], [104, 12], [88, 22], [78, 8], [68, 24], [54, 26], [42, 36],
  ]);
  // Australia
  drawPoly([
    [114, -22], [130, -12], [144, -14], [154, -28], [146, -38], [132, -34], [116, -34],
  ]);

  // Dotted meridian shimmer accents
  ctx.fillStyle = 'rgba(186, 230, 253, 0.28)';
  for (let x = 16; x < canvas.width; x += 24) {
    for (let y = 16; y < canvas.height; y += 24) {
      ctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createPosterTexture(
  variant: 'identity' | 'campaign' | 'digital',
  maxAnisotropy: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 680;
  const ctx = canvas.getContext('2d')!;

  if (variant === 'identity') {
    const grad = ctx.createLinearGradient(0, 0, 512, 680);
    grad.addColorStop(0, '#0B1F46');
    grad.addColorStop(1, '#164A9C');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 680);

    // Circular S-inspired emblem geometry
    ctx.strokeStyle = '#16B9ED';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 250, 118, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(256, 210, 56, Math.PI * 0.9, Math.PI * 2.05);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(256, 290, 56, -Math.PI * 0.1, Math.PI * 1.05);
    ctx.stroke();

    ctx.fillStyle = '#EAF3FF';
    ctx.font = '600 32px Outfit, sans-serif';
    ctx.fillText('BRAND SYSTEM', 46, 470);
    ctx.fillStyle = 'rgba(234, 243, 255, 0.7)';
    ctx.font = '400 20px Plus Jakarta Sans, sans-serif';
    ctx.fillText('Identity · Grid · Visual Voice', 46, 512);

    ctx.fillStyle = '#258BEE';
    ctx.fillRect(46, 560, 140, 10);
    ctx.fillStyle = '#16B9ED';
    ctx.fillRect(198, 560, 74, 10);
  } else if (variant === 'campaign') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, 512, 680);

    const grad = ctx.createLinearGradient(40, 40, 472, 360);
    grad.addColorStop(0, '#164A9C');
    grad.addColorStop(0.6, '#258BEE');
    grad.addColorStop(1, '#16B9ED');
    ctx.fillStyle = grad;
    ctx.fillRect(36, 36, 440, 340);

    // Architectural circles
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.beginPath();
    ctx.arc(340, 190, 95, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.beginPath();
    ctx.arc(230, 220, 56, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#0B1F46';
    ctx.font = '700 42px Outfit, sans-serif';
    ctx.fillText('CREATIVE', 40, 456);
    ctx.fillText('CAMPAIGNS', 40, 508);

    ctx.fillStyle = '#475569';
    ctx.font = '500 20px Plus Jakarta Sans, sans-serif';
    ctx.fillText('Advertising · Digital Reach', 40, 562);
    ctx.fillStyle = '#EAF3FF';
    ctx.fillRect(40, 600, 432, 32);
    ctx.fillStyle = '#258BEE';
    ctx.fillRect(40, 600, 280, 32);
  } else {
    ctx.fillStyle = '#EAF3FF';
    ctx.fillRect(0, 0, 512, 680);

    ctx.strokeStyle = 'rgba(22, 74, 156, 0.14)';
    ctx.lineWidth = 2;
    for (let x = 40; x < 512; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 680);
      ctx.stroke();
    }
    for (let y = 40; y < 680; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    ctx.fillStyle = '#0B1F46';
    ctx.font = '700 46px Outfit, sans-serif';
    ctx.fillText('DIGITAL', 46, 150);
    ctx.fillStyle = '#258BEE';
    ctx.fillText('GROWTH', 46, 206);

    // Clean ascending bar graphic
    const heights = [90, 138, 184, 240, 300];
    heights.forEach((h, i) => {
      ctx.fillStyle = i >= 3 ? '#258BEE' : '#164A9C';
      ctx.fillRect(54 + i * 82, 590 - h, 54, h);
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export function createFacadeTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0D2552';
  ctx.fillRect(0, 0, 512, 512);

  const cols = 8;
  const rows = 16;
  const padX = 10;
  const padY = 6;
  const cellW = 512 / cols;
  const cellH = 512 / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const lit = (r * 7 + c * 13) % 5 !== 0;
      const bright = (r * 3 + c * 5) % 4 === 0;
      ctx.fillStyle = bright
        ? 'rgba(234, 243, 255, 0.92)'
        : lit
        ? 'rgba(56, 189, 248, 0.45)'
        : 'rgba(22, 74, 156, 0.55)';
      ctx.fillRect(c * cellW + padX * 0.5, r * cellH + padY * 0.5, cellW - padX, cellH - padY);
    }
  }

  // Horizontal concrete slab lines
  ctx.fillStyle = '#EAF3FF';
  for (let r = 0; r <= rows; r++) {
    ctx.fillRect(0, r * cellH - 1.5, 512, 3);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

export function createBlueprintGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(22, 185, 237, 0.34)';
  ctx.lineWidth = 1;

  for (let i = 0; i <= 16; i++) {
    const pos = (i / 16) * 512;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(512, pos);
    ctx.stroke();
  }

  ctx.strokeStyle = 'rgba(234, 243, 255, 0.52)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, 416, 416);
  ctx.beginPath();
  ctx.arc(256, 256, 168, 0, Math.PI * 2);
  ctx.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { LEARNING_CATEGORIES, type LearningCategory } from '../data/curriculum';

interface DigitalGlobe3DProps {
  selectedCategoryId: string;
  onSelectCategory: (category: LearningCategory) => void;
  onOpenLesson: (category: LearningCategory) => void;
}

interface NodeMeta {
  category: LearningCategory;
  mesh: THREE.Mesh;
  ring: THREE.Mesh;
  localPosition: THREE.Vector3;
  baseColor: THREE.Color;
}

// Reusable scratch objects at module scope (zero GC in animation loop)
const _mouse = new THREE.Vector2();
const _worldPos = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const probeCanvas = document.createElement('canvas');
    const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createGlobeGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, '#070d24');
    grad.addColorStop(0.5, '#0b1437');
    grad.addColorStop(1, '#070d24');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 512);

    // Subtle latitude & longitude grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)';
    ctx.lineWidth = 1.5;
    for (let x = 0; x <= 1024; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Subtle procedural continent-like dot clusters for crisp geographic depth
    const dots: Array<[number, number, number]> = [
      [210, 170, 58],
      [285, 225, 42],
      [330, 320, 48],
      [510, 160, 52],
      [530, 265, 62],
      [680, 175, 76],
      [740, 250, 54],
      [825, 345, 40]
    ];
    dots.forEach(([cx, cy, radius]) => {
      for (let angle = 0; angle < Math.PI * 2; angle += 0.35) {
        for (let r = 8; r < radius; r += 11) {
          const px = cx + Math.cos(angle + r * 0.1) * r;
          const py = cy + Math.sin(angle + r * 0.1) * r * 0.72;
          ctx.fillStyle = r % 22 === 8 ? 'rgba(196, 181, 253, 0.55)' : 'rgba(56, 189, 248, 0.42)';
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

export default function DigitalGlobe3D({
  selectedCategoryId,
  onSelectCategory,
  onOpenLesson
}: DigitalGlobe3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const selectedIdRef = useRef(selectedCategoryId);
  const onSelectRef = useRef(onSelectCategory);

  const [autoRotate, setAutoRotate] = useState(true);
  const [webglError, setWebglError] = useState(false);
  const [hoveredNodeName, setHoveredNodeName] = useState<string | null>(null);

  const autoRotateRef = useRef(autoRotate);
  const resetCameraFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    selectedIdRef.current = selectedCategoryId;
  }, [selectedCategoryId]);

  useEffect(() => {
    onSelectRef.current = onSelectCategory;
  }, [onSelectCategory]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setAutoRotate(false);
      autoRotateRef.current = false;
    }

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglError(true);
      return;
    }

    const initialWidth = Math.max(container.clientWidth, 300);
    const initialHeight = Math.max(container.clientHeight, 320);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D Digital Marketing Globe');

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060b1e, 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, initialWidth / initialHeight, 0.1, 100);
    camera.position.set(0, 0.7, 5.4);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false; // Keep vertical page scroll smooth on mobile and desktop
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.rotateSpeed = 0.7;
    controls.minPolarAngle = Math.PI * 0.25;
    controls.maxPolarAngle = Math.PI * 0.75;

    resetCameraFnRef.current = () => {
      camera.position.set(0, 0.7, 5.4);
      controls.target.set(0, 0, 0);
      controls.update();
    };

    // 3-Point Studio Lighting (Warm key + Cool Hemisphere + Electric Purple Rim)
    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.8);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0x38bdf8, 0x060b1e, 0.85);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0x7c3aed, 2.2);
    rimLight.position.set(-5, -2, -4);
    scene.add(rimLight);

    // Composite 3D Globe Assembly (THREE.Group)
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const globeTexture = createGlobeGridTexture(maxAnisotropy);

    // 1. Primary Globe Core
    const coreGeo = new THREE.SphereGeometry(1.42, 48, 36);
    const coreMat = new THREE.MeshStandardMaterial({
      map: globeTexture,
      roughness: 0.35,
      metalness: 0.72,
      emissive: new THREE.Color(0x0c193d),
      emissiveIntensity: 0.55
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);

    // 2. Geodesic Wireframe Lattice Shell
    const shellGeo = new THREE.IcosahedronGeometry(1.47, 2);
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
      roughness: 0.2,
      metalness: 0.9
    });
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    globeGroup.add(shellMesh);

    // 3. Three Metallic / Emissive Orbital Rings (varied roughness & tilt)
    const ringGeo1 = new THREE.TorusGeometry(1.88, 0.018, 16, 96);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x7c3aed,
      emissive: 0x5b21b6,
      emissiveIntensity: 0.7,
      roughness: 0.25,
      metalness: 0.85
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.38, Math.PI * 0.12, 0);
    globeGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.08, 0.012, 12, 96);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.6,
      roughness: 0.55,
      metalness: 0.5
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.25, 0.3);
    globeGroup.add(ring2);

    const ringGeo3 = new THREE.TorusGeometry(1.66, 0.01, 12, 84);
    const ringMat3 = new THREE.MeshStandardMaterial({
      color: 0xc4b5fd,
      roughness: 0.18,
      metalness: 0.92
    });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.set(Math.PI * 0.52, -Math.PI * 0.18, 0);
    globeGroup.add(ring3);

    // 4. Interactive Channel Node Beacons (9 digital marketing pillars)
    const nodes: NodeMeta[] = [];
    const clickableMeshes: THREE.Object3D[] = [];
    const nodeGeo = new THREE.SphereGeometry(0.085, 20, 20);
    const haloGeo = new THREE.TorusGeometry(0.13, 0.014, 10, 28);
    const arcMaterials: THREE.Material[] = [];
    const arcGeometries: THREE.BufferGeometry[] = [];

    const phiGolden = Math.PI * (3 - Math.sqrt(5));
    const totalNodes = LEARNING_CATEGORIES.length;

    LEARNING_CATEGORIES.forEach((cat, idx) => {
      const y = 1 - (idx / (totalNodes - 1)) * 2 * 0.72 - 0.14;
      const radiusAtY = Math.sqrt(Math.max(0.05, 1 - y * y));
      const theta = phiGolden * idx * 1.9;
      const r = 1.54;
      const pos = new THREE.Vector3(
        Math.cos(theta) * radiusAtY * r,
        y * r,
        Math.sin(theta) * radiusAtY * r
      );

      const baseColor = new THREE.Color(cat.accentHex);
      const nodeMat = new THREE.MeshStandardMaterial({
        color: baseColor,
        emissive: baseColor,
        emissiveIntensity: 0.75,
        roughness: 0.2,
        metalness: 0.65
      });

      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.copy(pos);
      nodeMesh.layers.set(1);
      nodeMesh.layers.enable(0);
      nodeMesh.userData = { categoryId: cat.id, categoryName: cat.name };
      globeGroup.add(nodeMesh);
      clickableMeshes.push(nodeMesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: baseColor,
        transparent: true,
        opacity: 0.65
      });
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.position.copy(pos);
      haloMesh.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(haloMesh);

      nodes.push({
        category: cat,
        mesh: nodeMesh,
        ring: haloMesh,
        localPosition: pos,
        baseColor
      });
    });

    // Connect adjacent nodes with curved TubeGeometry data arcs
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i].localPosition;
      const b = nodes[(i + 2) % nodes.length].localPosition;
      const mid = a.clone().add(b).multiplyScalar(0.5).normalize().multiplyScalar(1.88);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const tubeGeo = new THREE.TubeGeometry(curve, 24, 0.009, 6, false);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x38bdf8 : 0xa78bfa,
        transparent: true,
        opacity: 0.36
      });
      arcGeometries.push(tubeGeo);
      arcMaterials.push(tubeMat);
      globeGroup.add(new THREE.Mesh(tubeGeo, tubeMat));
    }

    // 5. InstancedMesh Orbital Particle Field
    const particleCount = 120;
    const particleGeo = new THREE.OctahedronGeometry(0.022, 0);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0xc4b5fd,
      transparent: true,
      opacity: 0.65
    });
    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    const dummy = new THREE.Object3D();
    const pColor = new THREE.Color();

    for (let i = 0; i < particleCount; i++) {
      const dist = 2.05 + (i % 7) * 0.18;
      const ang1 = (i / particleCount) * Math.PI * 2;
      const ang2 = ((i * 7) % 13) * 0.24 - 1.4;
      dummy.position.set(
        Math.cos(ang1) * Math.cos(ang2) * dist,
        Math.sin(ang2) * dist * 0.75,
        Math.sin(ang1) * Math.cos(ang2) * dist
      );
      const scale = 0.7 + (i % 4) * 0.22;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      particles.setMatrixAt(i, dummy.matrix);
      pColor.setHex(i % 3 === 0 ? 0x38bdf8 : i % 3 === 1 ? 0x7c3aed : 0xc4b5fd);
      particles.setColorAt(i, pColor);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.computeBoundingSphere();
    globeGroup.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting Setup (Layer 1 only)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    let lastHoverCheck = 0;
    let pointerDownPos = { x: 0, y: 0 };

    const updateMouseFromEvent = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      _mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const handlePointerUp = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist > 8) return; // Ignore drag-rotate gestures
      updateMouseFromEvent(e.clientX, e.clientY);
      raycaster.setFromCamera(_mouse, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData?.categoryId;
        const found = LEARNING_CATEGORIES.find((c) => c.id === hitId);
        if (found) {
          onSelectRef.current(found);
        }
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 50) return;
      lastHoverCheck = now;
      updateMouseFromEvent(e.clientX, e.clientY);
      raycaster.setFromCamera(_mouse, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      if (hits.length > 0) {
        renderer.domElement.style.cursor = 'pointer';
        setHoveredNodeName(String(hits[0].object.userData?.categoryName || ''));
      } else {
        renderer.domElement.style.cursor = 'grab';
        setHoveredNodeName(null);
      }
    };

    renderer.domElement.addEventListener('pointerdown', handlePointerDown);
    renderer.domElement.addEventListener('pointerup', handlePointerUp);
    renderer.domElement.addEventListener('pointermove', handlePointerMove);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const handleContextRestored = () => {
      setWebglError(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 280);
      const h = Math.max(container.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation loop with software WebGL pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      if (autoRotateRef.current && !prefersReducedMotion) {
        globeGroup.rotation.y += delta * 0.22;
        ring1.rotation.z += delta * 0.16;
        ring2.rotation.z -= delta * 0.12;
      }

      // Highlight selected node cleanly via scale damping
      const activeId = selectedIdRef.current;
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const isSelected = n.category.id === activeId;
        const targetScale = isSelected ? 1.55 : 1.0;
        const nextScale = THREE.MathUtils.damp(n.mesh.scale.x, targetScale, 8, delta);
        n.mesh.scale.setScalar(nextScale);

        const ringScale = isSelected
          ? 1.45 + (prefersReducedMotion ? 0 : Math.sin(elapsed * 3) * 0.12)
          : 1.0;
        n.ring.scale.setScalar(ringScale);
        const mat = n.mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = isSelected ? 1.5 : 0.7;

        // Keep halo oriented outward
        _worldPos.copy(n.localPosition).multiplyScalar(2);
        n.ring.lookAt(_worldPos);
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', handlePointerDown);
      renderer.domElement.removeEventListener('pointerup', handlePointerUp);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      controls.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      globeTexture.dispose();
      shellGeo.dispose();
      shellMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      nodeGeo.dispose();
      haloGeo.dispose();
      nodes.forEach((n) => {
        (n.mesh.material as THREE.Material).dispose();
        (n.ring.material as THREE.Material).dispose();
      });
      arcGeometries.forEach((g) => g.dispose());
      arcMaterials.forEach((m) => m.dispose());
      particleGeo.dispose();
      particleMat.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, []);

  const activeCategory =
    LEARNING_CATEGORIES.find((c) => c.id === selectedCategoryId) || LEARNING_CATEGORIES[0];

  return (
    <div className="relative w-full h-[430px] sm:h-[490px] lg:h-[540px] rounded-2xl border border-indigo-400/20 bg-[#080E27] overflow-hidden">
      {/* Subtle radial glow behind globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(124, 58, 237, 0.22), rgba(56, 189, 248, 0.08) 45%, transparent 72%)'
        }}
      />

      {webglError ? (
        <div className="relative z-10 flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <img
            src="/src/assets/images/seo_network_visual_1796397342379.jpg"
            alt="3D interconnected digital marketing network visualization"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-80 rounded-xl"
          />
        </div>
      ) : (
        <div ref={mountRef} className="relative z-10 h-full w-full touch-pan-y" />
      )}

      {/* Top-Left Compact Telemetry Card (no backdrop-blur over WebGL) */}
      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex flex-wrap items-start justify-between gap-2">
        <div className="pointer-events-auto rounded-xl border border-indigo-300/20 bg-[#0B122E]/95 px-3.5 py-2.5 max-w-[260px]">
          <p className="text-[11px] font-medium text-[#C4B5FD]">
            {hoveredNodeName ? `Inspecting node: ${hoveredNodeName}` : 'Active Track Node'}
          </p>
          <p className="mt-0.5 text-sm font-semibold text-white">{activeCategory.name}</p>
          <p className="mt-0.5 text-xs text-slate-300 tabular-nums">
            {activeCategory.focusMetric}
          </p>
          <button
            type="button"
            onClick={() => onOpenLesson(activeCategory)}
            className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-white transition-colors cursor-pointer"
          >
            Open free lessons →
          </button>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className="rounded-lg border border-indigo-300/20 bg-[#0B122E]/95 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {autoRotate ? 'Pause Spin' : 'Resume Spin'}
          </button>
          <button
            type="button"
            onClick={() => resetCameraFnRef.current?.()}
            className="rounded-lg border border-indigo-300/20 bg-[#0B122E]/95 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-[#38BDF8]/60 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Reset View
          </button>
        </div>
      </div>

      {/* Bottom Compact Node Dock (Unobstructed center viewport) */}
      <div className="absolute bottom-3 left-3 right-3 z-20">
        <div className="rounded-xl border border-indigo-300/20 bg-[#0B122E]/95 p-2">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            {LEARNING_CATEGORIES.map((cat) => {
              const isSelected = cat.id === selectedCategoryId;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#7C3AED] text-white'
                      : 'text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {cat.globeNodeLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

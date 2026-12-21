import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';
import { PORTFOLIO_PROJECTS, type PortfolioProject } from '../data/projects';
import { buildMobileDevice } from '../three/buildMobileDevice';
import { getActivePhoneProjectIndex } from '../three/phoneTextures';
import {
  type MobileGraphState,
  type ScreenActionRegion,
} from '../utils/androidAppState';
import {
  BLUE_FINISH,
  getPhoneCamera,
  PHONE_CENTER_Y,
  type PhonePartId,
} from '../utils/mobileConfig';

export interface MobileViewportProps {
  graphState: MobileGraphState;
  onSelectPart: (partId: PhonePartId | null) => void;
  onScreenAction: (region: ScreenActionRegion, elapsed: number) => void;
  onActiveProjectChange?: (project: PortfolioProject) => void;
  onProjectClick?: (project: PortfolioProject) => void;
}

function detectSoftwareWebGL(gl: WebGLRenderingContext | WebGL2RenderingContext): boolean {
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    if (ext) {
      const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL));
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(renderer);
    }
  } catch {
    // ignore probe failures
  }
  return false;
}

export function MobileViewport({
  graphState,
  onSelectPart,
  onScreenAction,
  onActiveProjectChange,
  onProjectClick,
}: MobileViewportProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const startMsRef = useRef<number>(performance.now());
  const forceScreenRef = useRef<boolean>(false);
  const lastProjectIdxRef = useRef<number>(-1);

  const stateRef = useRef({ graphState });
  stateRef.current = { graphState };

  const onSelectRef = useRef(onSelectPart);
  onSelectRef.current = onSelectPart;

  const onScreenActionRef = useRef(onScreenAction);
  onScreenActionRef.current = onScreenAction;

  const onActiveProjectRef = useRef(onActiveProjectChange);
  onActiveProjectRef.current = onActiveProjectChange;

  const onProjectClickRef = useRef(onProjectClick);
  onProjectClickRef.current = onProjectClick;

  // Immediate screen redraw whenever the user clicks a graph tab/action on the phone
  useEffect(() => {
    forceScreenRef.current = true;
  }, [graphState]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const aspect = width / Math.max(1, height);
    const deviceInfo = navigator as Navigator & { deviceMemory?: number };
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    const canvas = document.createElement('canvas');
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const showStaticFallback = () => {
      canvas.remove();
      const fallbackImage = document.createElement('img');
      fallbackImage.src = PORTFOLIO_PROJECTS[0].phonePreviewImage;
      fallbackImage.alt = 'Project preview';
      fallbackImage.loading = 'lazy';
      fallbackImage.decoding = 'async';
      fallbackImage.style.cssText =
        'display:block;width:100%;height:100%;max-width:100%;object-fit:contain;margin:auto';
      container.appendChild(fallbackImage);
      return () => fallbackImage.remove();
    };

    const probeCanvas = document.createElement('canvas');
    const glProbe = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!glProbe) return showStaticFallback();

    const isSoftwareGl = detectSoftwareWebGL(glProbe);
    glProbe.getExtension('WEBGL_lose_context')?.loseContext();

    // Lower rendering quality on entry-level phones and integrated/virtual GPUs.
    const reportedCpuCores = deviceInfo.hardwareConcurrency;
    const reportedMemoryGb = deviceInfo.deviceMemory;
    const isLowPowerDevice =
      isSoftwareGl ||
      (typeof reportedCpuCores === 'number' && reportedCpuCores <= 4) ||
      (typeof reportedMemoryGb === 'number' && reportedMemoryGb <= 4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: !isLowPowerDevice,
        alpha: false,
        powerPreference: isLowPowerDevice ? 'low-power' : 'high-performance',
      });
    } catch {
      return showStaticFallback();
    }
    renderer.setPixelRatio(
      isLowPowerDevice
        ? 1
        : Math.min(window.devicePixelRatio || 1, 1.75),
    );
    renderer.setSize(width, height, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = !isLowPowerDevice;
    if (!isLowPowerDevice) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    }

    const maxAnisotropy = isLowPowerDevice
      ? 1
      : Math.min(8, renderer.capabilities.getMaxAnisotropy());

    // Seamless Dark Espresso (#17130F) gallery cyclorama matching Page 01
    const scene = new THREE.Scene();
    const bgHex = '#17130F';
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.FogExp2(bgHex, 0.13);

    const floorGeo = new THREE.CircleGeometry(42, isLowPowerDevice ? 32 : 64);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x17130f,
      roughness: 0.94,
      metalness: 0.04,
    });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.position.y = -0.26;
    floorMesh.receiveShadow = !isLowPowerDevice;
    scene.add(floorMesh);

    let envTarget: THREE.WebGLRenderTarget | null = null;
    if (!isLowPowerDevice) {
      const pmrem = new THREE.PMREMGenerator(renderer);
      envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = envTarget.texture;
      scene.environmentIntensity = 0.92;
      pmrem.dispose();
    } else {
      // Directional and hemisphere lights provide a lighter fallback on low-power devices.
      scene.environmentIntensity = 0;
    }

    const hemiLight = new THREE.HemisphereLight(
      0xf5efe6,
      0x1c1713,
      isLowPowerDevice ? 1.1 : 0.85,
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf2, 2.2);
    keyLight.position.set(5.0, 7.6, 6.2);
    if (!isLowPowerDevice) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -2;
      keyLight.shadow.bias = -0.0004;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe5ddd2, 0.9);
    rimLight.position.set(-5.8, 4.8, -5.2);
    scene.add(rimLight);

    const backFill = new THREE.DirectionalLight(0xd6c6af, 0.55);
    backFill.position.set(-3.8, 2.4, -3.5);
    scene.add(backFill);

    let softboxLeft: THREE.RectAreaLight | null = null;
    if (!isLowPowerDevice) {
      RectAreaLightUniformsLib.init();
      softboxLeft = new THREE.RectAreaLight(0xf0e9dd, 1.5, 4.2, 3.8);
      softboxLeft.position.set(-4.6, 3.4, 2.8);
      softboxLeft.lookAt(0, PHONE_CENTER_Y, 0);
      scene.add(softboxLeft);
    }

    const camera = new THREE.PerspectiveCamera(aspect < 0.9 ? 46 : 40, aspect, 0.1, 80);
    const initCam = getPhoneCamera('hero');
    camera.position.set(1.22, 2.16, 5.15);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initCam.target);
    controls.enableDamping = !isLowPowerDevice;
    controls.dampingFactor = 0.048;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI * 0.54;
    controls.update();

    const rig = buildMobileDevice(BLUE_FINISH, stateRef.current.graphState, maxAnisotropy);
    scene.add(rig.root);

    // Direct 3D raycast for clickable graph tools on the OLED screen + hardware inspection
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let downX = 0;
    let downY = 0;

    const updateNdc = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const isObjectChainVisible = (obj: THREE.Object3D): boolean => {
      let cur: THREE.Object3D | null = obj;
      while (cur) {
        if (!cur.visible) return false;
        cur = cur.parent;
      }
      return true;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isSoftwareGl) return;
      updateNdc(e);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(rig.root, true);
      let cursor = 'grab';
      for (const hit of hits) {
        if (!isObjectChainVisible(hit.object)) continue;
        if (hit.object.userData.isScreen || hit.object.userData.partId) {
          cursor = 'pointer';
          break;
        }
      }
      renderer.domElement.style.cursor = cursor;
    };

    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      updateNdc(e);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(rig.root, true);
      const elapsedNow = (performance.now() - startMsRef.current) * 0.001 + 0.5;

      for (const hit of hits) {
        if (!isObjectChainVisible(hit.object)) continue;
        if (hit.object.userData.isScreen || hit.object.userData.partId) {
          const projectIdx = getActivePhoneProjectIndex(elapsedNow);
          const project = PORTFOLIO_PROJECTS[projectIdx];
          if (project) {
            onProjectClickRef.current?.(project);
          }
          onSelectRef.current('screen');
          return;
        }
      }
      onSelectRef.current(null);
    };

    if (!hasCoarsePointer && !isLowPowerDevice) {
      renderer.domElement.addEventListener('pointermove', onPointerMove);
    }
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      const a = w / Math.max(1, h);
      camera.aspect = a;
      camera.fov = a < 0.85 ? 48 : 40;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    window.addEventListener('resize', onResize);
    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(onResize)
      : null;
    resizeObserver?.observe(container);

    let contextLost = false;
    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };
    const onContextRestored = () => {
      contextLost = false;
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    const gl2 = renderer.getContext() as WebGL2RenderingContext;
    let disposed = false;
    let rafId = 0;
    let timerId: number | null = null;

    const afterDraw = (next: () => void) => {
      if (!isSoftwareGl) {
        rafId = requestAnimationFrame(next);
        return;
      }
      if (typeof gl2.fenceSync === 'function') {
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl2.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl2.deleteSync(sync);
            return;
          }
          if (!sync || gl2.clientWaitSync(sync, 0, 0) !== gl2.TIMEOUT_EXPIRED) {
            if (sync) gl2.deleteSync(sync);
            timerId = window.setTimeout(next, isLowPowerDevice ? 33 : 16);
          } else {
            timerId = window.setTimeout(poll, 8);
          }
        };
        timerId = window.setTimeout(poll, 8);
      } else {
        gl2.finish();
        timerId = window.setTimeout(next, 90);
      }
    };

    let prevElapsed = 0;
    let lastFrameAt = 0;
    const targetFrameInterval = isLowPowerDevice
      ? (prefersReducedMotion ? 1000 / 20 : 1000 / 30)
      : 1000 / 60;
    let isNearViewport = false;
    startMsRef.current = performance.now();

    rig.update(0.5, 0.016, BLUE_FINISH, stateRef.current.graphState, 0, isLowPowerDevice, true);
    renderer.render(scene, camera);

    const tick = () => {
      if (disposed || document.hidden || !isNearViewport) return;
      if (contextLost) {
        afterDraw(tick);
        return;
      }

      const now = performance.now();
      if (now - lastFrameAt < targetFrameInterval) {
        afterDraw(tick);
        return;
      }
      lastFrameAt = now;

      const elapsed = prefersReducedMotion
        ? 0.5
        : (now - startMsRef.current) * 0.001 + 0.5;
      const delta = Math.min(0.05, Math.max(0.001, elapsed - prevElapsed));
      prevElapsed = elapsed;

      const idx = getActivePhoneProjectIndex(elapsed);
      if (idx !== lastProjectIdxRef.current) {
        lastProjectIdxRef.current = idx;
        onActiveProjectRef.current?.(PORTFOLIO_PROJECTS[idx]);
      }

      const shouldForce = forceScreenRef.current;
      forceScreenRef.current = false;

      controls.update();
      rig.update(
        elapsed,
        delta,
        BLUE_FINISH,
        stateRef.current.graphState,
        0,
        isLowPowerDevice,
        shouldForce
      );
      renderer.render(scene, camera);
      afterDraw(tick);
    };

    // Stop rendering when the phone is outside the viewport or the tab is hidden.
    const viewportObserver = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(([entry]) => {
          isNearViewport = entry.isIntersecting;
          if (isNearViewport && !document.hidden) afterDraw(tick);
        }, { threshold: 0.02 })
      : null;

    if (viewportObserver) {
      viewportObserver.observe(container);
    } else {
      isNearViewport = true;
      afterDraw(tick);
    }

    const onVisibilityChange = () => {
      if (!document.hidden && isNearViewport) afterDraw(tick);
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      disposed = true;
      viewportObserver?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      cancelAnimationFrame(rafId);
      if (timerId !== null) clearTimeout(timerId);
      resizeObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      rig.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      envTarget?.dispose();
      if (softboxLeft) softboxLeft.dispose();
      renderer.dispose();
      if (canvas.parentNode === container) container.removeChild(canvas);
    };
  }, []);

  return <div ref={containerRef} className="relative h-full w-full" />;
}

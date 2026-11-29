// The hero's 3D ring: an outer glossy shell, an inner gradient band with a glass rim, and a thin orbit.
// Loaded lazily after first paint. Pauses offscreen and in hidden tabs; draws one still frame under reduced motion.
import {useEffect, useRef} from 'react';
import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';

type Stops = [number, string][];

// Souba palette: indigo-violet shell, mint-to-lime band, warm gold glints.
const SHELL: Stops = [[0, '#241a8f'], [0.35, '#4b3cf0'], [0.6, '#8a4dff'], [0.85, '#3328c4'], [1, '#241a8f']];
const BAND: Stops = [[0, '#11c9b5'], [0.3, '#2ef2b1'], [0.55, '#d8ff6a'], [0.75, '#ffd166'], [1, '#11c9b5']];

function sample(stops: Stops, t: number, out: THREE.Color) {
  for (let i = 1; i < stops.length; i++) {
    const [p1, c1] = stops[i - 1];
    const [p2, c2] = stops[i];
    if (t <= p2) {
      const k = (t - p1) / (p2 - p1);
      return out.set(c1).lerp(new THREE.Color(c2), k * k * (3 - 2 * k));
    }
  }
  return out.set(stops[stops.length - 1][1]);
}

// Colour every vertex by its angle around the ring's axis (Z).
function paint(geo: THREE.BufferGeometry, stops: Stops, shift = 0) {
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const a = Math.atan2(pos.getY(i), pos.getX(i));
    const t = (((a + Math.PI) / (Math.PI * 2) + shift) % 1 + 1) % 1;
    sample(stops, t, c);
    colors.set([c.r, c.g, c.b], i * 3);
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

// A thick flat band: a rectangle profile spun around the axis, axis turned to Z.
function band(inner: number, outer: number, half: number) {
  const pts = [
    new THREE.Vector2(inner, -half),
    new THREE.Vector2(outer, -half),
    new THREE.Vector2(outer, half),
    new THREE.Vector2(inner, half),
    new THREE.Vector2(inner, -half),
  ];
  const g = new THREE.LatheGeometry(pts, 220);
  g.rotateX(Math.PI / 2);
  g.computeVertexNormals();
  return g;
}

export default function Ring3D({onReady}: {onReady?: () => void}) {
  const host = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = host.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true, powerPreference: 'high-performance'});
    } catch {
      return; // No WebGL: the static poster stays.
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    camera.position.set(0, 0, 8.2);

    const key = new THREE.DirectionalLight('#ffffff', 1.6);
    key.position.set(-3, 4, 5);
    const rim = new THREE.PointLight('#2ef2b1', 18, 12);
    rim.position.set(3, -2, 2);
    const warm = new THREE.PointLight('#ffd166', 10, 12);
    warm.position.set(-2.5, 2.5, -1);
    scene.add(key, rim, warm);

    const rig = new THREE.Group();
    rig.rotation.set(-0.55, 0.62, 0.18);
    scene.add(rig);

    // Outer shell: a flattened torus, glossy indigo to violet.
    const shellGeo = paint(new THREE.TorusGeometry(1.62, 0.46, 72, 260), SHELL);
    shellGeo.scale(1, 1, 0.62);
    const shellMat = new THREE.MeshPhysicalMaterial({vertexColors: true, metalness: 0.35, roughness: 0.38, clearcoat: 0.8, clearcoatRoughness: 0.18, sheen: 0.35, sheenColor: new THREE.Color('#8a4dff')});
    const shell = new THREE.Mesh(shellGeo, shellMat);

    // Inner band: mint to lime to gold, with an iridescent coat.
    const bandGeo = paint(band(1.02, 1.24, 0.5), BAND, 0.15);
    const bandMat = new THREE.MeshPhysicalMaterial({vertexColors: true, metalness: 0.1, roughness: 0.18, clearcoat: 1, iridescence: 0.7, iridescenceIOR: 1.4, side: THREE.DoubleSide, emissive: new THREE.Color('#0f5a46'), emissiveIntensity: 0.5});
    const inner = new THREE.Mesh(bandGeo, bandMat);
    inner.rotation.set(0.35, -0.42, 0);

    // Glass rim hugging the band.
    const glassMat = new THREE.MeshPhysicalMaterial({color: '#e8fffb', metalness: 0, roughness: 0.04, transmission: 1, thickness: 0.35, ior: 1.45, transparent: true, opacity: 0.55, side: THREE.DoubleSide});
    const glass = new THREE.Mesh(band(1.25, 1.33, 0.53), glassMat);
    glass.rotation.copy(inner.rotation);

    // Thin orbit line.
    const orbitMat = new THREE.MeshBasicMaterial({color: '#2ef2b1', transparent: true, opacity: 0.55});
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(2.25, 0.008, 8, 240), orbitMat);
    orbit.rotation.set(1.1, 0.25, 0);

    rig.add(shell, inner, glass, orbit);

    const resize = () => {
      const {clientWidth: w, clientHeight: h} = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const pointer = {x: 0, y: 0, tx: 0, ty: 0};
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 0.5;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };

    let visible = true;
    let raf = 0;
    const start = performance.now();
    const clock = new THREE.Clock();

    const frame = (now: number) => {
      const t = clock.getElapsedTime();
      const intro = Math.min(1, (now - start) / 1600);
      const ease = 1 - Math.pow(1 - intro, 4);
      rig.scale.setScalar(0.72 + 0.28 * ease);
      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;
      rig.rotation.y = 0.62 + pointer.x + (1 - ease) * -1.2;
      rig.rotation.x = -0.55 + pointer.y;
      shell.rotation.z = t * 0.18;
      inner.rotation.z = -t * 0.32;
      inner.rotation.x = 0.35 + Math.sin(t * 0.6) * 0.08;
      glass.rotation.z = inner.rotation.z;
      glass.rotation.x = inner.rotation.x;
      orbit.rotation.z = t * 0.12;
      renderer.render(scene, camera);
    };

    const loop = (now: number) => {
      frame(now);
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const wake = () => {
      if (!raf && visible && !document.hidden && !reduce) raf = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      wake();
    });
    io.observe(canvas);
    document.addEventListener('visibilitychange', wake);
    window.addEventListener('pointermove', onMove, {passive: true});

    if (reduce) frame(start + 5000);
    else raf = requestAnimationFrame(loop);
    onReady?.();

    const onLost = (e: Event) => e.preventDefault();
    canvas.addEventListener('webglcontextlost', onLost);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('webglcontextlost', onLost);
      [shellGeo, bandGeo, glass.geometry, orbit.geometry].forEach(g => g.dispose());
      [shellMat, bandMat, glassMat, orbitMat].forEach(m => m.dispose());
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [onReady]);

  return <canvas ref={host} aria-hidden style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}} />;
}

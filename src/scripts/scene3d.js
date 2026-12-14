import * as THREE from '../vendor/three.module.min.js';

/**
 * Initializes the interactive 3D WebGL backdrop using Three.js.
 * Renders a layered particle field, glowing polyhedral core, and orbital rings
 * that react smoothly to pointer movement and scroll depth.
 */
export function init3DScene(canvas, initialTheme = 'light') {
  const noop = { setTheme: () => {}, dispose: () => {} };
  if (!canvas) return noop;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let renderer;

  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return noop;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 11);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Subtle ambient & directional studio lighting
  const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.9);
  scene.add(ambientLight);

  const cyanLight = new THREE.PointLight(0x38bdf8, 18, 25);
  cyanLight.position.set(5, 4, 6);
  scene.add(cyanLight);

  const indigoLight = new THREE.PointLight(0x818cf8, 16, 25);
  indigoLight.position.set(-5, -3, 5);
  scene.add(indigoLight);

  // 3D Hero Geometric Cluster
  const cluster = new THREE.Group();
  cluster.position.set(window.innerWidth > 960 ? 3.2 : 0, 0.4, -1.2);
  scene.add(cluster);

  // Inner faceted glass core
  const coreGeo = new THREE.IcosahedronGeometry(1.75, 1);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.22,
    metalness: 0.35,
    roughness: 0.18,
    transparent: true,
    opacity: 0.78,
    flatShading: true,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  cluster.add(coreMesh);

  // Outer glowing wireframe cage
  const wireGeo = new THREE.IcosahedronGeometry(2.15, 1);
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.28,
  });
  const wireMesh = new THREE.Mesh(wireGeo, wireMat);
  cluster.add(wireMesh);

  // Orbital rings
  const ring1Geo = new THREE.TorusGeometry(3.0, 0.018, 16, 120);
  const ring1Mat = new THREE.MeshBasicMaterial({
    color: 0x818cf8,
    transparent: true,
    opacity: 0.35,
  });
  const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
  ring1.rotation.x = Math.PI / 2.6;
  ring1.rotation.y = 0.4;
  cluster.add(ring1);

  const ring2Geo = new THREE.TorusGeometry(3.65, 0.014, 16, 120);
  const ring2Mat = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.24,
  });
  const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
  ring2.rotation.x = -Math.PI / 3.2;
  ring2.rotation.z = 0.6;
  cluster.add(ring2);

  // Floating orbital satellite nodes
  const satellites = new THREE.Group();
  const satGeo = new THREE.OctahedronGeometry(0.11, 0);
  const satMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const sat = new THREE.Mesh(satGeo, satMat);
    sat.position.set(
      Math.cos(angle) * 3.0,
      Math.sin(angle) * 1.1,
      Math.sin(angle) * 3.0
    );
    satellites.add(sat);
  }
  cluster.add(satellites);

  // Deep space particle matrix
  const particleCount = window.innerWidth < 768 ? 420 : 850;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const palette = [
    new THREE.Color(0x38bdf8),
    new THREE.Color(0x818cf8),
    new THREE.Color(0x34d399),
    new THREE.Color(0xcbd5e1),
  ];

  for (let i = 0; i < particleCount; i++) {
    const i3 = i * 3;
    positions[i3] = (Math.random() - 0.5) * 28;
    positions[i3 + 1] = (Math.random() - 0.5) * 22;
    positions[i3 + 2] = (Math.random() - 0.5) * 18 - 3;

    const col = palette[i % palette.length];
    colors[i3] = col.r;
    colors[i3 + 1] = col.g;
    colors[i3 + 2] = col.b;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const particleMat = new THREE.PointsMaterial({
    size: 0.055,
    vertexColors: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  // Pointer & scroll state for smooth parallax
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  let scrollProgress = 0;
  let rafId = 0;
  let isDisposed = false;

  const onPointerMove = (e) => {
    pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
  };

  const onScroll = () => {
    const maxScroll = Math.max(
      document.documentElement.scrollHeight - window.innerHeight,
      1
    );
    scrollProgress = window.scrollY / maxScroll;
  };

  const onResize = () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    cluster.position.x = window.innerWidth > 960 ? 3.2 : 0;
  };

  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });

  const clock = new THREE.Clock();

  const renderFrame = () => {
    if (isDisposed) return;

    const elapsed = clock.getElapsedTime();

    pointer.x += (pointer.targetX - pointer.x) * 0.045;
    pointer.y += (pointer.targetY - pointer.y) * 0.045;

    if (!reducedMotion) {
      coreMesh.rotation.y = elapsed * 0.24;
      coreMesh.rotation.x = Math.sin(elapsed * 0.3) * 0.25;
      wireMesh.rotation.y = -elapsed * 0.16;
      wireMesh.rotation.z = elapsed * 0.1;

      ring1.rotation.z = elapsed * 0.22;
      ring2.rotation.y = -elapsed * 0.18;
      satellites.rotation.y = elapsed * 0.32;

      particles.rotation.y = elapsed * 0.025 + pointer.x * 0.12;
      particles.rotation.x = pointer.y * 0.08;
    }

    cluster.position.y = 0.4 - scrollProgress * 3.6 + Math.sin(elapsed * 0.9) * 0.12;
    cluster.rotation.x = pointer.y * 0.22;
    cluster.rotation.y = pointer.x * 0.28;

    camera.position.x = pointer.x * 0.45;
    camera.position.y = -pointer.y * 0.3;
    camera.lookAt(0, -scrollProgress * 1.2, 0);

    renderer.render(scene, camera);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  const setTheme = (theme) => {
    const isDark = theme === 'dark';
    coreMat.color.setHex(isDark ? 0x0f172a : 0xe2e8f0);
    coreMat.emissive.setHex(isDark ? 0x0ea5e9 : 0x3b82f6);
    coreMat.emissiveIntensity = isDark ? 0.24 : 0.08;
    coreMat.opacity = isDark ? 0.78 : 0.42;

    wireMat.color.setHex(isDark ? 0x38bdf8 : 0x2563eb);
    wireMat.opacity = isDark ? 0.28 : 0.16;

    ring1Mat.color.setHex(isDark ? 0x818cf8 : 0x6366f1);
    ring1Mat.opacity = isDark ? 0.36 : 0.2;

    ring2Mat.color.setHex(isDark ? 0x34d399 : 0x10b981);
    ring2Mat.opacity = isDark ? 0.24 : 0.16;

    particleMat.opacity = isDark ? 0.72 : 0.34;
    if (reducedMotion) renderer.render(scene, camera);
  };

  setTheme(initialTheme);
  renderFrame();

  const dispose = () => {
    isDisposed = true;
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onResize);
    coreGeo.dispose();
    coreMat.dispose();
    wireGeo.dispose();
    wireMat.dispose();
    ring1Geo.dispose();
    ring1Mat.dispose();
    ring2Geo.dispose();
    ring2Mat.dispose();
    satGeo.dispose();
    satMat.dispose();
    particleGeo.dispose();
    particleMat.dispose();
    renderer.dispose();
  };

  return { setTheme, dispose };
}

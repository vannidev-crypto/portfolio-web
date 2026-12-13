// =====================================================
//  THREE.JS BACKGROUND — Network Particles + Grid
// =====================================================
(function () {
  "use strict";

  const canvas = document.getElementById("bg-canvas");
  if (!canvas || typeof THREE === "undefined") return;

  /* ── RENDERER ── */
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);

  /* ── SCENE / CAMERA ── */
  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 28;

  /* ── PALETTE ── */
  const COLORS = [
    new THREE.Color("#00FFD1"),
    new THREE.Color("#7B2FFF"),
    new THREE.Color("#FF2D78"),
    new THREE.Color("#3A567A"),
  ];

  /* ── PARTICLES ── */
  const COUNT     = window.innerWidth < 768 ? 450 : 1000;
  const pos       = new Float32Array(COUNT * 3);
  const col       = new Float32Array(COUNT * 3);
  const velocities = [];

  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3;
    pos[i3]     = (Math.random() - 0.5) * 110;
    pos[i3 + 1] = (Math.random() - 0.5) * 90;
    pos[i3 + 2] = (Math.random() - 0.5) * 70;

    const c = COLORS[Math.floor(Math.random() * COLORS.length)];
    col[i3]     = c.r;
    col[i3 + 1] = c.g;
    col[i3 + 2] = c.b;

    velocities.push(
      (Math.random() - 0.5) * 0.008,
      (Math.random() - 0.5) * 0.008,
      (Math.random() - 0.5) * 0.004
    );
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("color",    new THREE.BufferAttribute(col, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.16,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  /* ── GRID PLANE ── */
  const gridLines = new THREE.Group();
  const lineMat   = new THREE.LineBasicMaterial({
    color: 0x0057ff,
    transparent: true,
    opacity: 0.045,
  });
  const GSIZE = 90, GSTEP = 9;
  for (let i = -GSIZE / 2; i <= GSIZE / 2; i += GSTEP) {
    const h = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-GSIZE / 2, i, -12),
      new THREE.Vector3( GSIZE / 2, i, -12),
    ]);
    const v = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(i, -GSIZE / 2, -12),
      new THREE.Vector3(i,  GSIZE / 2, -12),
    ]);
    gridLines.add(new THREE.Line(h, lineMat));
    gridLines.add(new THREE.Line(v, lineMat));
  }
  scene.add(gridLines);

  /* ── RINGS ── */
  function ring(r, color, opacity, z, rx) {
    const m = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.055, 8, 80),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity })
    );
    m.position.z = z;
    m.rotation.x = rx;
    return m;
  }
  const r1 = ring(14, 0x00ffd1, 0.06, -4,  Math.PI / 4);
  const r2 = ring(21, 0x7b2fff, 0.05, -9,  Math.PI / 5);
  const r3 = ring(8,  0xff2d78, 0.07,  0,  Math.PI / 2);
  const r4 = ring(30, 0x3a567a, 0.03, -14, Math.PI / 6);
  scene.add(r1, r2, r3, r4);

  /* ── HEX WIREFRAME ── */
  const hexGeo = new THREE.IcosahedronGeometry(7, 1);
  const hexMat = new THREE.MeshBasicMaterial({
    color: 0x00ffd1,
    wireframe: true,
    transparent: true,
    opacity: 0.04,
  });
  const hexMesh = new THREE.Mesh(hexGeo, hexMat);
  hexMesh.position.set(14, -6, -5);
  scene.add(hexMesh);

  /* ── MOUSE ── */
  let mx = 0, my = 0, tx = 0, ty = 0;
  document.addEventListener("mousemove", (e) => {
    mx = (e.clientX / window.innerWidth  - 0.5) * 2;
    my = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  /* ── SCROLL ── */
  let scrollY = 0;
  window.addEventListener("scroll", () => { scrollY = window.scrollY; }, { passive: true });

  /* ── CLOCK ── */
  const clock = new THREE.Clock();

  /* ── ANIMATE ── */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function animate() {
    if (!reduceMotion) requestAnimationFrame(animate);
    if (document.hidden) return;
    const t = clock.getElapsedTime();

    // Smooth mouse
    tx += (mx - tx) * 0.028;
    ty += (my - ty) * 0.028;

    // Drift particles
    const positions = geo.attributes.position.array;
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3;
      positions[i3]     += velocities[i3];
      positions[i3 + 1] += velocities[i3 + 1];
      positions[i3 + 2] += velocities[i3 + 2];

      // Wrap
      if (Math.abs(positions[i3])     > 55) velocities[i3]     *= -1;
      if (Math.abs(positions[i3 + 1]) > 45) velocities[i3 + 1] *= -1;
      if (Math.abs(positions[i3 + 2]) > 35) velocities[i3 + 2] *= -1;
    }
    geo.attributes.position.needsUpdate = true;

    // Rotate particle cloud
    particles.rotation.y = t * 0.018 + tx * 0.07;
    particles.rotation.x = t * 0.009 - ty * 0.05;

    // Rings
    r1.rotation.z = t * 0.11;
    r1.rotation.y = t * 0.07;
    r2.rotation.z = -t * 0.065;
    r2.rotation.x = Math.PI / 5 + Math.sin(t * 0.25) * 0.08;
    r3.rotation.z = t * 0.19;
    r4.rotation.y = t * 0.04;

    // Hex
    hexMesh.rotation.x = t * 0.13;
    hexMesh.rotation.y = t * 0.17;
    hexMesh.position.y = -6 + Math.sin(t * 0.4) * 1.5;

    // Grid
    gridLines.rotation.z = t * 0.0025;

    // Opacity pulse
    mat.opacity = 0.45 + Math.sin(t * 0.4) * 0.12;

    // Camera scroll parallax
    camera.position.y = -scrollY * 0.009;
    camera.rotation.x =  scrollY * 0.00025;
    camera.position.x = tx * 0.4;

    renderer.render(scene, camera);
  }
  animate();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !reduceMotion) requestAnimationFrame(animate);
  });

  /* ── RESIZE ── */
  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }
  window.addEventListener("resize", onResize);
})();

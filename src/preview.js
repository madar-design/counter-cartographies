// Map preview: placeholder Three.js animation.
// A few nodes slowly orbit a centre, connected by thin lines.
// Intentionally minimal: it will be replaced by the interactive 3D map in Release 2.

import {
  BufferAttribute,
  BufferGeometry,
  Color,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from 'three';

const NODE_COUNT = 14;
const LINK_DISTANCE = 2.6; // connect nodes closer than this
const SPEED = 0.08; // radians per second (slow)

// Read a colour token from styles/tokens.css so the canvas follows the palette.
function token(name, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new Color(value || fallback);
}

// Deterministic pseudo-random so the layout is the same on every load.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function initPreview(canvas) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return; // No WebGL: leave the empty stage; the page still works.
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new Scene();
  const camera = new PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 2, 7);
  camera.lookAt(0, 0, 0);

  // Each node orbits on its own tilted circle.
  const rand = seeded(7);
  const nodes = Array.from({ length: NODE_COUNT }, () => ({
    radius: 1.2 + rand() * 2.8,
    phase: rand() * Math.PI * 2,
    tilt: (rand() - 0.5) * 1.2,
    speed: (0.5 + rand()) * (rand() > 0.5 ? 1 : -1),
  }));

  const nodePositions = new Float32Array(NODE_COUNT * 3);
  const nodeGeometry = new BufferGeometry();
  nodeGeometry.setAttribute('position', new BufferAttribute(nodePositions, 3));
  const points = new Points(
    nodeGeometry,
    new PointsMaterial({ color: token('--color-lime', '#c8f031'), size: 0.12 }),
  );
  scene.add(points);

  const maxLinks = (NODE_COUNT * (NODE_COUNT - 1)) / 2;
  const linkPositions = new Float32Array(maxLinks * 2 * 3);
  const linkGeometry = new BufferGeometry();
  linkGeometry.setAttribute('position', new BufferAttribute(linkPositions, 3));
  const lines = new LineSegments(
    linkGeometry,
    new LineBasicMaterial({
      color: token('--color-beige', '#efe8da'),
      transparent: true,
      opacity: 0.35,
    }),
  );
  scene.add(lines);

  function update(t) {
    nodes.forEach((n, i) => {
      const a = n.phase + t * SPEED * n.speed;
      const x = Math.cos(a) * n.radius;
      const z = Math.sin(a) * n.radius;
      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = z * Math.sin(n.tilt);
      nodePositions[i * 3 + 2] = z * Math.cos(n.tilt);
    });
    nodeGeometry.attributes.position.needsUpdate = true;

    let k = 0;
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        const dx = nodePositions[i * 3] - nodePositions[j * 3];
        const dy = nodePositions[i * 3 + 1] - nodePositions[j * 3 + 1];
        const dz = nodePositions[i * 3 + 2] - nodePositions[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < LINK_DISTANCE * LINK_DISTANCE) {
          linkPositions.set(nodePositions.subarray(i * 3, i * 3 + 3), k);
          linkPositions.set(nodePositions.subarray(j * 3, j * 3 + 3), k + 3);
          k += 6;
        }
      }
    }
    linkGeometry.setDrawRange(0, k / 3);
    linkGeometry.attributes.position.needsUpdate = true;
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function render(t) {
    update(t);
    renderer.render(scene, camera);
  }

  // Motion: animate only when allowed and on screen.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let visible = true;
  let start = performance.now();
  let elapsed = 0;

  function shouldAnimate() {
    return visible && !reducedMotion.matches;
  }

  function loop(now) {
    elapsed = (now - start) / 1000;
    render(elapsed);
  }

  function sync() {
    if (shouldAnimate()) {
      start = performance.now() - elapsed * 1000;
      renderer.setAnimationLoop(loop);
    } else {
      renderer.setAnimationLoop(null);
      render(elapsed); // still frame
    }
  }

  new ResizeObserver(() => {
    resize();
    if (!shouldAnimate()) render(elapsed);
  }).observe(canvas);

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(canvas);

  reducedMotion.addEventListener('change', sync);

  resize();
  sync();
}

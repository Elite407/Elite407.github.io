import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RING, INNER, MOTIFS } from './Sigil.jsx';

/*
 * The medallion: one 3D object that travels with the scroll through creative mode.
 * A metal coin with a sigil engraved on each face, a glowing rim, three domain rings and
 * a field of particles, all modelled in code. Sections steer it through `setDomain`.
 *
 *   x        horizontal position as a fraction of the visible half-width (-1 left, 1 right)
 *   zoom     0..1, how far the camera has dived toward it
 *   scale    size multiplier
 *   opacity  canvas opacity
 *   sigil    which sigil faces the viewer; changing it flips the coin
 *   color    glow colour for the engraving, rim and rings
 */
export const domain = { x: 0.4, zoom: 0, scale: 1, opacity: 1, sigil: 'domain', color: '#a46bff' };
const listeners = new Set();
export function setDomain(patch) {
  let changed = false;
  for (const key of Object.keys(patch)) {
    if (domain[key] !== patch[key]) {
      domain[key] = patch[key];
      changed = true;
    }
  }
  if (changed) listeners.forEach(fn => fn());
}

const textureCache = new Map();
function sigilTexture(name, color) {
  const key = `${name}|${color}`;
  if (textureCache.has(key)) return textureCache.get(key);
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d');
  const face = g.createRadialGradient(size / 2, size / 2, size * 0.05, size / 2, size / 2, size / 2);
  face.addColorStop(0, '#2b2352');
  face.addColorStop(0.7, '#14112b');
  face.addColorStop(1, '#0b0919');
  g.fillStyle = face;
  g.fillRect(0, 0, size, size);
  g.save();
  g.scale(size / 100, size / 100);
  g.lineCap = 'round';
  g.lineJoin = 'round';
  g.strokeStyle = color;
  g.shadowColor = color;
  g.shadowBlur = 2.5;
  g.lineWidth = 1.5;
  g.stroke(new Path2D(RING));
  g.globalAlpha = 0.65;
  g.lineWidth = 0.8;
  g.stroke(new Path2D(INNER));
  g.globalAlpha = 1;
  g.lineWidth = 2.3;
  (MOTIFS[name] || []).forEach(d => g.stroke(new Path2D(d)));
  g.restore();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  textureCache.set(key, texture);
  return texture;
}

export default function Domain3D({ reduced }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return undefined; // no WebGL: the page still works, just without the medallion
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
    camera.position.set(0, 0, 6);

    // Lights: a cursed-energy purple key and a blue fill.
    scene.add(new THREE.AmbientLight('#8f86c9', 0.55));
    const key = new THREE.PointLight('#a46bff', 40, 30);
    key.position.set(3, 2.5, 4);
    scene.add(key);
    const fill = new THREE.PointLight('#4f7cff', 26, 30);
    fill.position.set(-3.5, -1.5, 3);
    scene.add(fill);

    const group = new THREE.Group();
    scene.add(group);

    // The coin: a short cylinder turned to face the camera. Cap materials carry the sigils.
    const coinGeometry = new THREE.CylinderGeometry(1, 1, 0.14, 128, 1);
    coinGeometry.rotateX(Math.PI / 2);
    const edge = new THREE.MeshStandardMaterial({ color: '#2a2350', metalness: 0.95, roughness: 0.28 });
    const faceMaterial = () =>
      new THREE.MeshStandardMaterial({ metalness: 0.35, roughness: 0.45, emissive: '#ffffff', emissiveIntensity: 0.85 });
    const front = faceMaterial();
    const back = faceMaterial();
    const coin = new THREE.Mesh(coinGeometry, [edge, front, back]);
    group.add(coin);

    const setFace = (material, name, color, mirror) => {
      const base = sigilTexture(name, color);
      const tex = mirror ? base.clone() : base;
      if (mirror) {
        tex.wrapS = THREE.RepeatWrapping;
        tex.repeat.x = -1;
        tex.needsUpdate = true;
      }
      material.map = tex;
      material.emissiveMap = tex;
      material.needsUpdate = true;
    };

    // A glowing rim around the coin.
    const rimMaterial = new THREE.MeshStandardMaterial({ color: '#a46bff', emissive: '#a46bff', emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.3 });
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.02, 0.035, 16, 160), rimMaterial);
    group.add(rim);

    // Three thin domain rings orbiting on different axes.
    const ringMaterial = new THREE.MeshBasicMaterial({ color: '#a46bff', transparent: true, opacity: 0.42 });
    const rings = [1.32, 1.6, 1.92].map((radius, i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.008 + i * 0.002, 8, 220), ringMaterial);
      ring.rotation.set(Math.PI / 2.4 + i * 0.5, i * 0.7, 0);
      group.add(ring);
      return ring;
    });

    // A shell of particles around the domain.
    const count = window.innerWidth < 720 ? 450 : 900;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.8 + Math.random() * 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi) - 2;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({ color: '#c4b5fd', size: 0.03, transparent: true, opacity: 0.85, sizeAttenuation: true, depthWrite: false });
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // Flip state: which face shows, and where the coin is heading.
    let showing = domain.sigil;
    let shownColor = domain.color;
    let frontVisible = true;
    let targetRotY = 0;
    setFace(front, showing, shownColor, false);
    setFace(back, showing, shownColor, true);

    const tint = new THREE.Color(domain.color);
    const targetTint = new THREE.Color(domain.color);
    const pointer = { x: 0, y: 0 };
    let width = 1;
    let height = 1;

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointer = e => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const sync = () => {
      targetTint.set(domain.color);
      if (domain.sigil !== showing || domain.color !== shownColor) {
        // Engrave the new sigil on the hidden face, then flip the coin to it.
        const hidden = frontVisible ? back : front;
        setFace(hidden, domain.sigil, domain.color, frontVisible);
        showing = domain.sigil;
        shownColor = domain.color;
        frontVisible = !frontVisible;
        targetRotY += Math.PI;
        if (reduced) coin.rotation.y = targetRotY;
      }
      if (reduced) draw(performance.now());
    };
    listeners.add(sync);

    const visibleHalfWidth = z => Math.tan((camera.fov * Math.PI) / 360) * (camera.position.z - z) * camera.aspect;

    let raf = 0;
    let running = true;
    const clock = performance.now();
    const draw = now => {
      const t = (now - clock) / 1000;
      const narrow = width < 900;
      const x = narrow ? 0 : domain.x * visibleHalfWidth(0) * 0.9;
      const scale = (narrow ? 0.85 : 1) * domain.scale * (1 + domain.zoom * 0.35);
      const ease = reduced ? 1 : 0.07;

      camera.position.z += (6 - domain.zoom * 2.2 - camera.position.z) * ease;
      group.position.x += (x - group.position.x) * ease;
      group.position.y = reduced ? 0 : Math.sin(t * 0.9) * 0.06;
      const s = group.scale.x + (scale - group.scale.x) * ease;
      group.scale.setScalar(s);

      const tiltX = reduced ? 0 : pointer.y * 0.28;
      const tiltY = reduced ? 0 : pointer.x * 0.35;
      coin.rotation.y += (targetRotY + tiltY - coin.rotation.y) * (reduced ? 1 : 0.08);
      coin.rotation.x += (tiltX - coin.rotation.x) * (reduced ? 1 : 0.08);
      rim.rotation.copy(coin.rotation);

      tint.lerp(targetTint, reduced ? 1 : 0.06);
      ringMaterial.color.copy(tint);
      rimMaterial.color.copy(tint);
      rimMaterial.emissive.copy(tint);
      key.color.copy(tint);

      if (!reduced) {
        rings.forEach((ring, i) => {
          ring.rotation.z += 0.0016 * (i % 2 ? -1 : 1) * (1 + i * 0.4);
          ring.rotation.x += 0.0006 * (i + 1);
        });
        particles.rotation.y = t * 0.02;
        particles.rotation.x = Math.sin(t * 0.1) * 0.05;
      }
      // Behind text on narrow screens, keep the medallion faint so the words stay readable.
      const op = String(+(domain.opacity * (narrow ? 0.35 : 1)).toFixed(3));
      if (canvas.style.opacity !== op) canvas.style.opacity = op;
      renderer.render(scene, camera);
    };

    const loop = now => {
      if (!running) return;
      draw(now);
      raf = requestAnimationFrame(loop);
    };
    const onVisibility = () => {
      if (reduced) return;
      running = !document.hidden;
      cancelAnimationFrame(raf);
      if (running) raf = requestAnimationFrame(loop);
    };
    document.addEventListener('visibilitychange', onVisibility);
    if (reduced) draw(performance.now());
    else raf = requestAnimationFrame(loop);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      listeners.delete(sync);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse(obj => {
        obj.geometry?.dispose?.();
        const mats = Array.isArray(obj.material) ? obj.material : obj.material ? [obj.material] : [];
        mats.forEach(m => m.dispose());
      });
      textureCache.forEach(t => t.dispose());
      textureCache.clear();
      renderer.dispose();
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="c-domain3d" aria-hidden="true" />;
}

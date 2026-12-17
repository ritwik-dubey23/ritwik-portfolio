import { useEffect, useRef } from "react";
import * as THREE from "three";

const TRAIL = 14;

const vertex = `
  uniform float uTime, uDpr;
  uniform vec4 uTrail[${TRAIL}]; // xy: cursor, zw: movement
  uniform float uLife[${TRAIL}];
  uniform float uAspect;
  attribute vec4 rnd;
  varying float vGrey, vTint;
  void main() {
    vec3 p = position;
    float t = uTime * 0.35;
    p += 0.035 * vec3(sin(p.y * 5.0 + t + rnd.x * 6.28), sin(p.z * 5.0 + t + rnd.y * 6.28), sin(p.x * 5.0 + t));
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    vec2 ndc = clip.xy / clip.w;
    vec2 push = vec2(0.0);
    for (int i = 0; i < ${TRAIL}; i++) {
      vec2 d = ndc - uTrail[i].xy;
      d.x *= uAspect;
      float f = exp(-dot(d, d) * 38.0) * uLife[i];
      vec2 swirl = vec2(-d.y, d.x) * (rnd.z - 0.5) * 2.2;
      push += f * (uTrail[i].zw * 2.6 + (d * 0.5 + swirl) * min(length(uTrail[i].zw) * 9.0, 1.0)) * (0.35 + rnd.y);
    }
    clip.xy += push * clip.w;
    gl_Position = clip;
    gl_PointSize = uDpr * mix(1.0, 2.2, pow(rnd.w, 6.0)) * (6.0 / clip.w);
    vGrey = 0.18 + 0.5 * rnd.x + 0.5 * pow(rnd.z, 12.0) * (0.6 + 0.4 * sin(uTime * 3.0 + rnd.y * 20.0));
    vTint = step(0.93, rnd.y);
  }
`;

const fragment = `
  varying float vGrey, vTint;
  void main() {
    if (length(gl_PointCoord - 0.5) > 0.5) discard;
    vec3 c = mix(vec3(0.85), vec3(0.66, 0.53, 1.0), vTint);
    gl_FragColor = vec4(c * vGrey, 1.0);
  }
`;

// Twisted hollow ring
function makeGeometry(count) {
  const pos = new Float32Array(count * 3);
  const rnd = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) {
    const u = Math.random() * Math.PI * 2;
    const v = Math.random() * Math.PI * 2;
    const tube = 0.42 + 0.16 * Math.sin(u * 2 + 1.2) + 0.05 * Math.sin(v * 3 + u * 4);
    const r = tube * (0.93 + Math.random() * 0.09);
    const a = v + u * 1.5;
    const ring = 1.15 + r * Math.cos(a);
    pos.set([ring * Math.cos(u), ring * Math.sin(u), r * Math.sin(a) + 0.28 * Math.sin(u * 2)], i * 3);
    rnd.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("rnd", new THREE.BufferAttribute(rnd, 4));
  return g;
}

export default function ParticleField() {
  const ref = useRef(null);

  useEffect(() => {
    const host = ref.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true }); }
    catch { return; }
    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    host.appendChild(renderer.domElement);

    const small = window.innerWidth < 760;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    const uniforms = {
      uTime: { value: 0 }, uDpr: { value: dpr }, uAspect: { value: 1 },
      uTrail: { value: Array.from({ length: TRAIL }, () => new THREE.Vector4(9, 9, 0, 0)) },
      uLife: { value: new Array(TRAIL).fill(0) },
    };
    const geometry = makeGeometry(small ? 18000 : 70000);
    const material = new THREE.ShaderMaterial({
      uniforms, vertexShader: vertex, fragmentShader: fragment,
      transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    });
    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = host;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      uniforms.uAspect.value = w / h;
      const narrow = w < 860;
      points.position.set(narrow ? 0 : 1.35, narrow ? 0.7 : 0.1, 0);
      points.scale.setScalar(narrow ? 0.72 : 1);
    };

    const mouse = { x: 0, y: 0 };
    let last = null, slot = 0;
    const move = (e) => {
      const box = host.getBoundingClientRect();
      const x = ((e.clientX - box.left) / box.width) * 2 - 1;
      const y = -(((e.clientY - box.top) / box.height) * 2 - 1);
      mouse.x = x; mouse.y = y;
      if (last) {
        const dx = THREE.MathUtils.clamp(x - last.x, -0.12, 0.12);
        const dy = THREE.MathUtils.clamp(y - last.y, -0.12, 0.12);
        if (Math.hypot(dx, dy) < 0.012) return;
        uniforms.uTrail.value[slot].set(x, y, dx, dy);
        uniforms.uLife.value[slot] = 1;
        slot = (slot + 1) % TRAIL;
      }
      last = { x, y };
    };

    const clock = new THREE.Clock();
    let frame = 0, visible = true;
    const render = () => {
      const dt = Math.min(clock.getDelta(), 0.05);
      if (!still) uniforms.uTime.value += dt;
      uniforms.uLife.value = uniforms.uLife.value.map((l) => l * Math.pow(0.95, dt * 60));
      camera.position.x += (-mouse.x * 0.35 - camera.position.x) * 0.04;
      camera.position.y += (mouse.y * 0.45 - camera.position.y) * 0.04;
      camera.position.z = 7;
      camera.lookAt(0, 0, 0);
      points.rotation.set(-0.5, 0.55 + Math.sin(uniforms.uTime.value * 0.12) * 0.35, uniforms.uTime.value * 0.03);
      renderer.render(scene, camera);
      frame = visible ? requestAnimationFrame(render) : 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(render);
    });

    resize();
    io.observe(host);
    window.addEventListener("resize", resize);
    if (!still) window.addEventListener("pointermove", move, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      geometry.dispose(); material.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div className="field" ref={ref} aria-hidden="true" />;
}

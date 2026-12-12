import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useStudioTheme } from '../hooks/useStudioTheme';

interface SpatialCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  scrollVelocityRef: React.MutableRefObject<number>;
}

const POINT_COUNT = 3200;

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uScroll;
  uniform float uVelocity;
  uniform vec2 uMouse;
  uniform float uPointSize;

  attribute vec3 aPosLattice;
  attribute vec3 aPosTorus;
  attribute vec3 aPosWave;
  attribute float aSeed;

  varying float vHighlight;
  varying float vDepth;
  varying float vPhase;

  void main() {
    float s = clamp(uScroll, 0.0, 1.0);
    float morphAB = smoothstep(0.08, 0.45, s);
    float morphBC = smoothstep(0.52, 0.88, s);

    vec3 pos = mix(aPosLattice, aPosTorus, morphAB);
    pos = mix(pos, aPosWave, morphBC);

    // Shift neural concentration subtly upper-right on hero so display typography stays unobstructed
    pos.x += (1.0 - morphAB) * 0.85;

    float waveAmt = 0.07 + min(abs(uVelocity) * 0.0018, 0.1);
    pos.x += sin(uTime * 0.52 + pos.y * 1.05 + aSeed * 6.28) * waveAmt;
    pos.y += cos(uTime * 0.46 + pos.z * 0.9 + aSeed * 4.12) * waveAmt;
    pos.z += sin(uTime * 0.58 + pos.x * 0.8 + aSeed * 3.14) * waveAmt;

    // Interactive cursor magnetic push in 3D space
    vec3 pointer3D = vec3(uMouse.x * 3.6, uMouse.y * 2.2, 0.4);
    float dist = distance(pos.xy, pointer3D.xy);
    float influence = 1.0 - smoothstep(0.0, 2.2, dist);
    vec2 pushDir = normalize(pos.xy - pointer3D.xy + vec2(0.0001));
    pos.xy += pushDir * influence * 0.34;
    pos.z += influence * 0.7;

    vHighlight = clamp(influence + morphBC * 0.2, 0.0, 1.0);
    vPhase = aSeed;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    vDepth = clamp((-mvPosition.z - 2.0) / 10.0, 0.0, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uPointSize * (1.0 + vHighlight * 0.9) * (5.0 / max(1.6, -mvPosition.z));
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uPrimaryColor;
  uniform vec3 uAccentColor;
  uniform float uAlphaScale;

  varying float vHighlight;
  varying float vDepth;
  varying float vPhase;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float core = smoothstep(0.48, 0.2, d);
    vec3 col = mix(uPrimaryColor, uAccentColor, smoothstep(0.25, 0.95, vHighlight + vPhase * 0.22));
    float alpha = core * (1.0 - vDepth * 0.65) * uAlphaScale;
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

export const SpatialCanvas: React.FC<SpatialCanvasProps> = ({
  scrollProgressRef,
  scrollVelocityRef,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useStudioTheme();
  const themeRef = useRef(theme);
  const renderNowRef = useRef<(() => void) | null>(null);
  themeRef.current = theme;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      window.innerWidth / Math.max(1, window.innerHeight),
      0.1,
      40
    );
    camera.position.set(0, 0.15, 6.5);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // 3 Parametric Spatial Neural Distributions (Frustum Lattice -> Vector Knot -> Acoustic Wave)
    const latticePositions = new Float32Array(POINT_COUNT * 3);
    const torusPositions = new Float32Array(POINT_COUNT * 3);
    const wavePositions = new Float32Array(POINT_COUNT * 3);
    const seeds = new Float32Array(POINT_COUNT);

    for (let i = 0; i < POINT_COUNT; i++) {
      const i3 = i * 3;
      const seed = ((i * 2654435761) % 10000) / 10000;
      seeds[i] = seed;

      // 1. Computer Vision Optical Lattice Neurons
      const layer = i % 5;
      const gridStep = Math.floor(i / 5);
      const gx = ((gridStep % 26) - 12.5) * 0.34;
      const gy = (Math.floor(gridStep / 26) - 11.5) * 0.28;
      const depthScale = 0.65 + layer * 0.18;
      latticePositions[i3] = gx * depthScale;
      latticePositions[i3 + 1] = gy * depthScale;
      latticePositions[i3 + 2] = (layer - 2) * 0.72 + Math.sin(gx * 0.9) * 0.2;

      // 2. Latent Space Vector Knot Neurons
      const t = (i / POINT_COUNT) * Math.PI * 2 * 14.0;
      const u = (i / POINT_COUNT) * Math.PI * 2;
      const ringR = 2.0 + 0.52 * Math.cos(3.0 * u);
      const tubeR = 0.42 + 0.22 * seed;
      torusPositions[i3] = (ringR + tubeR * Math.cos(t)) * Math.cos(2.0 * u);
      torusPositions[i3 + 1] = (ringR + tubeR * Math.cos(t)) * Math.sin(2.0 * u);
      torusPositions[i3 + 2] = tubeR * Math.sin(t) + 0.65 * Math.sin(3.0 * u);

      // 3. Log-Mel Acoustic Interference Wave Surface
      const wx = ((i % 64) - 31.5) * 0.14;
      const wz = (Math.floor(i / 64) - 24.5) * 0.14;
      wavePositions[i3] = wx;
      wavePositions[i3 + 1] = Math.sin(wx * 1.4) * Math.cos(wz * 1.3) * 0.82;
      wavePositions[i3 + 2] = wz * 0.72;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(latticePositions, 3));
    pointsGeo.setAttribute('aPosLattice', new THREE.BufferAttribute(latticePositions, 3));
    pointsGeo.setAttribute('aPosTorus', new THREE.BufferAttribute(torusPositions, 3));
    pointsGeo.setAttribute('aPosWave', new THREE.BufferAttribute(wavePositions, 3));
    pointsGeo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const uniforms = {
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uVelocity: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uPointSize: { value: 6.8 },
      uPrimaryColor: { value: new THREE.Color('#C98268') },
      uAccentColor: { value: new THREE.Color('#EAD4B8') },
      uAlphaScale: { value: 0.44 },
    };

    const pointsMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    scene.add(pointsMesh);

    const targetMouse = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetMouse.y = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!renderer) return;
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const applyThemeUniforms = () => {
      const isDark = themeRef.current === 'dark';
      if (isDark) {
        uniforms.uPointSize.value = 6.8;
        uniforms.uPrimaryColor.value.set('#C98268');
        uniforms.uAccentColor.value.set('#EAD4B8');
        uniforms.uAlphaScale.value = 0.44;
        pointsMat.blending = THREE.AdditiveBlending;
      } else {
        uniforms.uPointSize.value = 4.4;
        uniforms.uPrimaryColor.value.set('#262421');
        uniforms.uAccentColor.value.set('#5E5A54');
        uniforms.uAlphaScale.value = 0.24;
        pointsMat.blending = THREE.NormalBlending;
      }
    };

    const renderFrame = () => {
      if (!renderer) return;
      const elapsed = reducedMotion ? 0 : clock.getElapsedTime();
      const s = scrollProgressRef.current;
      const v = scrollVelocityRef.current;

      uniforms.uTime.value = elapsed;
      uniforms.uScroll.value += (s - uniforms.uScroll.value) * 0.08;
      uniforms.uVelocity.value += (v - uniforms.uVelocity.value) * 0.1;
      uniforms.uMouse.value.lerp(targetMouse, 0.07);

      applyThemeUniforms();

      const rotSpeed = reducedMotion ? 0 : 1;
      pointsMesh.rotation.y =
        elapsed * 0.042 * rotSpeed + uniforms.uScroll.value * 1.45 + uniforms.uMouse.value.x * 0.25;
      pointsMesh.rotation.x =
        uniforms.uMouse.value.y * 0.18 + Math.sin(uniforms.uScroll.value * Math.PI) * 0.22;

      camera.position.x += (uniforms.uMouse.value.x * 0.45 - camera.position.x) * 0.05;
      camera.position.y += (0.15 + uniforms.uMouse.value.y * 0.32 - camera.position.y) * 0.05;
      camera.position.z = 6.5 - Math.sin(uniforms.uScroll.value * Math.PI) * 0.75;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderNowRef.current = () => {
      if (!renderer) return;
      applyThemeUniforms();
      renderer.render(scene, camera);
    };

    renderFrame();

    return () => {
      renderNowRef.current = null;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      pointsGeo.dispose();
      pointsMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollProgressRef, scrollVelocityRef]);

  useEffect(() => {
    renderNowRef.current?.();
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    />
  );
};

export default SpatialCanvas;

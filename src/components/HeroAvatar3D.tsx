import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useStudioTheme } from '../hooks/useStudioTheme';

const AVATAR_VERTEX_SHADER = /* glsl */ `
  uniform sampler2D uDepthMap;
  uniform float uDepthScale;
  uniform float uTime;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vUv = uv;
    float d = texture2D(uDepthMap, uv).r;
    vDepth = d;

    // Sample neighboring texels to compute surface relief normal cleanly
    vec2 stepUv = vec2(1.0 / 384.0, 1.0 / 480.0);
    float dL = texture2D(uDepthMap, uv - vec2(stepUv.x, 0.0)).r;
    float dR = texture2D(uDepthMap, uv + vec2(stepUv.x, 0.0)).r;
    float dD = texture2D(uDepthMap, uv - vec2(0.0, stepUv.y)).r;
    float dU = texture2D(uDepthMap, uv + vec2(0.0, stepUv.y)).r;

    vec3 localNormal = normalize(vec3((dL - dR) * 2.4, (dD - dU) * 2.4, 1.0));
    vec3 displaced = position + normal * (d * uDepthScale);

    // Subtle organic zero-gravity breathing
    displaced.y += sin(uTime * 1.2) * 0.025;

    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vNormalView = normalize(normalMatrix * localNormal);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const AVATAR_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uColorMap;
  uniform vec3 uRimColor;
  uniform float uRimStrength;

  varying vec2 vUv;
  varying float vDepth;
  varying vec3 vNormalView;
  varying vec3 vViewPos;

  void main() {
    vec4 tex = texture2D(uColorMap, vUv);
    if (tex.a < 0.14) discard;

    vec3 N = normalize(vNormalView);
    vec3 V = normalize(vViewPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.35);

    // Soft studio rim sheen synced to portfolio palette along silhouette & contours
    vec3 litColor = tex.rgb + uRimColor * fresnel * uRimStrength * smoothstep(0.02, 0.45, vDepth);
    gl_FragColor = vec4(litColor, tex.a);
    #include <colorspace_fragment>
    gl_FragColor.rgb *= gl_FragColor.a;
  }
`;

export const HeroAvatar3D: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useStudioTheme();
  const themeRef = useRef(theme);
  themeRef.current = theme;

  const [webglReady, setWebglReady] = useState(false);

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const initW = Math.max(240, container.clientWidth);
    const initH = Math.max(280, container.clientHeight);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, initW / initH, 0.1, 30);
    camera.position.set(0, -0.02, 7.15);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const loader = new THREE.TextureLoader();
    const colorTex = loader.load('/samadhan-avatar-3d.webp', () => {
      setWebglReady(true);
    });
    colorTex.colorSpace = THREE.SRGBColorSpace;
    colorTex.minFilter = THREE.LinearFilter;
    colorTex.magFilter = THREE.LinearFilter;

    const depthTex = loader.load('/samadhan-avatar-depth.webp');
    depthTex.colorSpace = THREE.NoColorSpace;
    depthTex.minFilter = THREE.LinearFilter;
    depthTex.magFilter = THREE.LinearFilter;

    const uniforms = {
      uColorMap: { value: colorTex },
      uDepthMap: { value: depthTex },
      uDepthScale: { value: 0.6 },
      uTime: { value: 0 },
      uRimColor: { value: new THREE.Color('#E0A38D') },
      uRimStrength: { value: 0.42 },
    };

    const bustGeo = new THREE.PlaneGeometry(2.55, 3.1875, 108, 134);
    const bustMat = new THREE.ShaderMaterial({
      vertexShader: AVATAR_VERTEX_SHADER,
      fragmentShader: AVATAR_FRAGMENT_SHADER,
      uniforms,
      transparent: false,
      depthWrite: true,
      depthTest: true,
      side: THREE.FrontSide,
    });
    const bustMesh = new THREE.Mesh(bustGeo, bustMat);
    bustMesh.position.y = 0.06;
    rootGroup.add(bustMesh);

    // Architectural gimbal rings angled with negative X pitch: sweeps behind neck/head and arcs low in front of torso
    const ringPrimaryGeo = new THREE.TorusGeometry(1.44, 0.0085, 12, 160);
    const ringPrimaryMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#E0A38D'),
      transparent: true,
      opacity: 0.65,
    });
    const ringPrimary = new THREE.Mesh(ringPrimaryGeo, ringPrimaryMat);
    ringPrimary.rotation.set(-1.14, 0.2, -0.24);
    ringPrimary.position.set(0, -0.34, 0.16);
    rootGroup.add(ringPrimary);

    const ringSecondaryGeo = new THREE.TorusGeometry(1.56, 0.005, 10, 160);
    const ringSecondaryMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#5BC89E'),
      transparent: true,
      opacity: 0.36,
    });
    const ringSecondary = new THREE.Mesh(ringSecondaryGeo, ringSecondaryMat);
    ringSecondary.rotation.set(-1.26, -0.22, 0.32);
    ringSecondary.position.set(0, -0.44, 0.14);
    rootGroup.add(ringSecondary);

    // Three orbital spatial anchor pips on primary ring
    const pipGeo = new THREE.SphereGeometry(0.032, 16, 16);
    const pipMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#E0A38D') });
    const pipAngles = [0.4, 2.5, 4.7];
    const pips: THREE.Mesh[] = [];
    for (let i = 0; i < pipAngles.length; i++) {
      const pip = new THREE.Mesh(pipGeo, pipMat);
      ringPrimary.add(pip);
      pips.push(pip);
    }

    const pointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);

    const onPointerMove = (e: PointerEvent) => {
      const rx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ry = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointer.set(THREE.MathUtils.clamp(rx, -1, 1), THREE.MathUtils.clamp(ry, -1, 1));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const ro = new ResizeObserver(() => {
      if (!renderer || !container) return;
      const w = Math.max(200, container.clientWidth);
      const h = Math.max(240, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      if (!renderer) return;
      const t = reducedMotion ? 0 : clock.getElapsedTime();
      uniforms.uTime.value = t;

      const isDark = themeRef.current === 'dark';
      if (isDark) {
        uniforms.uRimColor.value.set('#E0A38D');
        uniforms.uRimStrength.value = 0.42;
        ringPrimaryMat.color.set('#E0A38D');
        ringPrimaryMat.opacity = 0.62;
        ringSecondaryMat.color.set('#5BC89E');
        ringSecondaryMat.opacity = 0.32;
        pipMat.color.set('#F3EFE9');
      } else {
        uniforms.uRimColor.value.set('#8F341D');
        uniforms.uRimStrength.value = 0.34;
        ringPrimaryMat.color.set('#8F341D');
        ringPrimaryMat.opacity = 0.65;
        ringSecondaryMat.color.set('#0F593E');
        ringSecondaryMat.opacity = 0.42;
        pipMat.color.set('#8F341D');
      }

      smoothPointer.lerp(pointer, 0.08);

      // Gentle auto-orbit plus crisp cursor perspective response
      const targetRotY = smoothPointer.x * 0.32 + (reducedMotion ? 0 : Math.sin(t * 0.55) * 0.08);
      const targetRotX = smoothPointer.y * 0.14 + (reducedMotion ? 0 : Math.cos(t * 0.42) * 0.03);
      bustMesh.rotation.y += (targetRotY - bustMesh.rotation.y) * 0.09;
      bustMesh.rotation.x += (targetRotX - bustMesh.rotation.x) * 0.09;

      if (!reducedMotion) {
        ringPrimary.rotation.z = -0.24 + t * 0.16 + smoothPointer.x * 0.14;
        ringSecondary.rotation.z = 0.32 - t * 0.11 - smoothPointer.x * 0.12;
      }

      for (let i = 0; i < pips.length; i++) {
        const a = pipAngles[i] + (reducedMotion ? 0 : t * 0.38);
        pips[i].position.set(Math.cos(a) * 1.44, Math.sin(a) * 1.44, 0);
      }

      renderer.render(scene, camera);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      colorTex.dispose();
      depthTex.dispose();
      bustGeo.dispose();
      bustMat.dispose();
      ringPrimaryGeo.dispose();
      ringPrimaryMat.dispose();
      ringSecondaryGeo.dispose();
      ringSecondaryMat.dispose();
      pipGeo.dispose();
      pipMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="relative w-64 sm:w-72 lg:w-full max-w-[324px] aspect-[5/6] select-none"
      role="img"
      aria-label="Interactive 3D sculpted avatar of Samadhan Mane"
    >
      {/* Fallback sculpted PNG shown seamlessly before WebGL texture finishes uploading */}
      <img
        src="/samadhan-avatar-3d.webp"
        alt=""
        aria-hidden="true"
        width={768}
        height={960}
        className={`pointer-events-none absolute inset-0 w-full h-full object-contain transition-opacity duration-300 ${
          webglReady ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <div
        ref={containerRef}
        className={`w-full h-full transition-opacity duration-300 ${
          webglReady ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

export default HeroAvatar3D;

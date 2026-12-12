import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useStudioTheme } from '../hooks/useStudioTheme';

// 5-layer deep neural architecture (Input -> Conv/Dense -> Latent -> Attention -> Output)
const LAYER_SIZES = [5, 8, 9, 6, 3] as const;
const LAYER_X = [-2.15, -1.075, 0.0, 1.075, 2.15] as const;

const EDGE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uReducedMotion;

  attribute float aLayerT;
  attribute float aPathPhase;

  varying float vIntensity;
  varying float vLayerT;

  void main() {
    vLayerT = aLayerT;
    float t = uReducedMotion > 0.5 ? 0.38 : uTime * 1.18;

    // Two overlapping rapid forward-pass waves propagating left-to-right (Layer 0 -> Layer 4)
    float w1 = fract(t - aPathPhase * 0.08);
    float w2 = fract(t + 0.5 - aPathPhase * 0.08);

    // Asymmetric comet tail trailing behind forward wavefront
    float d1 = aLayerT - w1;
    if (d1 > 0.5) d1 -= 1.0;
    if (d1 < -0.5) d1 += 1.0;
    float tail1 = (d1 < 0.0) ? exp(d1 * 18.0) : exp(-d1 * 48.0);

    float d2 = aLayerT - w2;
    if (d2 > 0.5) d2 -= 1.0;
    if (d2 < -0.5) d2 += 1.0;
    float tail2 = (d2 < 0.0) ? exp(d2 * 18.0) : exp(-d2 * 48.0);

    vIntensity = clamp(max(tail1, tail2 * 0.88), 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EDGE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uBaseColor;
  uniform vec3 uPulseColor;
  uniform vec3 uOutputColor;
  uniform float uBaseAlpha;
  uniform float uPulseAlpha;

  varying float vIntensity;
  varying float vLayerT;

  void main() {
    vec3 activeColor = mix(uPulseColor, uOutputColor, smoothstep(0.65, 1.0, vLayerT));
    vec3 col = mix(uBaseColor, activeColor, smoothstep(0.08, 0.92, vIntensity));
    float alpha = mix(uBaseAlpha, uPulseAlpha, vIntensity);
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

const PHOTON_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uPointSize;
  uniform float uReducedMotion;

  attribute vec3 aEndPos;
  attribute float aFromT;
  attribute float aToT;
  attribute float aPhase;

  varying float vActive;
  varying float vProgressT;

  void main() {
    float t = uReducedMotion > 0.5 ? 0.38 : uTime * 1.18;
    float wave = fract(t + aPhase);
    float span = max(0.001, aToT - aFromT);
    float localFrac = clamp((wave - aFromT) / span, 0.0, 1.0);

    // Only illuminate photon packet while wave crosses this exact layer-to-layer axon
    float inside = step(aFromT, wave) * step(wave, aToT);
    float edgeFade = sin(localFrac * 3.14159265);
    vActive = inside * edgeFade;
    vProgressT = mix(aFromT, aToT, localFrac);

    vec3 pos = mix(position, aEndPos, localFrac);
    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = uPointSize * (0.4 + 1.15 * vActive) * (6.2 / max(2.0, -mvPos.z));
  }
`;

const PHOTON_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uPulseColor;
  uniform vec3 uOutputColor;
  uniform float uMaxAlpha;

  varying float vActive;
  varying float vProgressT;

  void main() {
    if (vActive < 0.03) discard;
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float core = smoothstep(0.5, 0.08, d);
    vec3 col = mix(uPulseColor, uOutputColor, smoothstep(0.68, 1.0, vProgressT));
    gl_FragColor = vec4(col, core * vActive * uMaxAlpha);
    #include <colorspace_fragment>
  }
`;

const NODE_HALO_VERTEX = /* glsl */ `
  uniform float uPointSize;
  attribute float aSizeScale;
  attribute float aLayerNorm;
  varying float vLayerNorm;
  varying float vEnergy;
  attribute float aEnergy;

  void main() {
    vLayerNorm = aLayerNorm;
    vEnergy = aEnergy;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPos;
    gl_PointSize = uPointSize * aSizeScale * (6.6 / max(2.2, -mvPos.z));
  }
`;

const NODE_HALO_FRAGMENT = /* glsl */ `
  uniform vec3 uNodeBaseColor;
  uniform vec3 uPulseColor;
  uniform vec3 uOutputColor;
  uniform float uHaloAlpha;

  varying float vLayerNorm;
  varying float vEnergy;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;

    float ring = smoothstep(0.5, 0.14, d);
    float hotCore = smoothstep(0.24, 0.04, d);
    vec3 flareColor = mix(uPulseColor, uOutputColor, smoothstep(0.68, 1.0, vLayerNorm));
    vec3 col = mix(uNodeBaseColor, flareColor, clamp(vEnergy * 1.15, 0.0, 1.0));
    col += flareColor * hotCore * vEnergy * 0.55;
    float alpha = (ring * (0.45 + 0.55 * vEnergy)) * uHaloAlpha;
    gl_FragColor = vec4(col, alpha);
    #include <colorspace_fragment>
  }
`;

interface NodeMeta {
  layerIdx: number;
  layerNorm: number;
  position: THREE.Vector3;
  basePhase: number;
}

export const HeroNeuralEngine: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useStudioTheme();
  const themeRef = useRef(theme);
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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const initW = Math.max(260, container.clientWidth);
    const initH = Math.max(220, container.clientHeight);
    renderer.setSize(initW, initH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 40);

    const fitCameraToViewport = (w: number, h: number) => {
      const aspect = Math.max(0.5, w / Math.max(1, h));
      const fovRad = THREE.MathUtils.degToRad(camera.fov);
      // Horizontal span [-2.65, 2.65] & vertical [-1.85, 1.85] stay unclipped across desktop & mobile
      const reqDistY = 1.9 / Math.tan(fovRad / 2);
      const reqDistX = 2.72 / (Math.tan(fovRad / 2) * aspect);
      camera.aspect = aspect;
      camera.position.set(0, 0.04, Math.max(reqDistX, reqDistY, 5.9));
      camera.updateProjectionMatrix();
      renderer?.setSize(w, h);
    };
    fitCameraToViewport(initW, initH);

    const networkGroup = new THREE.Group();
    networkGroup.rotation.set(0.14, -0.3, 0);
    scene.add(networkGroup);

    // 1. Construct 5 explicit network layers cleanly in 3D space
    const layers: NodeMeta[][] = [];
    const allNodes: NodeMeta[] = [];

    for (let l = 0; l < LAYER_SIZES.length; l++) {
      const count = LAYER_SIZES[l];
      const x = LAYER_X[l];
      const layerNorm = l / (LAYER_SIZES.length - 1);
      const vSpacing = count > 7 ? 0.38 : count > 4 ? 0.48 : 0.62;
      const layerArr: NodeMeta[] = [];

      for (let i = 0; i < count; i++) {
        const y = (i - (count - 1) / 2) * vSpacing;
        // Depth staggered arc so adjacent layers separate gracefully in perspective Z
        const z = Math.sin((i / Math.max(1, count - 1)) * Math.PI) * 0.42 - (l % 2 === 0 ? 0.12 : -0.18);
        const node: NodeMeta = {
          layerIdx: l,
          layerNorm,
          position: new THREE.Vector3(x, y, z),
          basePhase: (i * 0.13 + l * 0.21) % 1,
        };
        layerArr.push(node);
        allNodes.push(node);
      }
      layers.push(layerArr);
    }

    // 2. Subtle vertical layer frame brackets behind each layer column
    const frameVertices: number[] = [];
    for (let l = 0; l < LAYER_X.length; l++) {
      const x = LAYER_X[l];
      const maxY = ((LAYER_SIZES[l] - 1) / 2) * (LAYER_SIZES[l] > 7 ? 0.38 : LAYER_SIZES[l] > 4 ? 0.48 : 0.62) + 0.28;
      frameVertices.push(x, -maxY, -0.25, x, maxY, -0.25);
    }
    const frameGeo = new THREE.BufferGeometry();
    frameGeo.setAttribute('position', new THREE.Float32BufferAttribute(frameVertices, 3));
    const frameMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#E0A38D'),
      transparent: true,
      opacity: 0.16,
    });
    networkGroup.add(new THREE.LineSegments(frameGeo, frameMat));

    // 3. Subdivided neural edges (L[k] -> L[k+1]) for silky smooth travelling signal waves
    const edgePos: number[] = [];
    const edgeLayerT: number[] = [];
    const edgePathPhase: number[] = [];
    const photonStart: number[] = [];
    const photonEnd: number[] = [];
    const photonFromT: number[] = [];
    const photonToT: number[] = [];
    const photonPhase: number[] = [];

    const SUBDIVISIONS = 14;
    for (let l = 0; l < layers.length - 1; l++) {
      const srcLayer = layers[l];
      const dstLayer = layers[l + 1];
      const fromT = l / (layers.length - 1);
      const toT = (l + 1) / (layers.length - 1);

      for (let i = 0; i < srcLayer.length; i++) {
        for (let j = 0; j < dstLayer.length; j++) {
          // Connect every node cleanly to top ~4-5 neighbors + skip crossings for dense architectural legibility
          const dy = Math.abs(srcLayer[i].position.y - dstLayer[j].position.y);
          if (dy > 1.38 && (i + j) % 2 !== 0) continue;

          const p0 = srcLayer[i].position;
          const p1 = dstLayer[j].position;
          const pathPhase = ((i * 7 + j * 13 + l * 5) % 19) / 19.0;

          for (let s = 0; s < SUBDIVISIONS; s++) {
            const f0 = s / SUBDIVISIONS;
            const f1 = (s + 1) / SUBDIVISIONS;
            const a = p0.clone().lerp(p1, f0);
            const b = p0.clone().lerp(p1, f1);
            edgePos.push(a.x, a.y, a.z, b.x, b.y, b.z);
            edgeLayerT.push(THREE.MathUtils.lerp(fromT, toT, f0));
            edgeLayerT.push(THREE.MathUtils.lerp(fromT, toT, f1));
            edgePathPhase.push(pathPhase, pathPhase);
          }

          // Two high-velocity glowing photon packets per edge staggered by half cycle
          for (let copy = 0; copy < 2; copy++) {
            photonStart.push(p0.x, p0.y, p0.z);
            photonEnd.push(p1.x, p1.y, p1.z);
            photonFromT.push(fromT);
            photonToT.push(toT);
            photonPhase.push(copy * 0.5 - pathPhase * 0.08);
          }
        }
      }
    }

    const edgesGeo = new THREE.BufferGeometry();
    edgesGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePos, 3));
    edgesGeo.setAttribute('aLayerT', new THREE.Float32BufferAttribute(edgeLayerT, 1));
    edgesGeo.setAttribute('aPathPhase', new THREE.Float32BufferAttribute(edgePathPhase, 1));

    const edgeUniforms = {
      uTime: { value: 0 },
      uReducedMotion: { value: reducedMotion ? 1 : 0 },
      uBaseColor: { value: new THREE.Color('#6F5248') },
      uPulseColor: { value: new THREE.Color('#F3CFA8') },
      uOutputColor: { value: new THREE.Color('#68E0B4') },
      uBaseAlpha: { value: 0.2 },
      uPulseAlpha: { value: 0.92 },
    };

    const edgesMat = new THREE.ShaderMaterial({
      vertexShader: EDGE_VERTEX_SHADER,
      fragmentShader: EDGE_FRAGMENT_SHADER,
      uniforms: edgeUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    networkGroup.add(new THREE.LineSegments(edgesGeo, edgesMat));

    // 4. High-speed signal photon particles racing between layers
    const photonsGeo = new THREE.BufferGeometry();
    photonsGeo.setAttribute('position', new THREE.Float32BufferAttribute(photonStart, 3));
    photonsGeo.setAttribute('aEndPos', new THREE.Float32BufferAttribute(photonEnd, 3));
    photonsGeo.setAttribute('aFromT', new THREE.Float32BufferAttribute(photonFromT, 1));
    photonsGeo.setAttribute('aToT', new THREE.Float32BufferAttribute(photonToT, 1));
    photonsGeo.setAttribute('aPhase', new THREE.Float32BufferAttribute(photonPhase, 1));

    const photonUniforms = {
      uTime: { value: 0 },
      uReducedMotion: { value: reducedMotion ? 1 : 0 },
      uPointSize: { value: 9.0 },
      uPulseColor: { value: new THREE.Color('#FFF2DF') },
      uOutputColor: { value: new THREE.Color('#7BE8C0') },
      uMaxAlpha: { value: 0.95 },
    };

    const photonsMat = new THREE.ShaderMaterial({
      vertexShader: PHOTON_VERTEX_SHADER,
      fragmentShader: PHOTON_FRAGMENT_SHADER,
      uniforms: photonUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    networkGroup.add(new THREE.Points(photonsGeo, photonsMat));

    // 5. Crisp 3D node solid cores + reactive energy halos
    const nodePosArr = new Float32Array(allNodes.length * 3);
    const nodeLayerNorm = new Float32Array(allNodes.length);
    const nodeSizeScale = new Float32Array(allNodes.length);
    const nodeEnergy = new Float32Array(allNodes.length);

    const sphereGeo = new THREE.SphereGeometry(0.082, 18, 18);
    const instancedMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const nodeInstanced = new THREE.InstancedMesh(sphereGeo, instancedMat, allNodes.length);

    const dummy = new THREE.Object3D();
    for (let i = 0; i < allNodes.length; i++) {
      const p = allNodes[i].position;
      nodePosArr[i * 3] = p.x;
      nodePosArr[i * 3 + 1] = p.y;
      nodePosArr[i * 3 + 2] = p.z;
      nodeLayerNorm[i] = allNodes[i].layerNorm;
      nodeSizeScale[i] = 1.0;
      nodeEnergy[i] = 0.0;
      dummy.position.copy(p);
      dummy.updateMatrix();
      nodeInstanced.setMatrixAt(i, dummy.matrix);
    }
    networkGroup.add(nodeInstanced);

    const haloGeo = new THREE.BufferGeometry();
    haloGeo.setAttribute('position', new THREE.BufferAttribute(nodePosArr, 3));
    haloGeo.setAttribute('aLayerNorm', new THREE.BufferAttribute(nodeLayerNorm, 1));
    const sizeAttr = new THREE.BufferAttribute(nodeSizeScale, 1);
    const energyAttr = new THREE.BufferAttribute(nodeEnergy, 1);
    haloGeo.setAttribute('aSizeScale', sizeAttr);
    haloGeo.setAttribute('aEnergy', energyAttr);

    const haloUniforms = {
      uPointSize: { value: 26.0 },
      uNodeBaseColor: { value: new THREE.Color('#C48A75') },
      uPulseColor: { value: new THREE.Color('#FFF0DB') },
      uOutputColor: { value: new THREE.Color('#6CE3B8') },
      uHaloAlpha: { value: 0.88 },
    };

    const haloMat = new THREE.ShaderMaterial({
      vertexShader: NODE_HALO_VERTEX,
      fragmentShader: NODE_HALO_FRAGMENT,
      uniforms: haloUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    networkGroup.add(new THREE.Points(haloGeo, haloMat));

    const pointer = new THREE.Vector2(0, 0);
    const smoothPointer = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      const rx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ry = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointer.set(THREE.MathUtils.clamp(rx, -1, 1), THREE.MathUtils.clamp(ry, -1, 1));
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const ro = new ResizeObserver(() => {
      if (!container || !renderer) return;
      fitCameraToViewport(Math.max(240, container.clientWidth), Math.max(200, container.clientHeight));
    });
    ro.observe(container);

    const cNodeQuiet = new THREE.Color();
    const cNodeFire = new THREE.Color();
    const cNodeOut = new THREE.Color();
    const cTmp = new THREE.Color();
    const clock = new THREE.Clock();
    let rafId = 0;

    const renderFrame = () => {
      if (!renderer) return;
      const elapsed = reducedMotion ? 0.32 : clock.getElapsedTime();
      const waveClock = reducedMotion ? 0.38 : elapsed * 1.18;

      edgeUniforms.uTime.value = elapsed;
      photonUniforms.uTime.value = elapsed;

      const isDark = themeRef.current === 'dark';
      if (isDark) {
        frameMat.color.set('#E0A38D');
        frameMat.opacity = 0.16;

        edgeUniforms.uBaseColor.value.set('#684C42');
        edgeUniforms.uPulseColor.value.set('#F7D2AD');
        edgeUniforms.uOutputColor.value.set('#6CE3B8');
        edgeUniforms.uBaseAlpha.value = 0.22;
        edgeUniforms.uPulseAlpha.value = 0.92;
        edgesMat.blending = THREE.AdditiveBlending;

        photonUniforms.uPulseColor.value.set('#FFF2DF');
        photonUniforms.uOutputColor.value.set('#7FF0C8');
        photonUniforms.uMaxAlpha.value = 0.96;
        photonUniforms.uPointSize.value = 10.5;
        photonsMat.blending = THREE.AdditiveBlending;

        haloUniforms.uNodeBaseColor.value.set('#BA826E');
        haloUniforms.uPulseColor.value.set('#FFF2DF');
        haloUniforms.uOutputColor.value.set('#6CE3B8');
        haloUniforms.uHaloAlpha.value = 0.9;
        haloUniforms.uPointSize.value = 28.0;
        haloMat.blending = THREE.AdditiveBlending;

        cNodeQuiet.set('#7A5649');
        cNodeFire.set('#FFF0DB');
        cNodeOut.set('#6CE3B8');
      } else {
        frameMat.color.set('#5C4E45');
        frameMat.opacity = 0.22;

        edgeUniforms.uBaseColor.value.set('#7A695E');
        edgeUniforms.uPulseColor.value.set('#B83818');
        edgeUniforms.uOutputColor.value.set('#0E6848');
        edgeUniforms.uBaseAlpha.value = 0.26;
        edgeUniforms.uPulseAlpha.value = 0.96;
        edgesMat.blending = THREE.NormalBlending;

        photonUniforms.uPulseColor.value.set('#D1431B');
        photonUniforms.uOutputColor.value.set('#0D6B4A');
        photonUniforms.uMaxAlpha.value = 0.98;
        photonUniforms.uPointSize.value = 10.5;
        photonsMat.blending = THREE.NormalBlending;

        haloUniforms.uNodeBaseColor.value.set('#3E302A');
        haloUniforms.uPulseColor.value.set('#C43B1A');
        haloUniforms.uOutputColor.value.set('#0F6647');
        haloUniforms.uHaloAlpha.value = 0.94;
        haloUniforms.uPointSize.value = 26.0;
        haloMat.blending = THREE.NormalBlending;

        cNodeQuiet.set('#362C27');
        cNodeFire.set('#C93B18');
        cNodeOut.set('#0E6848');
      }

      // Synchronize per-node sphere scale & emissive flash to passing signal wave
      const w1 = waveClock - Math.floor(waveClock);
      const w2 = (waveClock + 0.5) - Math.floor(waveClock + 0.5);

      for (let i = 0; i < allNodes.length; i++) {
        const meta = allNodes[i];
        const ln = meta.layerNorm;

        let d1 = ln - w1;
        if (d1 > 0.5) d1 -= 1.0;
        if (d1 < -0.5) d1 += 1.0;
        const e1 = d1 < 0 ? Math.exp(d1 * 12.0) : Math.exp(-d1 * 34.0);

        let d2 = ln - w2;
        if (d2 > 0.5) d2 -= 1.0;
        if (d2 < -0.5) d2 += 1.0;
        const e2 = d2 < 0 ? Math.exp(d2 * 12.0) : Math.exp(-d2 * 34.0);

        const energy = Math.min(1.0, Math.max(e1, e2 * 0.9));
        nodeEnergy[i] = energy;
        nodeSizeScale[i] = 0.92 + energy * 0.72;

        const scale = 0.85 + energy * 0.6;
        dummy.position.copy(meta.position);
        dummy.scale.setScalar(scale);
        dummy.updateMatrix();
        nodeInstanced.setMatrixAt(i, dummy.matrix);

        const targetC = ln > 0.75 ? cNodeOut : cNodeFire;
        cTmp.copy(cNodeQuiet).lerp(targetC, energy);
        nodeInstanced.setColorAt(i, cTmp);
      }

      nodeInstanced.instanceMatrix.needsUpdate = true;
      if (nodeInstanced.instanceColor) nodeInstanced.instanceColor.needsUpdate = true;
      sizeAttr.needsUpdate = true;
      energyAttr.needsUpdate = true;

      smoothPointer.lerp(pointer, 0.06);
      const swayY = reducedMotion ? 0 : Math.sin(elapsed * 0.45) * 0.08;
      const swayX = reducedMotion ? 0 : Math.cos(elapsed * 0.38) * 0.035;
      networkGroup.rotation.y = -0.28 + smoothPointer.x * 0.24 + swayY;
      networkGroup.rotation.x = 0.12 - smoothPointer.y * 0.14 + swayX;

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
      frameGeo.dispose();
      frameMat.dispose();
      edgesGeo.dispose();
      edgesMat.dispose();
      photonsGeo.dispose();
      photonsMat.dispose();
      sphereGeo.dispose();
      instancedMat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      renderer?.dispose();
      if (renderer?.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      className="relative w-full h-[260px] sm:h-[320px] lg:h-[420px] xl:h-[460px] select-none"
      role="img"
      aria-label="Interactive 3D deep neural network propagating inference signals layer by layer from input to output"
    >
      <div ref={containerRef} className="w-full h-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-2 sm:inset-x-4 bottom-0 flex items-center justify-between font-mono text-[9px] sm:text-[10px] tracking-[0.06em] sm:tracking-[0.14em] uppercase text-ink-muted tabular-nums"
      >
        <span>L0 Input</span>
        <span>L1 Conv</span>
        <span>L2 Latent</span>
        <span>L3 Attn</span>
        <span className="text-emerald-ok">L4 Infer</span>
      </div>
    </div>
  );
};

export default HeroNeuralEngine;

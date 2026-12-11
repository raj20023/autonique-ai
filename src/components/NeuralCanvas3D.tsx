import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type NeuralFocusMode = 'all' | 'agents' | 'vision' | 'edge';

interface NeuralCanvas3DProps {
  focusMode?: NeuralFocusMode;
}

const MODE_COLORS: Record<NeuralFocusMode, { primary: number; secondary: number }> = {
  all: { primary: 0xd4d4d8, secondary: 0xd4a359 },
  agents: { primary: 0xe6c68a, secondary: 0xa1a1aa },
  vision: { primary: 0xcbd5e1, secondary: 0xd4a359 },
  edge: { primary: 0xa1a1aa, secondary: 0xe4e4e7 },
};

export function NeuralCanvas3D({ focusMode = 'all' }: NeuralCanvas3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<NeuralFocusMode>(focusMode);

  useEffect(() => {
    modeRef.current = focusMode;
  }, [focusMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.z = 11.5;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    // Offset slightly right on wide screens so left hero copy stays ultra-legible
    rootGroup.position.x = window.innerWidth >= 1024 ? 2.1 : 0;
    scene.add(rootGroup);

    // 1. Core neural nodes distributed in a 3D spherical shell + inner latent core
    const NODE_COUNT = 115;
    const nodePositions: THREE.Vector3[] = [];
    const nodeVelocities: THREE.Vector3[] = [];
    const posArray = new Float32Array(NODE_COUNT * 3);
    const colorArray = new Float32Array(NODE_COUNT * 3);

    const cPrimary = new THREE.Color(MODE_COLORS[modeRef.current].primary);
    const cSecondary = new THREE.Color(MODE_COLORS[modeRef.current].secondary);

    for (let i = 0; i < NODE_COUNT; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NODE_COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = i % 4 === 0 ? 2.2 + Math.random() * 1.1 : 3.5 + Math.random() * 1.4;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);

      const vec = new THREE.Vector3(x, y, z);
      nodePositions.push(vec);
      nodeVelocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.004,
          (Math.random() - 0.5) * 0.004,
          (Math.random() - 0.5) * 0.004
        )
      );

      posArray[i * 3] = x;
      posArray[i * 3 + 1] = y;
      posArray[i * 3 + 2] = z;

      const c = i % 3 === 0 ? cSecondary : cPrimary;
      colorArray[i * 3] = c.r;
      colorArray[i * 3 + 1] = c.g;
      colorArray[i * 3 + 2] = c.b;
    }

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    nodeGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const nodeMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const nodePoints = new THREE.Points(nodeGeometry, nodeMaterial);
    rootGroup.add(nodePoints);

    // 2. Synaptic edge connections between nearby nodes
    const edges: [number, number][] = [];
    const maxDist = 2.45;
    for (let i = 0; i < NODE_COUNT; i++) {
      let connections = 0;
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < maxDist && connections < 4) {
          edges.push([i, j]);
          connections++;
        }
      }
    }

    const linePositions = new Float32Array(edges.length * 6);
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
      color: cPrimary,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    rootGroup.add(lineSegments);

    // 3. Traveling neural signal pulses along random edges
    const PULSE_COUNT = Math.min(36, edges.length);
    const pulses = Array.from({ length: PULSE_COUNT }, () => ({
      edgeIndex: Math.floor(Math.random() * edges.length),
      t: Math.random(),
      speed: 0.006 + Math.random() * 0.012,
    }));

    const pulsePositions = new Float32Array(PULSE_COUNT * 3);
    const pulseGeometry = new THREE.BufferGeometry();
    pulseGeometry.setAttribute('position', new THREE.BufferAttribute(pulsePositions, 3));
    const pulseMaterial = new THREE.PointsMaterial({
      size: 0.17,
      color: 0xf4e3c1,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pulsePoints = new THREE.Points(pulseGeometry, pulseMaterial);
    rootGroup.add(pulsePoints);

    // 4. Outer subtle geodesic icosahedron wire frame (represents latent manifold)
    const geoWire = new THREE.IcosahedronGeometry(5.2, 1);
    const edgesGeo = new THREE.EdgesGeometry(geoWire);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x52525b,
      transparent: true,
      opacity: 0.12,
    });
    const wireMesh = new THREE.LineSegments(edgesGeo, wireMat);
    rootGroup.add(wireMesh);

    // 5. Ambient floating embedding dust
    const DUST_COUNT = 220;
    const dustPos = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 24;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 12 - 2;
    }
    const dustGeometry = new THREE.BufferGeometry();
    dustGeometry.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMaterial = new THREE.PointsMaterial({
      size: 0.038,
      color: 0x71717a,
      transparent: true,
      opacity: 0.28,
    });
    const dustPoints = new THREE.Points(dustGeometry, dustMaterial);
    scene.add(dustPoints);

    // Mouse parallax state
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetMouse.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      rootGroup.position.x = window.innerWidth >= 1024 ? 2.1 : 0;
    };
    window.addEventListener('resize', handleResize);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animId = 0;
    let elapsed = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (document.hidden) return;

      elapsed += prefersReducedMotion ? 0.002 : 0.012;

      // Smoothly transition colors when focusMode changes
      const targetPalette = MODE_COLORS[modeRef.current];
      const targetPrimary = new THREE.Color(targetPalette.primary);
      lineMaterial.color.lerp(targetPrimary, 0.05);

      // Damped mouse tracking
      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.04;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.04;

      rootGroup.rotation.y = elapsed * 0.16 + currentMouse.x * 0.45;
      rootGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.12 - currentMouse.y * 0.3;
      wireMesh.rotation.y = -elapsed * 0.08;
      wireMesh.rotation.z = elapsed * 0.05;
      dustPoints.rotation.y = elapsed * 0.02;

      // Subtle organic breathing of neural nodes
      const posAttr = nodeGeometry.getAttribute('position') as THREE.BufferAttribute;
      const colAttr = nodeGeometry.getAttribute('color') as THREE.BufferAttribute;
      const targetSecondary = new THREE.Color(targetPalette.secondary);

      for (let i = 0; i < NODE_COUNT; i++) {
        const p = nodePositions[i];
        const v = nodeVelocities[i];
        p.add(v);
        // Gentle spring back toward original orbital shell
        const len = p.length();
        const targetLen = i % 4 === 0 ? 2.6 : 4.1;
        if (len > targetLen + 0.8 || len < targetLen - 0.8) {
          v.negate();
        }
        const breath = 1 + Math.sin(elapsed * 1.4 + i * 0.3) * 0.002;
        p.multiplyScalar(breath);

        posAttr.setXYZ(i, p.x, p.y, p.z);

        const targetCol = i % 3 === 0 ? targetSecondary : targetPrimary;
        colAttr.setXYZ(
          i,
          THREE.MathUtils.lerp(colAttr.getX(i), targetCol.r, 0.05),
          THREE.MathUtils.lerp(colAttr.getY(i), targetCol.g, 0.05),
          THREE.MathUtils.lerp(colAttr.getZ(i), targetCol.b, 0.05)
        );
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;

      // Update synaptic edges
      const lineAttr = lineGeometry.getAttribute('position') as THREE.BufferAttribute;
      for (let e = 0; e < edges.length; e++) {
        const [a, b] = edges[e];
        const pa = nodePositions[a];
        const pb = nodePositions[b];
        lineAttr.setXYZ(e * 2, pa.x, pa.y, pa.z);
        lineAttr.setXYZ(e * 2 + 1, pb.x, pb.y, pb.z);
      }
      lineAttr.needsUpdate = true;

      // Update traveling pulses
      const pulseAttr = pulseGeometry.getAttribute('position') as THREE.BufferAttribute;
      const speedBoost = modeRef.current === 'all' ? 1 : 1.5;
      for (let i = 0; i < PULSE_COUNT; i++) {
        const pulse = pulses[i];
        pulse.t += pulse.speed * speedBoost;
        if (pulse.t >= 1) {
          pulse.t = 0;
          pulse.edgeIndex = Math.floor(Math.random() * edges.length);
        }
        const [a, b] = edges[pulse.edgeIndex];
        const pa = nodePositions[a];
        const pb = nodePositions[b];
        pulseAttr.setXYZ(
          i,
          THREE.MathUtils.lerp(pa.x, pb.x, pulse.t),
          THREE.MathUtils.lerp(pa.y, pb.y, pulse.t),
          THREE.MathUtils.lerp(pa.z, pb.z, pulse.t)
        );
      }
      pulseAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      pulseGeometry.dispose();
      pulseMaterial.dispose();
      geoWire.dispose();
      edgesGeo.dispose();
      wireMat.dispose();
      dustGeometry.dispose();
      dustMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="pointer-events-none absolute inset-0 z-0" aria-hidden="true" />;
}

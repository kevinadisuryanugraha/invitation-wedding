"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { PerformanceTier } from "@/lib/device-tier";

interface WorldStage3DProps {
  tier: PerformanceTier;
  scrollProgressRef: React.MutableRefObject<number>;
}

/**
 * Persistent full-viewport WebGL 3D Pendopo world behind page sections.
 * Drives a spline-like camera fly-through, rotating 3D Kawung mandalas,
 * twin Gunungan pyramids, four Pendopo teak-and-gold pillars, and four
 * warm glowing lanterns synchronized directly with scroll progress and pointer tilt.
 */
export default function WorldStage3D({
  tier,
  scrollProgressRef,
}: WorldStage3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (tier !== "high") return;
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId = 0;
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    try {
      scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x160e04, 0.052);

      const width = window.innerWidth;
      const height = window.innerHeight;

      const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 80);
      camera.position.set(0, 0.4, 8.5);

      const isCoarsePointer =
        window.matchMedia("(pointer: coarse)").matches;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        // MSAA di HP layar padat tidak terlihat tapi mahal di raster.
        antialias: !isCoarsePointer,
        powerPreference: "high-performance",
      });
      renderer.setSize(width, height);
      // HP sentuh: clamp fill-rate — scene gelap & atmosferik, kenaikan
      // resolusi ini tidak memberi detail yang terlihat.
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.35 : 1.75)
      );
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      container.appendChild(renderer.domElement);

      const ambientLight = new THREE.AmbientLight(0xf5edd6, 0.5);
      scene.add(ambientLight);

      const warmMainLight = new THREE.PointLight(0xffcc68, 4.5, 22);
      warmMainLight.position.set(2.8, 2.5, 4);
      scene.add(warmMainLight);

      const maroonFillLight = new THREE.PointLight(0xa33224, 2.8, 20);
      maroonFillLight.position.set(-3.5, -1.5, 1.5);
      scene.add(maroonFillLight);

      const rimDirectional = new THREE.DirectionalLight(0xe3c878, 1.35);
      rimDirectional.position.set(-2, 5, 3);
      scene.add(rimDirectional);

      const goldMat = new THREE.MeshStandardMaterial({
        color: 0xc9a84c,
        metalness: 0.84,
        roughness: 0.24,
      });

      const darkTeakMat = new THREE.MeshStandardMaterial({
        color: 0x2b1b0a,
        metalness: 0.45,
        roughness: 0.55,
      });

      const wireGoldMat = new THREE.MeshBasicMaterial({
        color: 0xe3c878,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      });

      const lanternGlassMat = new THREE.MeshStandardMaterial({
        color: 0xffe9aa,
        emissive: 0xd99626,
        emissiveIntensity: 1.45,
        transparent: true,
        opacity: 0.84,
        roughness: 0.15,
      });

      const createLantern = (scale: number) => {
        const group = new THREE.Group();

        const roof = new THREE.Mesh(
          new THREE.ConeGeometry(0.44, 0.32, 6),
          darkTeakMat
        );
        roof.position.y = 0.5;
        group.add(roof);

        const finial = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.08, 0),
          goldMat
        );
        finial.position.y = 0.72;
        group.add(finial);

        const core = new THREE.Mesh(
          new THREE.CylinderGeometry(0.22, 0.18, 0.54, 6),
          lanternGlassMat
        );
        core.position.y = 0.1;
        group.add(core);

        const upperRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.26, 0.024, 8, 6),
          goldMat
        );
        upperRing.rotation.x = Math.PI / 2;
        upperRing.position.y = 0.36;
        group.add(upperRing);

        const lowerRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.22, 0.024, 8, 6),
          goldMat
        );
        lowerRing.rotation.x = Math.PI / 2;
        lowerRing.position.y = -0.15;
        group.add(lowerRing);

        const base = new THREE.Mesh(
          new THREE.ConeGeometry(0.24, 0.22, 6),
          darkTeakMat
        );
        base.rotation.x = Math.PI;
        base.position.y = -0.26;
        group.add(base);

        group.scale.setScalar(scale);
        return group;
      };

      // Four lanterns distributed across 3D depth corridor
      const lanterns: Array<{
        mesh: THREE.Group;
        baseY: number;
        phase: number;
        speed: number;
      }> = [];
      const lanternSpecs = [
        { pos: [4.2, 1.85, 2.0], scale: 0.86, speed: 0.3 },
        { pos: [-5.1, 2.1, 0.8], scale: 0.72, speed: -0.25 },
        { pos: [4.3, -0.3, -6.2], scale: 1.05, speed: 0.22 },
        { pos: [-4.2, 0.9, -11.5], scale: 1.1, speed: -0.28 },
      ];
      lanternSpecs.forEach((spec, idx) => {
        const mesh = createLantern(spec.scale);
        mesh.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
        scene!.add(mesh);
        lanterns.push({
          mesh,
          baseY: spec.pos[1],
          phase: idx * 1.4,
          speed: spec.speed,
        });
      });

      // Architectural Pendopo pillars with gold capitals lining the Z corridor
      const pillarPositions: Array<[number, number, number]> = [
        [-5.2, 0, 1.5],
        [5.2, 0, 1.5],
        [-5.6, 0, -5.5],
        [5.6, 0, -5.5],
        [-5.4, 0, -12.5],
        [5.4, 0, -12.5],
      ];
      pillarPositions.forEach(([px, py, pz]) => {
        const pillarGroup = new THREE.Group();
        const shaft = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18, 0.24, 9.5, 8),
          darkTeakMat
        );
        pillarGroup.add(shaft);

        const midRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.25, 0.03, 8, 16),
          goldMat
        );
        midRing.rotation.x = Math.PI / 2;
        midRing.position.y = 1.1;
        pillarGroup.add(midRing);

        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(0.36, 0.22, 0.45, 8),
          goldMat
        );
        cap.position.y = 2.6;
        pillarGroup.add(cap);

        pillarGroup.position.set(px, py, pz);
        scene!.add(pillarGroup);
      });

      // Sacred 3D Rotating Kawung Mandala Rings at mid-corridor
      const mandalaGroup = new THREE.Group();
      const outerRing = new THREE.Mesh(
        new THREE.TorusGeometry(2.8, 0.035, 12, 64),
        goldMat
      );
      const innerOctagon = new THREE.Mesh(
        new THREE.TorusGeometry(2.15, 0.025, 8, 8),
        goldMat
      );
      const wireframeShell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(2.4, 1),
        wireGoldMat
      );
      mandalaGroup.add(outerRing, innerOctagon, wireframeShell);
      mandalaGroup.position.set(0, 0.1, -8.5);
      scene.add(mandalaGroup);

      // Twin geometric Gunungan 3D monoliths in far corridor
      const createGununganPrism = () => {
        const g = new THREE.Group();
        const solid = new THREE.Mesh(
          new THREE.ConeGeometry(1.15, 3.2, 4),
          darkTeakMat
        );
        solid.scale.set(1, 1, 0.25);
        const rim = new THREE.Mesh(
          new THREE.ConeGeometry(1.22, 3.32, 4),
          wireGoldMat
        );
        rim.scale.set(1, 1, 0.28);
        g.add(solid, rim);
        return g;
      };

      const gununganLeft = createGununganPrism();
      gununganLeft.position.set(-3.4, -0.3, -15.2);
      const gununganRight = createGununganPrism();
      gununganRight.position.set(3.4, -0.3, -15.2);
      scene.add(gununganLeft, gununganRight);

      // Floating 3D golden embers across the full Z corridor
      const emberCount = 190;
      const positions = new Float32Array(emberCount * 3);
      for (let i = 0; i < emberCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 14;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
        positions[i * 3 + 2] = 5 - Math.random() * 26;
      }
      const emberGeo = new THREE.BufferGeometry();
      emberGeo.setAttribute(
        "position",
        new THREE.BufferAttribute(positions, 3)
      );
      const emberMat = new THREE.PointsMaterial({
        color: 0xe3c878,
        size: 0.055,
        transparent: true,
        opacity: 0.72,
      });
      const embers = new THREE.Points(emberGeo, emberMat);
      scene.add(embers);

      const handlePointerMove = (e: PointerEvent) => {
        pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
        pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      };

      const handleResize = () => {
        if (!renderer) return;
        const w = window.innerWidth;
        const h = window.innerHeight;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("resize", handleResize);

      const clock = new THREE.Clock();
      let smoothedProgress = 0;
      // Kanvas 3D dirender 30fps: setengah beban GPU/komposit, lintasan
      // gerak (kamera, mandala, lentera, bara) tetap identik karena posisi
      // dihitung dari waktu absolut, bukan delta frame.
      const FRAME_INTERVAL_S = 1 / 30;
      let lastRenderTime = -1;

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        if (lastRenderTime >= 0 && t - lastRenderTime < FRAME_INTERVAL_S) {
          return;
        }
        lastRenderTime = t;

        const targetProgress = scrollProgressRef.current;
        smoothedProgress += (targetProgress - smoothedProgress) * 0.22;

        pointer.x += (pointer.targetX - pointer.x) * 0.1;
        pointer.y += (pointer.targetY - pointer.y) * 0.1;

        // Smooth spline camera flight without clipping through Mandala (-8.5)
        const camZ = 8.4 - smoothedProgress * 13.8;
        const camX =
          Math.sin(smoothedProgress * Math.PI * 2) * 1.1 + pointer.x * 0.45;
        const camY =
          0.35 +
          Math.sin(smoothedProgress * Math.PI) * 0.65 -
          pointer.y * 0.25 +
          Math.pow(smoothedProgress, 2.2) * 2.1;

        camera.position.set(camX, camY, camZ);
        camera.lookAt(
          pointer.x * 0.35,
          camY * 0.25 - smoothedProgress * 0.35,
          camZ - 8.0
        );
        camera.rotation.z =
          Math.sin(smoothedProgress * Math.PI * 2) * 0.02 - pointer.x * 0.015;

        // Follow camera gently with warm point light
        warmMainLight.position.set(camX + 2.4, camY + 1.8, camZ - 3.2);
        warmMainLight.intensity = 4.2 + Math.sin(t * 2.8) * 0.4;

        lanterns.forEach((l) => {
          l.mesh.rotation.y = t * l.speed + smoothedProgress * 2.5;
          l.mesh.position.y = l.baseY + Math.sin(t * 0.9 + l.phase) * 0.1;
        });

        mandalaGroup.rotation.z = t * 0.12 + smoothedProgress * Math.PI * 1.4;
        mandalaGroup.rotation.y =
          Math.sin(t * 0.4) * 0.22 + smoothedProgress * 0.8;
        innerOctagon.rotation.z = -t * 0.22;

        gununganLeft.rotation.y = t * 0.18 + smoothedProgress * 1.2;
        gununganRight.rotation.y = -t * 0.18 - smoothedProgress * 1.2;

        embers.rotation.y = t * 0.025;
        embers.position.y = Math.sin(t * 0.3) * 0.18;

        renderer?.render(scene!, camera);
      };

      animate();

      return () => {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("resize", handleResize);
        cancelAnimationFrame(animationFrameId);
        scene?.traverse((obj) => {
          if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
            obj.geometry.dispose();
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material.dispose();
            }
          }
        });
        if (renderer) {
          renderer.dispose();
          renderer.domElement.remove();
        }
      };
    } catch {
      // Silent fallback if WebGL initialization fails on client GPU
    }
  }, [tier, scrollProgressRef]);

  if (tier !== "high") return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-95"
    />
  );
}

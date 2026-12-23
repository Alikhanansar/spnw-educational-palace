'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import SceneFallback from './SceneFallback';

interface Hero3DSceneProps {
  className?: string;
}

export default function Hero3DScene({ className = '' }: Hero3DSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [isSupported, setIsSupported] = useState<boolean | null>(null);

  useEffect(() => {
    // Check WebGL support and prefers-reduced-motion
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Test WebGL availability
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setIsSupported(false);
        return;
      }
    } catch {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);

    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 400;
    let height = container.clientHeight || 450;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 4.2);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // 2. Lighting System
    const ambientLight = new THREE.AmbientLight(0x0e2a47, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.4);
    keyLight.position.set(3, 4, 3);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x1965a8, 1.8);
    rimLight.position.set(-3, 2, -2);
    scene.add(rimLight);

    const goldPointLight = new THREE.PointLight(0xf5b83d, 2.5, 8);
    goldPointLight.position.set(0, 0.8, 1.2);
    scene.add(goldPointLight);

    // 3. Central 3D Object Group (Subtle Academic Book, reduced ~32% in scale)
    const masterGroup = new THREE.Group();
    masterGroup.scale.setScalar(0.68);
    scene.add(masterGroup);

    // Metallic Gold Material for trims, pages edges, and accents
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xf5b83d,
      metalness: 0.88,
      roughness: 0.22,
    });

    const navyCoverMaterial = new THREE.MeshStandardMaterial({
      color: 0x061d35,
      metalness: 0.35,
      roughness: 0.45,
    });

    const pagePaperMaterial = new THREE.MeshStandardMaterial({
      color: 0xfbf8f1,
      roughness: 0.7,
      metalness: 0.05,
    });

    // Book Group
    const bookGroup = new THREE.Group();
    masterGroup.add(bookGroup);

    // Spine
    const spineGeo = new THREE.CylinderGeometry(0.12, 0.12, 1.8, 16, 1, false, 0, Math.PI);
    const spineMesh = new THREE.Mesh(spineGeo, goldMaterial);
    spineMesh.rotation.z = Math.PI / 2;
    spineMesh.rotation.x = Math.PI;
    spineMesh.position.set(0, -0.06, 0);
    bookGroup.add(spineMesh);

    // Left & Right Covers
    const coverGeo = new THREE.BoxGeometry(1.25, 0.04, 1.8);

    const leftCover = new THREE.Mesh(coverGeo, navyCoverMaterial);
    leftCover.position.set(-0.62, -0.08, 0);
    leftCover.rotation.z = 0.22;
    bookGroup.add(leftCover);

    const rightCover = new THREE.Mesh(coverGeo, navyCoverMaterial);
    rightCover.position.set(0.62, -0.08, 0);
    rightCover.rotation.z = -0.22;
    bookGroup.add(rightCover);

    // Gold Trim Plates on Cover Backs
    const goldTrimGeo = new THREE.BoxGeometry(1.23, 0.015, 1.78);
    const leftGoldTrim = new THREE.Mesh(goldTrimGeo, goldMaterial);
    leftGoldTrim.position.set(-0.62, -0.095, 0);
    leftGoldTrim.rotation.z = 0.22;
    bookGroup.add(leftGoldTrim);

    const rightGoldTrim = new THREE.Mesh(goldTrimGeo, goldMaterial);
    rightGoldTrim.position.set(0.62, -0.095, 0);
    rightGoldTrim.rotation.z = -0.22;
    bookGroup.add(rightGoldTrim);

    // Layered Pages (Left block & Right block with fan angle)
    const pageBlockGeo = new THREE.BoxGeometry(1.15, 0.08, 1.7);

    const leftPages = new THREE.Mesh(pageBlockGeo, pagePaperMaterial);
    leftPages.position.set(-0.58, -0.02, 0);
    leftPages.rotation.z = 0.2;
    bookGroup.add(leftPages);

    const rightPages = new THREE.Mesh(pageBlockGeo, pagePaperMaterial);
    rightPages.position.set(0.58, -0.02, 0);
    rightPages.rotation.z = -0.2;
    bookGroup.add(rightPages);

    // Open Curving Top Page Sheets (Fanned effect)
    const topSheetGeo = new THREE.BoxGeometry(1.1, 0.01, 1.68);
    for (let i = 1; i <= 3; i++) {
      const leftSheet = new THREE.Mesh(topSheetGeo, pagePaperMaterial);
      leftSheet.position.set(-0.56, -0.01 + i * 0.022, 0);
      leftSheet.rotation.z = 0.15 + i * 0.04;
      bookGroup.add(leftSheet);

      const rightSheet = new THREE.Mesh(topSheetGeo, pagePaperMaterial);
      rightSheet.position.set(0.56, -0.01 + i * 0.022, 0);
      rightSheet.rotation.z = -0.15 - i * 0.04;
      bookGroup.add(rightSheet);
    }

    // Golden Bookmark Ribbon
    const ribbonGeo = new THREE.BoxGeometry(0.12, 0.01, 1.6);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xffc957,
      metalness: 0.6,
      roughness: 0.3,
    });
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbon.position.set(0.04, 0.02, 0.4);
    ribbon.rotation.x = 0.3;
    bookGroup.add(ribbon);

    // 4. Subtle Single Golden Halo Ring
    const haloGroup = new THREE.Group();
    haloGroup.position.set(0, 0.55, 0);
    masterGroup.add(haloGroup);

    const ringGeo1 = new THREE.TorusGeometry(0.68, 0.01, 16, 64);
    const ringMesh1 = new THREE.Mesh(ringGeo1, goldMaterial);
    ringMesh1.rotation.x = Math.PI / 2.2;
    haloGroup.add(ringMesh1);

    // Initial orientation for subtle perspective
    bookGroup.rotation.x = 0.42;
    bookGroup.rotation.y = -0.35;
    bookGroup.position.set(0, -0.1, 0);

    // 7. Mouse and Scroll Interaction
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      mouse.targetX = Math.max(-1, Math.min(1, x));
      mouse.targetY = Math.max(-1, Math.min(1, y));
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || 400;
      height = container.clientHeight || 450;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    // IntersectionObserver to pause rendering when offscreen
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    // 8. Animation Render Loop
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const elapsedTime = clock.getElapsedTime();

      // Mouse damping (smooth lerp)
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      if (!prefersReducedMotion) {
        // Gentle restrained breathing motion
        const floatY = Math.sin(elapsedTime * 1.0) * 0.05;
        bookGroup.position.y = -0.1 + floatY;

        // Subtle interactive tilt
        bookGroup.rotation.y = -0.35 + mouse.x * 0.22 + Math.sin(elapsedTime * 0.5) * 0.03;
        bookGroup.rotation.x = 0.42 - mouse.y * 0.16 + Math.cos(elapsedTime * 0.6) * 0.02;

        // Single subtle halo rotation
        ringMesh1.rotation.z = elapsedTime * 0.35;

        // Parallax on camera
        camera.position.x = mouse.x * 0.15;
        camera.position.y = 0.6 + mouse.y * 0.12;
        camera.lookAt(0, 0.15, 0);
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();

      // Dispose Geometries and Materials
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((mat) => mat.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      renderer.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (isSupported === false) {
    return <SceneFallback className={className} />;
  }

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full flex items-center justify-center pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}

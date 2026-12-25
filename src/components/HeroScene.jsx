import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function HeroScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 2);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // Group for all signals
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. VISUAL: Icosahedron / Mind Map Nodes (#4F46E5)
    const visualGeo = new THREE.IcosahedronGeometry(1.2, 0);
    const visualMat = new THREE.MeshStandardMaterial({
      color: 0x4F46E5,
      wireframe: true,
      roughness: 0.3,
    });
    const visualMesh = new THREE.Mesh(visualGeo, visualMat);
    mainGroup.add(visualMesh);

    // Internal core node
    const coreGeo = new THREE.SphereGeometry(0.5, 16, 16);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x4F46E5,
      roughness: 0.2,
      metalness: 0.1,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    visualMesh.add(coreMesh);

    // 2. AUDITORY: Sound Wave Torus Rings (#C2410C)
    const auditoryGroup = new THREE.Group();
    const ringGeo1 = new THREE.TorusGeometry(2.0, 0.03, 16, 100);
    const ringMat1 = new THREE.MeshStandardMaterial({ color: 0xC2410C, roughness: 0.5 });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    auditoryGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.5, 0.02, 16, 100);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat1);
    ring2.rotation.y = Math.PI / 4;
    auditoryGroup.add(ring2);
    mainGroup.add(auditoryGroup);

    // 3. KINESTETIK: Curved Motion Trail Ribbon (#0F766E)
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2, -1.5, -1),
      new THREE.Vector3(-1, 2, 1),
      new THREE.Vector3(1, 1, -1),
      new THREE.Vector3(2, -1, 1),
      new THREE.Vector3(0, -2, 0)
    ]);
    const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.06, 8, false);
    const tubeMat = new THREE.MeshStandardMaterial({ color: 0x0F766E, roughness: 0.4 });
    const tubeMesh = new THREE.Mesh(tubeGeo, tubeMat);
    mainGroup.add(tubeMesh);

    // Floating particles
    const particleCount = 60;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 6;
      particlePositions[i + 1] = (Math.random() - 0.5) * 6;
      particlePositions[i + 2] = (Math.random() - 0.5) * 6;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x1C1B33,
      size: 0.04,
      transparent: true,
      opacity: 0.4
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse Parallax & Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      mouseX = (x / rect.clientWidth) * 2 - 1;
      mouseY = -(y / rect.clientHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      // Smooth damping for mouse parallax
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      mainGroup.rotation.y = elapsedTime * 0.2 + targetX * 0.5;
      mainGroup.rotation.x = elapsedTime * 0.15 + targetY * 0.5;

      // Subtle pulse on visual core
      const scale = 1 + Math.sin(elapsedTime * 2) * 0.05;
      coreMesh.scale.set(scale, scale, scale);

      // Rotate rings & particles
      auditoryGroup.rotation.z = elapsedTime * 0.3;
      particles.rotation.y = elapsedTime * 0.05;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="hero-3d-container" 
      style={{ width: '100%', height: '400px', position: 'relative' }}
      aria-hidden="true"
    />
  );
}
